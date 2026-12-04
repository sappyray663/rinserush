/* RinseRush backend services: auth, orders, billing, partners and admin analytics.
 * All business rules live here; the UI only calls these functions. */
window.RR = (() => {
  const STAGES = ['Placed', 'Picked Up', 'Washing', 'Out for Delivery', 'Delivered'];
  const SERVICES = {
    wash_fold: { name: 'Wash & Fold', rate: 40, unit: 'kg' },
    wash_iron: { name: 'Wash & Iron', rate: 60, unit: 'kg' },
    dry_clean: { name: 'Dry Cleaning', rate: 150, unit: 'piece' },
    express: { name: 'Express Service', rate: 100, unit: 'kg' },
  };
  const SLOTS = ['08:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '02:00 PM - 04:00 PM', '05:00 PM - 07:00 PM'];
  const GST_RATE = 0.18;
  const PICKUP_FEE = 40;
  const PARTNER_SHARE = 0.7;   // partners earn 70% of the service subtotal
  const DELIVERY_COST = 25;    // what one pickup + drop costs the platform
  const SESSION_KEY = 'rinserush-session';
  const ADMIN_CODE = 'RR-ADMIN-2026'; // demo access code required to register an admin

  const D = window.RRDB;
  const nowIso = () => new Date().toISOString();
  const uid = p => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayYmd = () => ymd(new Date());
  const fail = msg => { throw new Error(msg); };

  function bill(service, qty) {
    const rate = (SERVICES[service] || SERVICES.wash_fold).rate;
    const base = rate * Math.max(0, qty || 0);
    const gst = Math.round(base * GST_RATE * 100) / 100;
    const fee = qty > 0 ? PICKUP_FEE : 0;
    return { base, gst, fee, total: Math.round((base + gst + fee) * 100) / 100 };
  }

  /* ---------- Auth ---------- */
  const store = {
    get() { try { return localStorage.getItem(SESSION_KEY); } catch (e) { return window.__rrSession || null; } },
    set(v) { try { v ? localStorage.setItem(SESSION_KEY, v) : localStorage.removeItem(SESSION_KEY); } catch (e) { window.__rrSession = v; } },
  };
  const byEmail = email => D.list('users').find(u => (u.email || '').toLowerCase() === email.trim().toLowerCase());
  const roleName = r => ({ customer: 'Customer', partner: 'Laundry partner', admin: 'Administrator' }[r] || r);

  const Auth = {
    // Partners can sign in while unavailable (active:false); deactivated customers cannot.
    current() { const id = store.get(); const u = id && D.get('users', id); if (!u) return null; return u.role === 'customer' && u.active === false ? null : u; },
    signIn(email, password, role) {
      const u = byEmail(email || '');
      if (!u || u.password !== password) fail('Email or password is incorrect.');
      if (role && u.role !== role) fail(`This account is registered as ${roleName(u.role)}. Choose “${roleName(u.role)}” and try again.`);
      if (u.active === false && u.role === 'customer') fail('This account has been deactivated. Contact support.');
      store.set(u.id);
      return u;
    },
    async signUp({ name, email, password, phone, role, hub, area, address, adminCode }) {
      if (!name || !name.trim()) fail('Please enter your name.');
      if (!/^\S+@\S+\.\S+$/.test(email || '')) fail('Please enter a valid email.');
      if (!password || password.length < 6) fail('Password must be at least 6 characters.');
      if (!['customer', 'partner', 'admin'].includes(role)) fail('Choose an account type.');
      if (role === 'admin' && (adminCode || '').trim() !== ADMIN_CODE) fail('Invalid admin access code. Ask RinseRush staff for the code.');
      if (byEmail(email)) fail('An account with this email already exists. Sign in instead.');
      if (role === 'partner' && !(hub || '').trim()) fail('Please enter your laundry hub name.');
      const u = {
        id: uid(role === 'partner' ? 'p' : 'c'), role, name: name.trim(), email: email.trim().toLowerCase(), password,
        phone: (phone || '').trim(), address: (address || '').trim(), active: true, createdAt: nowIso(),
      };
      if (role === 'partner') { u.hub = hub.trim(); u.area = (area || '').trim(); }
      await D.put('users', u);
      store.set(u.id);
      return u;
    },
    signOut() { store.set(null); },
    async updateProfile(id, part) {
      const allowed = {};
      ['name', 'phone', 'address', 'hub', 'area'].forEach(k => { if (part[k] !== undefined) allowed[k] = String(part[k]).trim(); });
      if (part.password) { if (part.password.length < 6) fail('Password must be at least 6 characters.'); allowed.password = part.password; }
      if (allowed.name === '') fail('Name cannot be empty.');
      const u = await D.patch('users', id, allowed);
      if (u.role === 'partner' && (allowed.hub || allowed.name)) {
        // keep partner name on their orders in sync
        for (const o of D.list('orders').filter(o => o.partnerId === id)) { if (o.partnerName !== u.hub) await D.patch('orders', o.id, { partnerName: u.hub }); }
      }
      return u;
    },
    roleName,
  };

  /* ---------- Orders ---------- */
  const byNewest = (a, b) => (b.createdAt || '').localeCompare(a.createdAt || '');
  const get = id => D.get('orders', id) || fail('Order not found.');
  const step = (o, status, by) => ({ status, history: [...(o.history || []), { status, at: nowIso(), by }] });
  const slotIndex = s => SLOTS.indexOf(s);

  function validateSchedule(p) {
    const today = todayYmd();
    if (!p.pickupDate || p.pickupDate < today) fail('Pickup date cannot be in the past.');
    if (!p.deliveryDate || p.deliveryDate < p.pickupDate) fail('Delivery date must be on or after the pickup date.');
    if (p.deliveryDate === p.pickupDate && slotIndex(p.deliverySlot) <= slotIndex(p.pickupSlot)) fail('On the same day, delivery must be in a later slot than pickup.');
    if (p.pickupDate === today) {
      const endHour = [10, 12, 16, 19][slotIndex(p.pickupSlot)];
      if (new Date().getHours() >= endHour) fail('That pickup slot has already passed today. Pick a later slot.');
    }
  }

  const Orders = {
    all: () => D.list('orders').sort(byNewest),
    get,
    forCustomer: id => Orders.all().filter(o => o.customerId === id),
    forPartner: id => Orders.all().filter(o => o.partnerId === id),
    unassigned: () => Orders.all().filter(o => !o.partnerId && o.status === 'Placed'),
    // Validates an order request and returns its bill, without saving anything.
    check(p) {
      if (!SERVICES[p.service]) fail('Choose a service.');
      const qty = parseInt(p.qty, 10);
      if (!(qty >= 1 && qty <= 50)) fail('Quantity must be between 1 and 50.');
      if (!(p.address || '').trim()) fail('Please enter the pickup address.');
      validateSchedule(p);
      return bill(p.service, qty);
    },
    async create(user, p) {
      if (!user || user.role !== 'customer') fail('Only customers can place orders.');
      const b = Orders.check(p);
      const qty = parseInt(p.qty, 10);
      const d = new Date();
      const o = {
        id: uid('o'),
        code: 'RR' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + Math.random().toString(36).slice(2, 5).toUpperCase(),
        customerId: user.id, customerName: user.name, customerPhone: user.phone || '', customerEmail: user.email,
        address: p.address.trim(), service: p.service, clothType: p.clothType, qty, notes: (p.notes || '').trim(),
        pickupDate: p.pickupDate, pickupSlot: p.pickupSlot, deliveryDate: p.deliveryDate, deliverySlot: p.deliverySlot,
        paymentMode: p.paymentMode, paymentStatus: p.paymentMode === 'COD' ? 'Pending' : 'Paid',
        ...b, status: 'Placed', partnerId: null, partnerName: null,
        history: [{ status: 'Placed', at: nowIso(), by: 'customer' }], review: null, complaint: null, createdAt: nowIso(),
      };
      return D.put('orders', o);
    },
    async cancel(id, by = 'customer') {
      const o = get(id);
      if (o.status !== 'Placed') fail('Only orders that have not been picked up can be cancelled.');
      return D.patch('orders', id, { ...step(o, 'Cancelled', by), paymentStatus: o.paymentStatus === 'Paid' ? 'Refunded' : 'Not charged' });
    },
    async reschedule(id, p) {
      const o = get(id);
      if (o.status !== 'Placed') fail('Only orders that have not been picked up can be rescheduled.');
      validateSchedule(p);
      return D.patch('orders', id, {
        pickupDate: p.pickupDate, pickupSlot: p.pickupSlot, deliveryDate: p.deliveryDate, deliverySlot: p.deliverySlot,
        history: [...(o.history || []), { status: 'Rescheduled', at: nowIso(), by: 'customer' }],
      });
    },
    async accept(id, partner) {
      const o = get(id);
      if (o.partnerId) fail('Another partner already accepted this order.');
      if (partner.active === false) fail('Turn on availability to accept orders.');
      return D.patch('orders', id, { partnerId: partner.id, partnerName: partner.hub || partner.name, history: [...(o.history || []), { status: 'Accepted', at: nowIso(), by: 'partner' }] });
    },
    nextStage(status) { const i = STAGES.indexOf(status); return i >= 0 && i < STAGES.length - 1 ? STAGES[i + 1] : null; },
    async advance(id, by = 'partner') {
      const o = get(id);
      const next = Orders.nextStage(o.status);
      if (!next) fail('This order is already complete.');
      if (!o.partnerId) fail('Assign a laundry partner first.');
      const part = step(o, next, by);
      if (next === 'Delivered' && o.paymentMode === 'COD') part.paymentStatus = 'Paid';
      return D.patch('orders', id, part);
    },
    async setStatus(id, status, by = 'admin') {
      const o = get(id);
      if (status === o.status) return o;
      if (status === 'Cancelled') return D.patch('orders', id, { ...step(o, 'Cancelled', by), paymentStatus: o.paymentStatus === 'Paid' ? 'Refunded' : 'Not charged' });
      if (!STAGES.includes(status)) fail('Unknown status.');
      const part = step(o, status, by);
      if (status === 'Delivered' && o.paymentMode === 'COD') part.paymentStatus = 'Paid';
      return D.patch('orders', id, part);
    },
    async assign(id, partnerId) {
      const o = get(id);
      if (!partnerId) return D.patch('orders', id, { partnerId: null, partnerName: null });
      const p = D.get('users', partnerId);
      if (!p || p.role !== 'partner') fail('Partner not found.');
      return D.patch('orders', id, { partnerId: p.id, partnerName: p.hub || p.name, history: [...(o.history || []), { status: 'Assigned to ' + (p.hub || p.name), at: nowIso(), by: 'admin' }] });
    },
    async pay(id) {
      const o = get(id);
      if (o.status === 'Cancelled') fail('This order was cancelled.');
      return D.patch('orders', id, { paymentStatus: 'Paid' });
    },
    async review(id, rating, comment) {
      const o = get(id);
      if (o.status !== 'Delivered') fail('You can review an order after it is delivered.');
      const r = parseInt(rating, 10);
      if (!(r >= 1 && r <= 5)) fail('Choose a rating.');
      return D.patch('orders', id, { review: { rating: r, comment: (comment || '').trim(), at: nowIso() } });
    },
    async complain(id, text) {
      if (!(text || '').trim()) fail('Please describe the problem.');
      return D.patch('orders', id, { complaint: { text: text.trim(), at: nowIso(), status: 'Open', reply: '' } });
    },
    async resolveComplaint(id, reply) {
      const o = get(id);
      if (!o.complaint) fail('No complaint on this order.');
      return D.patch('orders', id, { complaint: { ...o.complaint, status: 'Resolved', reply: (reply || '').trim(), resolvedAt: nowIso() } });
    },
  };

  /* ---------- Admin & partners ---------- */
  const live = o => o.status !== 'Cancelled';
  const Admin = {
    customers: () => D.list('users').filter(u => u.role === 'customer').sort((a, b) => a.name.localeCompare(b.name)),
    partners: () => D.list('users').filter(u => u.role === 'partner').sort((a, b) => (b.active === true) - (a.active === true) || (a.hub || '').localeCompare(b.hub || '')),
    user: id => D.get('users', id),
    async updateUser(id, part) {
      const clean = {};
      ['name', 'phone', 'address', 'hub', 'area', 'email'].forEach(k => { if (part[k] !== undefined) clean[k] = String(part[k]).trim(); });
      if (part.active !== undefined) clean.active = !!part.active;
      if (clean.email) { const other = byEmail(clean.email); if (other && other.id !== id) fail('Another account uses this email.'); clean.email = clean.email.toLowerCase(); }
      const u = await D.patch('users', id, clean);
      if (u.role === 'partner' && clean.hub) {
        for (const o of D.list('orders').filter(o => o.partnerId === id)) if (o.partnerName !== u.hub) await D.patch('orders', o.id, { partnerName: u.hub });
      }
      return u;
    },
    async addPartner({ name, hub, area, email, phone, password }) {
      if (!(hub || '').trim() || !(name || '').trim()) fail('Hub name and owner name are required.');
      if (!/^\S+@\S+\.\S+$/.test(email || '')) fail('Enter a valid email.');
      if (byEmail(email)) fail('Another account uses this email.');
      const u = { id: uid('p'), role: 'partner', name: name.trim(), hub: hub.trim(), area: (area || '').trim(), email: email.trim().toLowerCase(), phone: (phone || '').trim(), address: '', password: password || 'demo123', active: true, createdAt: nowIso() };
      return D.put('users', u);
    },
    partnerStats(p) {
      const os = Orders.forPartner(p.id);
      const done = os.filter(o => o.status === 'Delivered');
      const rated = done.filter(o => o.review);
      return {
        active: os.filter(o => live(o) && o.status !== 'Delivered').length,
        completed: done.length,
        earnings: done.reduce((s, o) => s + o.base * PARTNER_SHARE, 0),
        rating: rated.length ? rated.reduce((s, o) => s + o.review.rating, 0) / rated.length : null,
        reviews: rated.length,
      };
    },
    series(period) {
      const orders = D.list('orders').filter(live);
      const now = new Date();
      let buckets = [], keyOf;
      if (period === 'daily') {
        for (let i = 13; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i); buckets.push({ key: ymd(d), label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) }); }
        keyOf = o => ymd(new Date(o.createdAt));
      } else if (period === 'monthly') {
        for (let i = 11; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); buckets.push({ key: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, label: d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) }); }
        keyOf = o => { const d = new Date(o.createdAt); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
      } else {
        const years = orders.map(o => new Date(o.createdAt).getFullYear());
        const from = Math.min(now.getFullYear(), ...(years.length ? years : [now.getFullYear()]));
        for (let y = from; y <= now.getFullYear(); y++) buckets.push({ key: String(y), label: String(y) });
        keyOf = o => String(new Date(o.createdAt).getFullYear());
      }
      const map = new Map(buckets.map(b => [b.key, { ...b, revenue: 0, base: 0, gst: 0, fees: 0, count: 0 }]));
      orders.forEach(o => { const r = map.get(keyOf(o)); if (r) { r.revenue += o.total; r.base += o.base; r.gst += o.gst; r.fees += o.fee; r.count++; } });
      return [...map.values()];
    },
    profit(period, share = PARTNER_SHARE, deliveryCost = DELIVERY_COST) {
      return Admin.series(period).map(r => {
        const payout = r.base * share, logistics = r.count * deliveryCost;
        const income = r.base + r.fees; // GST is collected for the government, not income
        const profit = income - payout - logistics;
        return { ...r, income, payout, logistics, profit, margin: income ? profit / income : 0 };
      });
    },
    totals() {
      const os = D.list('orders');
      const liveOs = os.filter(live);
      const t = todayYmd(), now = new Date(), month = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
      const sum = arr => arr.reduce((s, o) => s + o.total, 0);
      return {
        today: sum(liveOs.filter(o => ymd(new Date(o.createdAt)) === t)),
        month: sum(liveOs.filter(o => ymd(new Date(o.createdAt)).startsWith(month))),
        year: sum(liveOs.filter(o => new Date(o.createdAt).getFullYear() === now.getFullYear())),
        all: sum(liveOs),
        orders: os.length,
        inProgress: os.filter(o => live(o) && o.status !== 'Delivered').length,
        unassigned: os.filter(o => !o.partnerId && o.status === 'Placed').length,
        activePartners: Admin.partners().filter(p => p.active !== false).length,
        customers: Admin.customers().length,
        openComplaints: os.filter(o => o.complaint && o.complaint.status === 'Open').length,
      };
    },
  };

  /* ---------- Notifications ---------- */
  const Notify = {
    all: () => D.list('notifications').sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')),
    forRole: role => Notify.all().filter(n => n.audience === 'all' || n.audience === role + 's'),
    async send({ title, message, audience }, by) {
      if (!(title || '').trim() || !(message || '').trim()) fail('Add a title and a message.');
      return D.put('notifications', { id: uid('n'), title: title.trim(), message: message.trim(), audience: audience || 'all', createdAt: nowIso(), by: by ? by.name : 'Admin' });
    },
    remove: id => D.remove('notifications', id),
  };

  return { STAGES, SERVICES, SLOTS, GST_RATE, PICKUP_FEE, PARTNER_SHARE, DELIVERY_COST, bill, ymd, todayYmd, Auth, Orders, Admin, Notify };
})();
