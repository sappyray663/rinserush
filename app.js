/* RinseRush frontend: routing, rendering and user actions for the three homes. */
{
  const { Auth, Orders, Admin, Notify, SERVICES, SLOTS, STAGES } = RR;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '₹' + Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money0 = n => '₹' + Math.round(Number(n || 0)).toLocaleString('en-IN');
  const slot = s => esc(String(s || '').replace(' - ', ' – '));
  const day = ymdStr => { if (!ymdStr) return '—'; const [y, m, d] = ymdStr.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
  const when = iso => iso ? new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '—';
  const svcName = k => (SERVICES[k] || { name: k }).name;
  const unitOf = k => (SERVICES[k] || { unit: 'kg' }).unit;
  const qtyText = o => `${o.qty} ${unitOf(o.service)}${o.qty > 1 && unitOf(o.service) === 'piece' ? 's' : ''}`;
  const badge = s => `<span class="badge badge-${esc(String(s).toLowerCase().replace(/\s+/g, ''))}">${esc(s)}</span>`;
  const stars = n => `<span class="stars" aria-label="${n} out of 5">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>`;
  const initials = s => String(s || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const addDays = (ymdStr, n) => { const [y, m, d] = ymdStr.split('-').map(Number); return RR.ymd(new Date(y, m - 1, d + n)); };
  const showErr = (el, msg) => { el.textContent = msg; el.classList.toggle('hidden', !msg); };

  let me = null;
  let dbState = 'loading';
  let lastPane = '';
  const ui = { custFilter: 'active', revPeriod: 'daily', pfPeriod: 'monthly', partnerFilter: 'active' };

  /* ---------------- Theme ---------------- */
  const root = document.documentElement;
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('rinserush-theme'); } catch (e) { savedTheme = null; }
  if (savedTheme === 'dark' || savedTheme === 'light') root.setAttribute('data-theme', savedTheme);
  else if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const syncThemeIcon = () => { $('#themeToggleBtn .theme-icon').textContent = root.getAttribute('data-theme') === 'dark' ? '☼' : '☾'; };
  syncThemeIcon();
  $('#themeToggleBtn').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('rinserush-theme', next); } catch (e) { /* ignore */ }
    syncThemeIcon();
  });

  /* ---------------- Toasts & modal ---------------- */
  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    $('#toastContainer').appendChild(t);
    setTimeout(() => t.remove(), 3800);
  }
  const modal = $('#modal');
  let modalCleanup = null;
  function openModal(html, { wide = false, onMount } = {}) {
    $('#modalBody').innerHTML = html;
    modal.querySelector('.modal-card').classList.toggle('wide', wide);
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    modalCleanup = null;
    if (onMount) modalCleanup = onMount($('#modalBody')) || null;
    const first = $('#modalBody').querySelector('input:not([type=hidden]), select, textarea, button');
    if (first) setTimeout(() => first.focus(), 30);
  }
  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    if (typeof modalCleanup === 'function') modalCleanup();
    modalCleanup = null;
    $('#modalBody').innerHTML = '';
  }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (modal.classList.contains('active')) closeModal(); closeMenus(); } });

  function confirmBox(title, text, okLabel = 'Confirm', danger = false) {
    return new Promise(resolve => {
      let done = false;
      openModal(`<span class="modal-kicker">Please confirm</span><h3 id="modalTitle">${esc(title)}</h3><p class="modal-subtext">${esc(text)}</p>
        <div class="modal-actions"><button class="btn btn-outline" data-r="0" type="button">Go back</button><button class="btn ${danger ? 'btn-danger' : 'btn-accent'}" data-r="1" type="button">${esc(okLabel)}</button></div>`, {
        onMount: body => {
          body.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { done = true; const r = b.dataset.r === '1'; closeModal(); resolve(r); }));
          return () => { if (!done) resolve(false); };
        },
      });
    });
  }
  async function run(btn, fn, okMsg) {
    if (btn) btn.disabled = true;
    try { const r = await fn(); if (okMsg) toast(okMsg); return r; }
    catch (e) { toast(e.message || 'Something went wrong.'); return undefined; }
    finally { if (btn) btn.disabled = false; }
  }

  /* ---------------- Static form setup ---------------- */
  $('#serviceType').innerHTML = Object.entries(SERVICES).map(([k, s]) => `<option value="${k}">${esc(s.name)} — ₹${s.rate}/${s.unit}</option>`).join('');
  $$('.slot-select').forEach(sel => { sel.innerHTML = SLOTS.map(s => `<option value="${esc(s)}">${slot(s)}</option>`).join(''); });
  $('#aoStatus').innerHTML += [...STAGES, 'Cancelled'].map(s => `<option>${esc(s)}</option>`).join('');

  function firstOpenSlot(dateStr) {
    if (dateStr !== RR.todayYmd()) return 0;
    const h = new Date().getHours();
    return [10, 12, 16, 19].findIndex(end => h < end);
  }
  function resetSchedule() {
    let pick = RR.todayYmd();
    let idx = firstOpenSlot(pick);
    if (idx < 0) { pick = addDays(pick, 1); idx = 0; }
    $('#pickupDate').min = RR.todayYmd();
    $('#pickupDate').value = pick;
    $('#pickupSlot').selectedIndex = idx;
    syncDelivery(true);
  }
  function syncDelivery(force) {
    const p = $('#pickupDate').value;
    if (!p) return;
    const gap = $('#serviceType').value === 'express' ? 1 : 2;
    $('#deliveryDate').min = p;
    if (force || !$('#deliveryDate').value || $('#deliveryDate').value < p) { $('#deliveryDate').value = addDays(p, gap); $('#deliverySlot').selectedIndex = $('#pickupSlot').selectedIndex; }
  }
  function updateBill() {
    const service = $('#serviceType').value;
    const qty = parseInt($('#itemQuantity').value, 10) || 0;
    const b = RR.bill(service, qty);
    $('#qtyUnit').textContent = unitOf(service) === 'piece' ? '(pieces)' : '(kg)';
    $('#calcServiceLabel').textContent = `${svcName(service)} × ${qty} ${unitOf(service)}${qty === 1 || unitOf(service) === 'kg' ? '' : 's'}`;
    $('#calcBase').textContent = money(b.base);
    $('#calcGst').textContent = money(b.gst);
    $('#calcFee').textContent = money(b.fee);
    $('#calcTotal').textContent = money(b.total);
  }
  $('#serviceType').addEventListener('change', () => { updateBill(); syncDelivery(true); });
  $('#itemQuantity').addEventListener('input', updateBill);
  $('#pickupDate').addEventListener('change', () => syncDelivery(false));
  resetSchedule();
  updateBill();

  /* ---------------- Auth UI ---------------- */
  let authMode = 'login';
  function setRole(role) {
    $('#authRoleSelect').value = role;
    $$('.role-chip').forEach(c => c.classList.toggle('active', c.dataset.role === role));
    $$('.partner-only').forEach(el => el.classList.toggle('hidden', !(authMode === 'register' && role === 'partner')));
    $$('.admin-only').forEach(el => el.classList.toggle('hidden', !(authMode === 'register' && role === 'admin')));
  }
  function setAuthMode(mode) {
    authMode = mode;
    $('#tabLoginBtn').classList.toggle('active', mode === 'login');
    $('#tabRegisterBtn').classList.toggle('active', mode === 'register');
    $('#tabLoginBtn').setAttribute('aria-selected', String(mode === 'login'));
    $('#tabRegisterBtn').setAttribute('aria-selected', String(mode === 'register'));
    $$('.register-only').forEach(el => el.classList.toggle('hidden', mode !== 'register'));
    setRole($('#authRoleSelect').value);
    $('#authPassword').autocomplete = mode === 'register' ? 'new-password' : 'current-password';
    $('#authSubmitBtn').innerHTML = mode === 'register' ? 'Create account <span aria-hidden="true">→</span>' : 'Sign in <span aria-hidden="true">→</span>';
    $('#authTitle').textContent = mode === 'register' ? 'Join RinseRush in a minute.' : 'Your clean start is just a sign in away.';
    showErr($('#authError'), '');
  }
  $('#tabLoginBtn').addEventListener('click', () => setAuthMode('login'));
  $('#tabRegisterBtn').addEventListener('click', () => setAuthMode('register'));
  $('#rolePicker').addEventListener('click', e => { const c = e.target.closest('.role-chip'); if (c) setRole(c.dataset.role); });

  function afterSignIn(u, welcome) {
    me = u;
    $('#authForm').reset();
    setAuthMode('login');
    setRole('customer');
    lastPane = '';
    toast(welcome);
    if (location.hash.slice(1) === u.role) route(); else location.hash = u.role;
  }
  $('#authForm').addEventListener('submit', async e => {
    e.preventDefault();
    const err = $('#authError');
    showErr(err, '');
    if (RRDB.mode === 'cloud' && dbState !== 'ready' && !RRDB.list('users').length) { showErr(err, 'Still connecting to the database — try again in a moment.'); return; }
    const email = $('#authEmail').value.trim();
    const password = $('#authPassword').value;
    const role = $('#authRoleSelect').value;
    const btn = $('#authSubmitBtn');
    btn.disabled = true;
    try {
      if (authMode === 'register') {
        const u = await Auth.signUp({ name: $('#authFullName').value, phone: $('#authPhone').value, email, password, role, hub: $('#authHub').value, area: $('#authArea').value, adminCode: $('#authAdminCode').value });
        afterSignIn(u, `Welcome to RinseRush, ${u.name.split(' ')[0]}!`);
      } else {
        if (!email || !password) throw new Error('Enter your email and password.');
        const u = Auth.signIn(email, password, role);
        afterSignIn(u, `Welcome back, ${u.name.split(' ')[0]}!`);
      }
    } catch (ex) { showErr(err, ex.message); }
    finally { btn.disabled = false; }
  });
  $('#demoBox').addEventListener('click', e => {
    const b = e.target.closest('.demo-btn');
    if (!b) return;
    setAuthMode('login');
    setRole(b.dataset.role);
    $('#authEmail').value = b.dataset.email;
    $('#authPassword').value = b.dataset.pass;
    $('#authForm').requestSubmit();
  });
  $('#logoutBtn').addEventListener('click', () => {
    Auth.signOut();
    me = null;
    closeMenus();
    toast('Signed out.');
    if (location.hash) location.hash = 'login'; else route();
  });
  $('#brandLink').addEventListener('click', e => { e.preventDefault(); location.hash = me ? me.role : 'login'; });

  /* ---------------- Router ---------------- */
  const PANES = {
    customer: ['customer', 'customer-orders', 'customer-profile'],
    partner: ['partner', 'partner-history', 'partner-profile'],
    admin: ['admin', 'admin-orders', 'admin-revenue', 'admin-profits', 'admin-partners', 'admin-customers', 'admin-feedback', 'admin-notify'],
  };
  const ADMIN_TITLES = {
    admin: ['Overview', 'Everything happening on RinseRush, live.'],
    'admin-orders': ['All orders', 'Search, filter and open any order to manage it.'],
    'admin-revenue': ['Revenue', 'Gross billing by day, month and year.'],
    'admin-profits': ['Profits', 'What RinseRush keeps after paying partners and delivery.'],
    'admin-partners': ['Laundry partners', 'Who is active right now, their workload and earnings.'],
    'admin-customers': ['Customers', 'Manage customer information and accounts.'],
    'admin-feedback': ['Reviews & complaints', 'Resolve issues and see what customers say.'],
    'admin-notify': ['Push notifications', 'Broadcast updates to customers and partners.'],
  };
  function showView(id) { $$('.view-section').forEach(v => v.classList.toggle('active', v.id === 'view-' + id)); }

  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    me = Auth.current();
    syncNav();
    if (!me) { showView('login'); lastPane = ''; return; }
    const area = hash.split('-')[0];
    const panes = PANES[me.role];
    if (!panes.includes(hash)) {
      if (PANES[area] && area !== me.role) toast(`That page is only for ${Auth.roleName(area)} accounts.`);
      location.hash = me.role;
      return;
    }
    showView(me.role);
    panes.forEach(p => { const el = $('#pane-' + p); if (el) el.classList.toggle('active', p === hash); });
    $$(`#view-${me.role} .tabbar a`).forEach(a => a.classList.toggle('active', a.dataset.tab === hash));
    const entering = lastPane !== hash;
    if (entering) closeMenus();
    lastPane = hash;
    if (entering) window.scrollTo({ top: 0, behavior: 'auto' });
    if (me.role === 'customer') renderCustomer(hash, entering);
    if (me.role === 'partner') renderPartner(hash, entering);
    if (me.role === 'admin') renderAdmin(hash, entering);
  }
  window.addEventListener('hashchange', route);

  function syncNav() {
    $('#userInfoWidget').classList.toggle('hidden', !me);
    $('#bellWrap').classList.toggle('hidden', !me || me.role === 'admin');
    if (me) {
      $('#navUserBadge').textContent = Auth.roleName(me.role);
      $('#navUserName').textContent = me.role === 'partner' ? (me.hub || me.name) : me.name;
      renderBell();
    }
  }

  /* ---------------- Notifications bell ---------------- */
  const seenKey = () => 'rinserush-seen-' + (me ? me.id : '');
  const getSeen = () => { try { return localStorage.getItem(seenKey()) || ''; } catch (e) { return ''; } };
  function renderBell() {
    if (!me || me.role === 'admin') return;
    const list = Notify.forRole(me.role);
    const seen = getSeen();
    const unread = list.filter(n => (n.createdAt || '') > seen).length;
    $('#bellCount').textContent = unread;
    $('#bellCount').classList.toggle('hidden', !unread);
    if (!$('#bellPanel').classList.contains('hidden')) fillBell(list, seen);
  }
  function fillBell(list, seen) {
    $('#bellPanel').innerHTML = `<h4>Notifications</h4>` + (list.length ? list.map(n => `<div class="notif-item ${(n.createdAt || '') > seen ? 'unread' : ''}"><strong>${esc(n.title)}</strong><p>${esc(n.message)}</p><small>${when(n.createdAt)}</small></div>`).join('') : '<p class="hint">No notifications yet.</p>');
  }
  $('#bellBtn').addEventListener('click', e => {
    e.stopPropagation();
    const panel = $('#bellPanel');
    const open = panel.classList.contains('hidden');
    closeMenus();
    if (open) {
      const list = Notify.forRole(me.role);
      fillBell(list, getSeen());
      panel.classList.remove('hidden');
      $('#bellBtn').setAttribute('aria-expanded', 'true');
      if (list[0]) { try { localStorage.setItem(seenKey(), list[0].createdAt); } catch (ex) { /* ignore */ } }
      $('#bellCount').classList.add('hidden');
    }
  });
  function closeMenus() {
    $('#bellPanel').classList.add('hidden');
    $('#bellBtn').setAttribute('aria-expanded', 'false');
    $('#adminMenu').classList.add('hidden');
    $('#adminMenuBtn').setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('click', e => { if (!e.target.closest('.bell-wrap') && !e.target.closest('.menu-wrap')) closeMenus(); });

  /* ---------------- Shared order pieces ---------------- */
  function timeline(o) {
    if (o.status === 'Cancelled') return `<p class="hint">This order was cancelled${o.paymentStatus === 'Refunded' ? ' and refunded' : ''}.</p>`;
    const cur = STAGES.indexOf(o.status);
    return `<div class="timeline">${STAGES.map((s, i) => `<div class="timeline-step ${i < cur ? 'completed' : i === cur ? 'active' : ''}"><div class="timeline-dot">${i < cur ? '✓' : i + 1}</div><span>${esc(s)}</span></div>`).join('')}</div>`;
  }
  const payTag = o => `<span class="pay-tag ${esc(String(o.paymentStatus).split(' ')[0])}">${esc(o.paymentStatus)}</span>`;

  function customerCard(o, compact) {
    const a = [];
    a.push(`<button class="btn btn-outline btn-sm" data-act="details" data-id="${esc(o.id)}">Details</button>`);
    if (o.status === 'Placed') {
      a.push(`<button class="btn btn-outline btn-sm" data-act="reschedule" data-id="${esc(o.id)}">Reschedule</button>`);
      a.push(`<button class="btn btn-danger btn-sm" data-act="cancel" data-id="${esc(o.id)}">Cancel</button>`);
    }
    if (o.paymentStatus === 'Pending' && o.status !== 'Cancelled') a.push(`<button class="btn btn-accent btn-sm" data-act="paynow" data-id="${esc(o.id)}">Pay online</button>`);
    if (o.status === 'Delivered' && !o.review) a.push(`<button class="btn btn-success btn-sm" data-act="review" data-id="${esc(o.id)}">Leave review</button>`);
    if (!o.complaint && o.status !== 'Cancelled') a.push(`<button class="btn btn-outline btn-sm" data-act="complain" data-id="${esc(o.id)}">Report issue</button>`);
    return `<article class="order-item-card">
      <div class="order-header"><strong>${esc(o.code)}</strong>${badge(o.status)}</div>
      <div class="order-meta">
        <span>🧺 <b>${esc(svcName(o.service))}</b> · ${esc(o.clothType)} · ${esc(qtyText(o))}</span>
        <span>📅 Pickup <b>${day(o.pickupDate)}</b>, ${slot(o.pickupSlot)}</span>
        ${compact ? '' : `<span>🚚 Delivery <b>${day(o.deliveryDate)}</b>, ${slot(o.deliverySlot)}</span><span>🏪 ${o.partnerName ? `Handled by <b>${esc(o.partnerName)}</b>` : 'Finding a laundry partner…'}</span>`}
      </div>
      ${timeline(o)}
      <div class="order-amount"><span>${esc(o.paymentMode)} · ${payTag(o)}</span><strong>${money(o.total)}</strong></div>
      ${o.complaint ? `<div class="complaint-tag ${esc(o.complaint.status)}"><b>Issue ${esc(o.complaint.status.toLowerCase())}:</b> ${esc(o.complaint.text)}${o.complaint.reply ? `<br><b>RinseRush:</b> ${esc(o.complaint.reply)}` : ''}</div>` : ''}
      ${o.review ? `<p class="hint">Your review: ${stars(o.review.rating)} ${esc(o.review.comment)}</p>` : ''}
      ${compact ? '' : `<div class="order-actions">${a.join('')}</div>`}
    </article>`;
  }

  function orderDetailsHtml(o, role) {
    const c = Admin.user(o.customerId);
    const partners = Admin.partners();
    const hist = (o.history || []).slice().reverse().map(h => `<li><span>${esc(h.status)} <small>by ${esc(h.by || 'system')}</small></span><small>${when(h.at)}</small></li>`).join('');
    let controls = '';
    if (role === 'admin') {
      controls = `<div class="detail-box detail-full"><h4>Manage order</h4>
        <div class="admin-controls">
          <div class="form-group"><label for="mdPartner">Laundry partner</label><select id="mdPartner" class="form-control"><option value="">— Unassigned —</option>${partners.map(p => `<option value="${esc(p.id)}" ${p.id === o.partnerId ? 'selected' : ''}>${esc(p.hub || p.name)}${p.active === false ? ' (unavailable)' : ''}</option>`).join('')}</select></div>
          <div class="form-group"><label for="mdStatus">Status</label><select id="mdStatus" class="form-control">${[...STAGES, 'Cancelled'].map(s => `<option ${s === o.status ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div>
        </div>
        <button class="btn btn-accent" type="button" id="mdSave">Save changes</button>
      </div>`;
      if (o.complaint && o.complaint.status === 'Open') {
        controls += `<div class="detail-box detail-full"><h4>Resolve complaint</h4><div class="form-group"><label for="mdReply">Reply to customer</label><textarea id="mdReply" class="form-control" rows="2" placeholder="What did you do about it?"></textarea></div><button class="btn btn-success" type="button" id="mdResolve">Mark resolved</button></div>`;
      }
    }
    let actions = '';
    if (role === 'partner' && me) {
      if (!o.partnerId && o.status === 'Placed') actions = `<button class="btn btn-accent" type="button" data-act="accept" data-id="${esc(o.id)}">Accept order</button>`;
      else if (o.partnerId === me.id && Orders.nextStage(o.status)) actions = `<button class="btn btn-accent" type="button" data-act="advance" data-id="${esc(o.id)}">Mark as ${esc(Orders.nextStage(o.status))} →</button>`;
    }
    return `<span class="modal-kicker">Order details</span>
      <h3 id="modalTitle">${esc(o.code)} ${badge(o.status)}</h3>
      <p class="modal-subtext">Placed ${when(o.createdAt)}</p>
      ${timeline(o)}
      <div class="detail-grid">
        <div class="detail-box"><h4>Customer</h4><dl>
          <dt>Name</dt><dd>${esc(o.customerName)}</dd>
          <dt>Phone</dt><dd>${esc(o.customerPhone || (c && c.phone) || '—')}</dd>
          ${role !== 'partner' ? `<dt>Email</dt><dd>${esc(o.customerEmail || (c && c.email) || '—')}</dd>` : ''}
          <dt>Address</dt><dd>${esc(o.address)}</dd></dl></div>
        <div class="detail-box"><h4>Laundry</h4><dl>
          <dt>Service</dt><dd>${esc(svcName(o.service))}</dd>
          <dt>Clothes</dt><dd>${esc(o.clothType)}</dd>
          <dt>Quantity</dt><dd>${esc(qtyText(o))}</dd>
          <dt>Notes</dt><dd>${esc(o.notes || '—')}</dd>
          <dt>Partner</dt><dd>${esc(o.partnerName || 'Unassigned')}</dd></dl></div>
        <div class="detail-box"><h4>Schedule</h4><dl>
          <dt>Pickup</dt><dd>${day(o.pickupDate)}<br>${slot(o.pickupSlot)}</dd>
          <dt>Delivery</dt><dd>${day(o.deliveryDate)}<br>${slot(o.deliverySlot)}</dd></dl></div>
        <div class="detail-box"><h4>Bill</h4><dl>
          <dt>Service</dt><dd>${money(o.base)}</dd>
          <dt>GST 18%</dt><dd>${money(o.gst)}</dd>
          <dt>Pickup fee</dt><dd>${money(o.fee)}</dd>
          <dt class="total-row">Total</dt><dd class="total-row">${money(o.total)}</dd>
          <dt>Payment</dt><dd>${esc(o.paymentMode)} · ${payTag(o)}</dd>
          ${role === 'partner' ? `<dt>Your payout</dt><dd>${money(o.base * RR.PARTNER_SHARE)}</dd>` : ''}</dl></div>
        ${o.review ? `<div class="detail-box"><h4>Review</h4><p>${stars(o.review.rating)}</p><p>${esc(o.review.comment || 'No comment')}</p><small class="hint">${when(o.review.at)}</small></div>` : ''}
        ${o.complaint ? `<div class="detail-box"><h4>Complaint · ${esc(o.complaint.status)}</h4><p>${esc(o.complaint.text)}</p>${o.complaint.reply ? `<p><b>Reply:</b> ${esc(o.complaint.reply)}</p>` : ''}<small class="hint">${when(o.complaint.at)}</small></div>` : ''}
        <div class="detail-box detail-full"><h4>Activity</h4><ul class="history">${hist}</ul></div>
        ${controls}
      </div>
      ${actions ? `<div class="modal-actions">${actions}</div>` : ''}`;
  }

  function openOrder(id) {
    const o = RRDB.get('orders', id);
    if (!o) { toast('Order not found.'); return; }
    openModal(orderDetailsHtml(o, me.role), {
      wide: true,
      onMount: body => {
        const save = body.querySelector('#mdSave');
        if (save) save.addEventListener('click', () => run(save, async () => {
          const pid = body.querySelector('#mdPartner').value;
          const st = body.querySelector('#mdStatus').value;
          let cur = RRDB.get('orders', id);
          if ((cur.partnerId || '') !== pid) await Orders.assign(id, pid);
          cur = RRDB.get('orders', id);
          if (cur.status !== st) {
            if (st !== 'Cancelled' && st !== 'Placed' && !cur.partnerId) throw new Error('Assign a laundry partner before moving the order forward.');
            await Orders.setStatus(id, st, 'admin');
          }
          openOrder(id);
        }, 'Order updated.'));
        const res = body.querySelector('#mdResolve');
        if (res) res.addEventListener('click', () => run(res, async () => { await Orders.resolveComplaint(id, body.querySelector('#mdReply').value); openOrder(id); }, 'Complaint resolved.'));
      },
    });
  }

  /* ---------------- Customer modals ---------------- */
  function paymentModal(payload, b) {
    const modes = [['UPI', 'UPI — GPay / PhonePe / Paytm'], ['Card', 'Credit / Debit card'], ['COD', 'Cash on delivery']];
    openModal(`<span class="modal-kicker">Almost there</span><h3 id="modalTitle">Review & pay</h3>
      <table class="bill-table">
        <tr><td>${esc(svcName(payload.service))} × ${esc(payload.qty)} ${esc(unitOf(payload.service))}</td><td>${money(b.base)}</td></tr>
        <tr><td>GST (18%)</td><td>${money(b.gst)}</td></tr>
        <tr><td>Doorstep pickup & delivery</td><td>${money(b.fee)}</td></tr>
        <tr><td>Total payable</td><td>${money(b.total)}</td></tr>
      </table>
      <p class="hint">Pickup ${day(payload.pickupDate)}, ${slot(payload.pickupSlot)} · Delivery ${day(payload.deliveryDate)}, ${slot(payload.deliverySlot)}</p>
      <div class="pay-options">${modes.map(([v, l]) => `<label class="pay-option"><input type="radio" name="payMode" value="${v}" ${v === payload.paymentMode ? 'checked' : ''}> ${esc(l)}</label>`).join('')}</div>
      <div id="payArea"><button class="btn btn-accent btn-block" type="button" id="payGo">Pay ${money(b.total)} & place order</button>
      <p class="secure-note">Simulated checkout for the demo — no real money moves.</p></div>`, {
      onMount: body => {
        const go = body.querySelector('#payGo');
        const label = () => { const m = body.querySelector('input[name=payMode]:checked').value; go.textContent = m === 'COD' ? `Place order — pay ${money(b.total)} on delivery` : `Pay ${money(b.total)} & place order`; };
        body.querySelectorAll('input[name=payMode]').forEach(r => r.addEventListener('change', label));
        label();
        go.addEventListener('click', async () => {
          const mode = body.querySelector('input[name=payMode]:checked').value;
          body.querySelector('#payArea').innerHTML = `<div class="processing"><span class="spinner"></span> ${mode === 'COD' ? 'Placing your order…' : 'Processing payment…'}</div>`;
          await new Promise(r => setTimeout(r, 1100));
          try {
            const o = await Orders.create(me, { ...payload, paymentMode: mode });
            body.innerHTML = `<span class="modal-kicker">Order placed</span><h3 id="modalTitle">You’re all set ✓</h3>
              <p class="modal-subtext">Order <b>${esc(o.code)}</b> is booked. ${mode === 'COD' ? 'Pay on delivery.' : 'Payment received.'} A laundry partner will accept it shortly — track it live in My orders.</p>
              <div class="modal-actions"><button class="btn btn-outline" type="button" data-close>Book another</button><a class="btn btn-accent" href="#customer-orders" data-close>Track order</a></div>`;
            body.querySelectorAll('[data-close]').forEach(x => x.addEventListener('click', closeModal));
            $('#orderForm').reset();
            fillBookingDefaults();
            resetSchedule();
            updateBill();
          } catch (e) {
            body.querySelector('#payArea').innerHTML = `<p class="form-error">${esc(e.message)}</p><button class="btn btn-outline btn-block" type="button" data-close>Go back</button>`;
            body.querySelector('[data-close]').addEventListener('click', closeModal);
          }
        });
      },
    });
  }

  function rescheduleModal(o) {
    openModal(`<span class="modal-kicker">Change your plans</span><h3 id="modalTitle">Reschedule ${esc(o.code)}</h3>
      <div class="form-row margin-top"><div class="form-group"><label for="rsPD">Pickup date</label><input type="date" id="rsPD" class="form-control" min="${RR.todayYmd()}" value="${esc(o.pickupDate < RR.todayYmd() ? RR.todayYmd() : o.pickupDate)}"></div>
      <div class="form-group"><label for="rsPS">Pickup time</label><select id="rsPS" class="form-control">${SLOTS.map(s => `<option value="${esc(s)}" ${s === o.pickupSlot ? 'selected' : ''}>${slot(s)}</option>`).join('')}</select></div></div>
      <div class="form-row"><div class="form-group"><label for="rsDD">Delivery date</label><input type="date" id="rsDD" class="form-control" min="${RR.todayYmd()}" value="${esc(o.deliveryDate)}"></div>
      <div class="form-group"><label for="rsDS">Delivery time</label><select id="rsDS" class="form-control">${SLOTS.map(s => `<option value="${esc(s)}" ${s === o.deliverySlot ? 'selected' : ''}>${slot(s)}</option>`).join('')}</select></div></div>
      <p class="form-error hidden" id="rsErr"></p>
      <div class="modal-actions"><button class="btn btn-outline" type="button" id="rsCancel">Keep current</button><button class="btn btn-accent" type="button" id="rsSave">Save new time</button></div>`, {
      onMount: body => {
        body.querySelector('#rsCancel').addEventListener('click', closeModal);
        body.querySelector('#rsPD').addEventListener('change', () => { const p = body.querySelector('#rsPD').value; const d = body.querySelector('#rsDD'); d.min = p; if (d.value < p) d.value = addDays(p, 2); });
        body.querySelector('#rsSave').addEventListener('click', async e => {
          try {
            e.target.disabled = true;
            await Orders.reschedule(o.id, { pickupDate: body.querySelector('#rsPD').value, pickupSlot: body.querySelector('#rsPS').value, deliveryDate: body.querySelector('#rsDD').value, deliverySlot: body.querySelector('#rsDS').value });
            closeModal(); toast('Pickup rescheduled.');
          } catch (ex) { showErr(body.querySelector('#rsErr'), ex.message); e.target.disabled = false; }
        });
      },
    });
  }

  function reviewModal(o) {
    let rating = 5;
    openModal(`<span class="modal-kicker">We’d love to know</span><h3 id="modalTitle">How did we do?</h3>
      <p class="modal-subtext">${esc(o.code)} · ${esc(svcName(o.service))} by ${esc(o.partnerName || 'RinseRush')}</p>
      <div class="rating-pick" role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" data-n="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">★</button>`).join('')}</div>
      <div class="form-group"><label for="rvText">Anything you’d like to share?</label><textarea id="rvText" class="form-control" rows="3" maxlength="300" placeholder="Tell us about your experience…"></textarea></div>
      <div class="modal-actions"><button class="btn btn-outline" type="button" id="rvCancel">Cancel</button><button class="btn btn-accent" type="button" id="rvSend">Send review</button></div>`, {
      onMount: body => {
        const paint = () => body.querySelectorAll('.rating-pick button').forEach(b => { const on = +b.dataset.n <= rating; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(+b.dataset.n === rating)); });
        paint();
        body.querySelector('.rating-pick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { rating = +b.dataset.n; paint(); } });
        body.querySelector('#rvCancel').addEventListener('click', closeModal);
        body.querySelector('#rvSend').addEventListener('click', e => run(e.target, async () => { await Orders.review(o.id, rating, body.querySelector('#rvText').value); closeModal(); }, 'Thanks for your review!'));
      },
    });
  }

  function complaintModal(o) {
    openModal(`<span class="modal-kicker">Report an issue</span><h3 id="modalTitle">What went wrong?</h3>
      <p class="modal-subtext">${esc(o.code)} — our team will look into it and reply here.</p>
      <div class="form-group"><label for="cmText">Describe the problem</label><textarea id="cmText" class="form-control" rows="4" maxlength="500" placeholder="e.g. a stain was not removed, an item is missing, pickup was late…"></textarea></div>
      <p class="form-error hidden" id="cmErr"></p>
      <div class="modal-actions"><button class="btn btn-outline" type="button" id="cmCancel">Cancel</button><button class="btn btn-warning" type="button" id="cmSend">Submit complaint</button></div>`, {
      onMount: body => {
        body.querySelector('#cmCancel').addEventListener('click', closeModal);
        body.querySelector('#cmSend').addEventListener('click', async e => {
          try { e.target.disabled = true; await Orders.complain(o.id, body.querySelector('#cmText').value); closeModal(); toast('Complaint sent. We’ll get back to you.'); }
          catch (ex) { showErr(body.querySelector('#cmErr'), ex.message); e.target.disabled = false; }
        });
      },
    });
  }

  function payNowModal(o) {
    openModal(`<span class="modal-kicker">Pay online</span><h3 id="modalTitle">${money(o.total)} for ${esc(o.code)}</h3>
      <div class="pay-options"><label class="pay-option"><input type="radio" name="pn" value="UPI" checked> UPI — GPay / PhonePe / Paytm</label><label class="pay-option"><input type="radio" name="pn" value="Card"> Credit / Debit card</label></div>
      <div id="pnArea"><button class="btn btn-accent btn-block" type="button" id="pnGo">Pay ${money(o.total)}</button><p class="secure-note">Simulated checkout — no real money moves.</p></div>`, {
      onMount: body => body.querySelector('#pnGo').addEventListener('click', async () => {
        const mode = body.querySelector('input[name=pn]:checked').value;
        body.querySelector('#pnArea').innerHTML = '<div class="processing"><span class="spinner"></span> Processing payment…</div>';
        await new Promise(r => setTimeout(r, 1000));
        try { await RRDB.patch('orders', o.id, { paymentMode: mode, paymentStatus: 'Paid' }); closeModal(); toast('Payment received. Thank you!'); }
        catch (e) { body.querySelector('#pnArea').innerHTML = `<p class="form-error">${esc(e.message)}</p>`; }
      }),
    });
  }

  /* ---------------- Global action handler ---------------- */
  async function onAction(e) {
    const b = e.target.closest('[data-act]');
    if (!b || !me) return;
    const id = b.dataset.id;
    const o = id ? RRDB.get('orders', id) : null;
    switch (b.dataset.act) {
      case 'details': case 'open': openOrder(id); break;
      case 'reschedule': if (o) rescheduleModal(o); break;
      case 'review': if (o) reviewModal(o); break;
      case 'complain': if (o) complaintModal(o); break;
      case 'paynow': if (o) payNowModal(o); break;
      case 'cancel':
        if (o && await confirmBox(`Cancel ${o.code}?`, o.paymentStatus === 'Paid' ? `Your payment of ${money(o.total)} will be refunded.` : 'This pickup will be cancelled.', 'Cancel order', true)) await run(null, () => Orders.cancel(id, me.role), 'Order cancelled.');
        break;
      case 'accept':
        await run(b, () => Orders.accept(id, RRDB.get('users', me.id)), 'Order accepted — it is now in your jobs.');
        if (modal.classList.contains('active')) closeModal();
        break;
      case 'advance': {
        const next = o && Orders.nextStage(o.status);
        await run(b, () => Orders.advance(id, 'partner'), next ? `${o.code} marked as ${next}.` : '');
        if (modal.classList.contains('active')) closeModal();
        break;
      }
      case 'toggle-partner': {
        const p = RRDB.get('users', id);
        if (p) await run(b, () => Admin.updateUser(id, { active: p.active === false }), p.active === false ? `${p.hub} is active again.` : `${p.hub} marked inactive.`);
        break;
      }
      case 'edit-partner': partnerModal(id); break;
      case 'customer': customerModal(id); break;
      case 'del-notif':
        if (await confirmBox('Delete this notification?', 'It will disappear for everyone.', 'Delete', true)) await run(null, () => Notify.remove(id), 'Notification deleted.');
        break;
      default: break;
    }
  }
  document.querySelector('.main-container').addEventListener('click', onAction);
  // One delegated listener for everything rendered inside the modal
  $('#modalBody').addEventListener('click', e => {
    if (e.target.closest('[data-act]')) { onAction(e); return; }
    const tr = e.target.closest('tr[data-modal-order]');
    if (tr) openOrder(tr.dataset.modalOrder);
  });
  // Clickable table rows
  document.querySelector('.main-container').addEventListener('click', e => {
    const tr = e.target.closest('tr[data-order]');
    if (tr && !e.target.closest('[data-act]')) openOrder(tr.dataset.order);
    const cr = e.target.closest('tr[data-customer]');
    if (cr) customerModal(cr.dataset.customer);
  });
  document.querySelector('.main-container').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const tr = e.target.closest('tr[data-order], tr[data-customer]');
    if (tr) tr.click();
  });

  /* ================= CUSTOMER HOME ================= */
  function fillBookingDefaults() { if (me && me.address && !$('#deliveryAddress').value) $('#deliveryAddress').value = me.address; }
  function renderCustomer(pane, entering) {
    $('#custHello').textContent = me.name.split(' ')[0];
    const mine = Orders.forCustomer(me.id);
    const active = mine.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled');
    $('#custOrderCount').textContent = active.length || '';
    if (pane === 'customer') {
      if (entering) fillBookingDefaults();
      $('#customerRecent').innerHTML = mine.length ? mine.slice(0, 2).map(o => customerCard(o, true)).join('') : '<p class="empty">No orders yet — book your first pickup.</p>';
    }
    if (pane === 'customer-orders') {
      const f = ui.custFilter;
      const list = f === 'active' ? active : f === 'past' ? mine.filter(o => !active.includes(o)) : mine;
      $('#customerOrdersList').innerHTML = list.length ? list.map(o => customerCard(o, false)).join('') : `<p class="empty">${f === 'active' ? 'No active orders right now.' : 'Nothing here yet.'} <a class="text-link" href="#customer">Book a pickup →</a></p>`;
    }
    if (pane === 'customer-profile' && entering) {
      $('#cpName').value = me.name || '';
      $('#cpEmail').value = me.email || '';
      $('#cpPhone').value = me.phone || '';
      $('#cpAddress').value = me.address || '';
      $('#cpPassword').value = '';
      showErr($('#cpError'), '');
    }
  }
  $('#custOrderFilter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    ui.custFilter = b.dataset.f;
    $$('#custOrderFilter button').forEach(x => x.classList.toggle('active', x === b));
    route();
  });
  $('#orderForm').addEventListener('submit', e => {
    e.preventDefault();
    showErr($('#orderError'), '');
    const payload = {
      service: $('#serviceType').value, clothType: $('#clothType').value, qty: $('#itemQuantity').value,
      pickupDate: $('#pickupDate').value, pickupSlot: $('#pickupSlot').value,
      deliveryDate: $('#deliveryDate').value, deliverySlot: $('#deliverySlot').value,
      address: $('#deliveryAddress').value, notes: $('#orderNotes').value, paymentMode: $('#paymentMode').value,
    };
    try { const b = Orders.check(payload); payload.qty = parseInt(payload.qty, 10); paymentModal(payload, b); }
    catch (ex) { showErr($('#orderError'), ex.message); }
  });
  $('#custProfileForm').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    showErr($('#cpError'), '');
    try {
      btn.disabled = true;
      me = await Auth.updateProfile(me.id, { name: $('#cpName').value, phone: $('#cpPhone').value, address: $('#cpAddress').value, password: $('#cpPassword').value });
      $('#cpPassword').value = '';
      syncNav();
      toast('Profile updated.');
    } catch (ex) { showErr($('#cpError'), ex.message); }
    finally { btn.disabled = false; }
  });

  /* ================= PARTNER HOME ================= */
  function renderPartner(pane, entering) {
    const fresh = RRDB.get('users', me.id) || me;
    me = fresh;
    const st = Admin.partnerStats(me);
    const available = me.active !== false;
    $('#partnerHubName').textContent = me.hub || me.name;
    $('#partnerArea').textContent = `${me.area ? me.area + ' · ' : ''}Run by ${me.name}`;
    $('#availToggle').setAttribute('aria-pressed', String(available));
    $('#availText').textContent = available ? 'Available for new orders' : 'Not taking new orders';
    const requests = Orders.unassigned();
    $('#partnerStats').innerHTML = [
      [money0(st.earnings), 'Total payouts earned', `${Math.round(RR.PARTNER_SHARE * 100)}% of service value`],
      [st.active, 'Jobs in progress', `${requests.length} new request${requests.length === 1 ? '' : 's'} waiting`],
      [st.completed, 'Orders delivered', st.rating ? `${st.rating.toFixed(1)} ★ from ${st.reviews} review${st.reviews === 1 ? '' : 's'}` : 'No reviews yet'],
    ].map(([v, l, s]) => `<div class="glass-stat"><span class="stat-value">${esc(v)}</span><span class="stat-label">${esc(l)}</span><span class="stat-sub">${esc(s)}</span></div>`).join('');

    if (pane === 'partner') {
      $('#partnerRequests').innerHTML = !available
        ? '<p class="empty">You’re marked as unavailable. Turn availability on to see and accept new orders.</p>'
        : requests.length ? requests.map(o => `<article class="order-item-card">
            <div class="order-header"><strong>${esc(o.code)}</strong>${badge('Unassigned')}</div>
            <div class="order-meta"><span>🧺 <b>${esc(svcName(o.service))}</b> · ${esc(o.clothType)} · ${esc(qtyText(o))}</span>
            <span>📅 Pickup <b>${day(o.pickupDate)}</b>, ${slot(o.pickupSlot)}</span><span>📍 ${esc(o.address)}</span>
            ${o.notes ? `<span>📝 ${esc(o.notes)}</span>` : ''}</div>
            <div class="order-amount"><span>Your payout</span><strong>${money(o.base * RR.PARTNER_SHARE)}</strong></div>
            <div class="order-actions"><button class="btn btn-accent btn-sm" data-act="accept" data-id="${esc(o.id)}">Accept order</button><button class="btn btn-outline btn-sm" data-act="details" data-id="${esc(o.id)}">Details</button></div>
          </article>`).join('') : '<p class="empty">No new requests right now. New orders appear here instantly.</p>';
      const jobs = Orders.forPartner(me.id).filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled');
      $('#partnerJobs').innerHTML = jobs.length ? jobs.map(o => {
        const next = Orders.nextStage(o.status);
        return `<article class="order-item-card">
          <div class="order-header"><strong>${esc(o.code)}</strong>${badge(o.status)}</div>
          <div class="order-meta"><span>👤 <b>${esc(o.customerName)}</b> · ${esc(o.customerPhone)}</span>
          <span>🧺 ${esc(svcName(o.service))} · ${esc(o.clothType)} · ${esc(qtyText(o))}</span>
          <span>🚚 Deliver by <b>${day(o.deliveryDate)}</b>, ${slot(o.deliverySlot)}</span><span>📍 ${esc(o.address)}</span></div>
          ${timeline(o)}
          <div class="order-amount"><span>${esc(o.paymentMode)} · ${payTag(o)}</span><strong>${money(o.total)}</strong></div>
          <div class="order-actions">${next ? `<button class="btn btn-accent btn-sm" data-act="advance" data-id="${esc(o.id)}">Mark as ${esc(next)} →</button>` : ''}<button class="btn btn-outline btn-sm" data-act="details" data-id="${esc(o.id)}">Details</button></div>
        </article>`;
      }).join('') : '<p class="empty">No jobs in progress. Accept a request to get started.</p>';
    }
    if (pane === 'partner-history') {
      const done = Orders.forPartner(me.id).filter(o => o.status === 'Delivered');
      $('#partnerHistory').innerHTML = done.length ? done.map(o => {
        const del = (o.history || []).find(h => h.status === 'Delivered');
        return `<tr data-order="${esc(o.id)}" tabindex="0"><td>${esc(o.code)}</td><td>${esc(o.customerName)}</td><td>${esc(svcName(o.service))}</td><td class="nowrap">${del ? when(del.at) : day(o.deliveryDate)}</td><td class="num">${money(o.base * RR.PARTNER_SHARE)}</td><td>${o.review ? stars(o.review.rating) : '—'}</td></tr>`;
      }).join('') : '<tr><td colspan="6" class="hint">No completed orders yet.</td></tr>';
    }
    if (pane === 'partner-profile' && entering) {
      $('#ppHub').value = me.hub || '';
      $('#ppArea').value = me.area || '';
      $('#ppName').value = me.name || '';
      $('#ppPhone').value = me.phone || '';
      $('#ppAddress').value = me.address || '';
      $('#ppPassword').value = '';
      showErr($('#ppError'), '');
    }
  }
  $('#availToggle').addEventListener('click', e => {
    if (!me || me.role !== 'partner') return;
    const on = me.active === false;
    run(e.currentTarget, () => RRDB.patch('users', me.id, { active: on }), on ? 'You’re available for new orders.' : 'You won’t receive new requests.');
  });
  $('#partnerProfileForm').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    showErr($('#ppError'), '');
    try {
      btn.disabled = true;
      if (!$('#ppHub').value.trim()) throw new Error('Hub name cannot be empty.');
      me = await Auth.updateProfile(me.id, { hub: $('#ppHub').value, area: $('#ppArea').value, name: $('#ppName').value, phone: $('#ppPhone').value, address: $('#ppAddress').value, password: $('#ppPassword').value });
      $('#ppPassword').value = '';
      syncNav();
      toast('Hub profile saved.');
    } catch (ex) { showErr($('#ppError'), ex.message); }
    finally { btn.disabled = false; }
  });

  /* ================= ADMIN HOME ================= */
  $('#adminMenuBtn').addEventListener('click', e => {
    e.stopPropagation();
    const open = $('#adminMenu').classList.contains('hidden');
    closeMenus();
    if (open) { $('#adminMenu').classList.remove('hidden'); $('#adminMenuBtn').setAttribute('aria-expanded', 'true'); $('#adminMenu a.active, #adminMenu a').focus(); }
  });
  $('#adminMenu').addEventListener('click', e => { if (e.target.closest('a')) closeMenus(); });

  const orderRow = o => `<tr data-order="${esc(o.id)}" tabindex="0"><td><b>${esc(o.code)}</b></td><td>${esc(o.customerName)}</td><td>${esc(svcName(o.service))}</td><td>${o.partnerName ? esc(o.partnerName) : badge('Unassigned')}</td><td>${badge(o.status)}</td><td class="num">${money(o.total)}</td></tr>`;
  const kpi = (v, l, s, cls = '') => `<div class="glass-stat"><span class="stat-value ${cls}">${esc(v)}</span><span class="stat-label">${esc(l)}</span>${s ? `<span class="stat-sub">${esc(s)}</span>` : ''}</div>`;

  function renderBars(el, rows, key, fmt) {
    const max = Math.max(1, ...rows.map(r => Math.abs(r[key])));
    el.classList.toggle('dense', rows.length > 8);
    el.innerHTML = rows.map((r, i) => `<div class="bar ${r[key] < 0 ? 'neg' : ''} ${i === rows.length - 1 ? 'now' : ''}" title="${esc(r.label)}: ${esc(fmt(r[key]))}"><b>${r[key] ? esc(fmt(r[key])) : ''}</b><i style="height:${(Math.abs(r[key]) / max * 82).toFixed(1)}%"></i><span>${esc(r.label)}</span></div>`).join('');
  }
  const compact = n => { const a = Math.abs(n); const s = n < 0 ? '−' : ''; return a >= 100000 ? s + '₹' + (a / 100000).toFixed(1) + 'L' : a >= 1000 ? s + '₹' + (a / 1000).toFixed(1) + 'k' : s + '₹' + Math.round(a); };

  function renderAdmin(pane, entering) {
    const [title, sub] = ADMIN_TITLES[pane];
    $('#adminTitle').textContent = title;
    $('#adminSubtitle').textContent = sub;
    $('#adminMenuLabel').textContent = title;
    $$('#adminMenu a').forEach(a => a.classList.toggle('active', a.dataset.v === pane));
    const t = Admin.totals();
    $('#mbOrders').textContent = t.unassigned ? t.unassigned + ' new' : '';
    $('#mbPartners').textContent = t.activePartners;
    $('#mbComplaints').textContent = t.openComplaints || '';
    const all = Orders.all();

    if (pane === 'admin') {
      $('#adminKpis').innerHTML = [
        kpi(money0(t.today), 'Revenue today', `${money0(t.month)} this month`, 'highlight-text'),
        kpi(t.orders, 'Total orders', `${t.inProgress} in progress`),
        kpi(t.unassigned, 'Waiting for a partner', t.unassigned ? 'Assign from the order details' : 'All orders assigned'),
        kpi(t.activePartners, 'Active laundry partners', `${Admin.partners().length} partners in total`),
        kpi(t.customers, 'Customers', 'Registered accounts'),
        kpi(t.openComplaints, 'Open complaints', t.openComplaints ? 'Needs attention' : 'All resolved', t.openComplaints ? 'neg' : ''),
      ].join('');
      $('#adminRecent').innerHTML = all.length ? all.slice(0, 8).map(orderRow).join('') : '<tr><td colspan="6" class="hint">No orders yet.</td></tr>';
    }

    if (pane === 'admin-orders') {
      const sel = $('#aoPartner');
      const cur = sel.value;
      sel.innerHTML = '<option value="">All partners</option><option value="__none">Unassigned</option>' + Admin.partners().map(p => `<option value="${esc(p.id)}">${esc(p.hub || p.name)}</option>`).join('');
      sel.value = cur;
      const q = $('#aoSearch').value.trim().toLowerCase();
      const st = $('#aoStatus').value;
      const list = all.filter(o => (!st || o.status === st)
        && (!cur || (cur === '__none' ? !o.partnerId : o.partnerId === cur))
        && (!q || [o.code, o.customerName, o.partnerName, o.address, o.customerPhone].some(v => String(v || '').toLowerCase().includes(q))));
      $('#aoCount').textContent = `${list.length} of ${all.length} orders · click a row for full details`;
      $('#adminOrdersTable').innerHTML = list.length ? list.map(o => `<tr data-order="${esc(o.id)}" tabindex="0"><td><b>${esc(o.code)}</b></td><td class="nowrap">${when(o.createdAt)}</td><td>${esc(o.customerName)}</td><td>${esc(svcName(o.service))}</td><td class="nowrap">${day(o.pickupDate)}</td><td>${o.partnerName ? esc(o.partnerName) : badge('Unassigned')}</td><td>${badge(o.status)}</td><td>${esc(o.paymentMode)} · ${payTag(o)}</td><td class="num">${money(o.total)}</td></tr>`).join('') : '<tr><td colspan="9" class="hint">No orders match these filters.</td></tr>';
    }

    if (pane === 'admin-revenue') {
      const p = ui.revPeriod;
      const rows = Admin.series(p);
      const label = { daily: 'Last 14 days', monthly: 'Last 12 months', yearly: 'By year' }[p];
      $('#revEyebrow').textContent = label;
      const sum = rows.reduce((s, r) => s + r.revenue, 0);
      const cnt = rows.reduce((s, r) => s + r.count, 0);
      $('#revKpis').innerHTML = [
        kpi(money0(t.today), 'Today', ''),
        kpi(money0(t.month), 'This month', ''),
        kpi(money0(t.year), 'This year', `${money0(t.all)} all time`, 'highlight-text'),
      ].join('');
      renderBars($('#revBars'), rows, 'revenue', compact);
      $('#revTable').innerHTML = rows.slice().reverse().map(r => `<tr><td>${esc(r.label)}</td><td class="num">${r.count}</td><td class="num">${money(r.base)}</td><td class="num">${money(r.fees)}</td><td class="num">${money(r.gst)}</td><td class="num"><b>${money(r.revenue)}</b></td></tr>`).join('')
        + `<tr class="total"><td><b>${esc(label)} total</b></td><td class="num"><b>${cnt}</b></td><td></td><td></td><td></td><td class="num"><b>${money(sum)}</b></td></tr>`;
    }

    if (pane === 'admin-profits') {
      const p = ui.pfPeriod;
      const share = Math.min(100, Math.max(0, parseFloat($('#pfShare').value) || 0)) / 100;
      const cost = Math.max(0, parseFloat($('#pfCost').value) || 0);
      const rows = Admin.profit(p, share, cost);
      const label = { daily: 'Last 14 days', monthly: 'Last 12 months', yearly: 'By year' }[p];
      $('#pfEyebrow').textContent = label;
      const tot = rows.reduce((a, r) => ({ income: a.income + r.income, payout: a.payout + r.payout, logistics: a.logistics + r.logistics, profit: a.profit + r.profit, count: a.count + r.count }), { income: 0, payout: 0, logistics: 0, profit: 0, count: 0 });
      const margin = tot.income ? tot.profit / tot.income : 0;
      const last = rows[rows.length - 1] || { profit: 0 };
      $('#pfKpis').innerHTML = [
        kpi(money0(tot.profit), `Net profit · ${label.toLowerCase()}`, `${(margin * 100).toFixed(1)}% margin`, tot.profit >= 0 ? 'pos' : 'neg'),
        kpi(money0(last.profit), `Current ${p === 'daily' ? 'day' : p === 'monthly' ? 'month' : 'year'}`, last.label || '', last.profit >= 0 ? 'pos' : 'neg'),
        kpi(money0(tot.payout), 'Paid to partners', `${money0(tot.logistics)} on delivery`),
      ].join('');
      renderBars($('#pfBars'), rows, 'profit', compact);
      $('#pfTable').innerHTML = rows.slice().reverse().map(r => `<tr><td>${esc(r.label)}</td><td class="num">${r.count}</td><td class="num">${money(r.income)}</td><td class="num">−${money(r.payout)}</td><td class="num">−${money(r.logistics)}</td><td class="num ${r.profit >= 0 ? 'pos' : 'neg'}"><b>${money(r.profit)}</b></td><td class="num">${r.income ? (r.margin * 100).toFixed(1) + '%' : '—'}</td></tr>`).join('')
        + `<tr><td><b>Total</b></td><td class="num"><b>${tot.count}</b></td><td class="num"><b>${money(tot.income)}</b></td><td class="num">−${money(tot.payout)}</td><td class="num">−${money(tot.logistics)}</td><td class="num ${tot.profit >= 0 ? 'pos' : 'neg'}"><b>${money(tot.profit)}</b></td><td class="num">${(margin * 100).toFixed(1)}%</td></tr>`;
    }

    if (pane === 'admin-partners') {
      const ps = Admin.partners().filter(p => ui.partnerFilter === 'all' || p.active !== false);
      $('#partnersHeading').textContent = ui.partnerFilter === 'all' ? 'All partners' : `Currently active (${ps.length})`;
      $('#adminPartners').innerHTML = ps.length ? ps.map(p => {
        const s = Admin.partnerStats(p);
        const on = p.active !== false;
        return `<div class="partner-row"><span class="partner-avatar">${esc(initials(p.hub || p.name))}</span>
          <div><strong><span class="status-dot ${on ? 'on' : ''}"></span>${esc(p.hub || p.name)}</strong><small>${esc(p.name)} · ${esc(p.area || 'No area set')} · ${esc(p.phone || '')}</small>
          <div class="facts"><span>Active jobs <b>${s.active}</b></span><span>Delivered <b>${s.completed}</b></span><span>Earned <b>${money0(s.earnings)}</b></span><span>Rating <b>${s.rating ? s.rating.toFixed(1) + ' ★' : '—'}</b></span></div></div>
          <div class="row-actions"><button class="btn btn-outline btn-sm" data-act="edit-partner" data-id="${esc(p.id)}">Manage</button><button class="btn ${on ? 'btn-outline' : 'btn-accent'} btn-sm" data-act="toggle-partner" data-id="${esc(p.id)}">${on ? 'Deactivate' : 'Activate'}</button></div></div>`;
      }).join('') : '<p class="empty">No active partners. Activate one or add a new partner.</p>';
    }

    if (pane === 'admin-customers') {
      const q = $('#acSearch').value.trim().toLowerCase();
      const cs = Admin.customers().filter(c => !q || [c.name, c.email, c.phone, c.address].some(v => String(v || '').toLowerCase().includes(q)));
      $('#adminCustomers').innerHTML = cs.length ? cs.map(c => {
        const os = Orders.forCustomer(c.id).filter(o => o.status !== 'Cancelled');
        return `<tr data-customer="${esc(c.id)}" tabindex="0"><td><b>${esc(c.name)}</b></td><td>${esc(c.email)}</td><td class="nowrap">${esc(c.phone || '—')}</td><td class="num">${os.length}</td><td class="num">${money(os.reduce((s, o) => s + o.total, 0))}</td><td>${c.active === false ? badge('Cancelled').replace('>Cancelled<', '>Deactivated<') : '<span class="status-dot on"></span>Active'}</td></tr>`;
      }).join('') : '<tr><td colspan="6" class="hint">No customers found.</td></tr>';
    }

    if (pane === 'admin-feedback') {
      const comps = all.filter(o => o.complaint).sort((a, b) => (a.complaint.status === 'Open' ? 0 : 1) - (b.complaint.status === 'Open' ? 0 : 1) || (b.complaint.at || '').localeCompare(a.complaint.at || ''));
      $('#adminComplaints').innerHTML = comps.length ? comps.map(o => `<article class="order-item-card"><div class="order-header"><strong>${esc(o.code)} · ${esc(o.customerName)}</strong>${badge(o.complaint.status === 'Open' ? 'Placed' : 'Delivered').replace(/>(Placed|Delivered)</, `>${o.complaint.status}<`)}</div>
        <p class="order-meta">${esc(o.complaint.text)}</p>${o.complaint.reply ? `<p class="hint"><b>Reply:</b> ${esc(o.complaint.reply)}</p>` : ''}<p class="hint">${when(o.complaint.at)} · ${esc(o.partnerName || 'Unassigned')}</p>
        <div class="order-actions"><button class="btn ${o.complaint.status === 'Open' ? 'btn-accent' : 'btn-outline'} btn-sm" data-act="open" data-id="${esc(o.id)}">${o.complaint.status === 'Open' ? 'Open & resolve' : 'View order'}</button></div></article>`).join('') : '<p class="empty">No complaints. 🎉</p>';
      const revs = all.filter(o => o.review).sort((a, b) => (b.review.at || '').localeCompare(a.review.at || ''));
      const avg = revs.length ? revs.reduce((s, o) => s + o.review.rating, 0) / revs.length : 0;
      $('#avgRating').textContent = revs.length ? `${avg.toFixed(1)} ★ average · ${revs.length}` : 'No reviews';
      $('#adminReviews').innerHTML = revs.length ? revs.map(o => `<article class="order-item-card"><div class="order-header"><strong>${esc(o.customerName)}</strong>${stars(o.review.rating)}</div><p class="order-meta">${esc(o.review.comment || 'No comment')}</p><p class="hint">${esc(o.code)} · ${esc(o.partnerName || '')} · ${when(o.review.at)}</p></article>`).join('') : '<p class="empty">No reviews yet.</p>';
    }

    if (pane === 'admin-notify') {
      const ns = Notify.all();
      const aud = { all: 'Everyone', customers: 'Customers', partners: 'Partners' };
      $('#adminNotifs').innerHTML = ns.length ? ns.map(n => `<article class="order-item-card"><div class="order-header"><strong>${esc(n.title)}</strong><span class="badge">${esc(aud[n.audience] || n.audience)}</span></div><p class="order-meta">${esc(n.message)}</p><p class="hint">${when(n.createdAt)} · by ${esc(n.by || 'Admin')}</p><div class="order-actions"><button class="btn btn-outline btn-sm" data-act="del-notif" data-id="${esc(n.id)}">Delete</button></div></article>`).join('') : '<p class="empty">No notifications sent yet.</p>';
    }
  }

  // admin static controls
  ['#aoSearch', '#aoStatus', '#aoPartner', '#acSearch'].forEach(s => $(s).addEventListener('input', route));
  ['#pfShare', '#pfCost'].forEach(s => $(s).addEventListener('input', route));
  $$('.period-seg').forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (seg.dataset.for === 'revenue') ui.revPeriod = b.dataset.p; else ui.pfPeriod = b.dataset.p;
    seg.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
    route();
  }));
  $('#partnerFilter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    ui.partnerFilter = b.dataset.f;
    $$('#partnerFilter button').forEach(x => x.classList.toggle('active', x === b));
    route();
  });
  $('#addPartnerForm').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    showErr($('#apError'), '');
    try {
      btn.disabled = true;
      const p = await Admin.addPartner({ hub: $('#apHub').value, name: $('#apName').value, area: $('#apArea').value, phone: $('#apPhone').value, email: $('#apEmail').value });
      e.target.reset();
      toast(`${p.hub} added as an active partner.`);
    } catch (ex) { showErr($('#apError'), ex.message); }
    finally { btn.disabled = false; }
  });
  $('#adminNotificationForm').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    showErr($('#notifError'), '');
    try {
      btn.disabled = true;
      await Notify.send({ title: $('#notifTitle').value, message: $('#notifMessage').value, audience: $('#notifAudience').value }, me);
      e.target.reset();
      toast('Notification sent.');
    } catch (ex) { showErr($('#notifError'), ex.message); }
    finally { btn.disabled = false; }
  });

  function partnerModal(id) {
    const p = Admin.user(id);
    if (!p) return;
    const s = Admin.partnerStats(p);
    const jobs = Orders.forPartner(id).slice(0, 6);
    openModal(`<span class="modal-kicker">Laundry partner</span><h3 id="modalTitle">${esc(p.hub || p.name)}</h3>
      <p class="modal-subtext">${p.active !== false ? '<span class="status-dot on"></span>Active' : '<span class="status-dot"></span>Inactive'} · joined ${when(p.createdAt)} · ${s.completed} delivered · ${money0(s.earnings)} earned</p>
      <form id="mpForm" novalidate>
        <div class="form-row"><div class="form-group"><label for="mpHub">Hub name</label><input id="mpHub" class="form-control" value="${esc(p.hub || '')}"></div><div class="form-group"><label for="mpArea">Service area</label><input id="mpArea" class="form-control" value="${esc(p.area || '')}"></div></div>
        <div class="form-row"><div class="form-group"><label for="mpName">Owner</label><input id="mpName" class="form-control" value="${esc(p.name || '')}"></div><div class="form-group"><label for="mpPhone">Phone</label><input id="mpPhone" class="form-control" value="${esc(p.phone || '')}"></div></div>
        <div class="form-group"><label for="mpEmail">Login email</label><input id="mpEmail" class="form-control" value="${esc(p.email || '')}"></div>
        <label class="pay-option"><input type="checkbox" id="mpActive" ${p.active !== false ? 'checked' : ''}> Active — can receive new orders</label>
        <p class="form-error hidden" id="mpErr"></p>
        <div class="modal-actions"><button class="btn btn-accent" type="submit">Save partner</button></div>
      </form>
      <div class="detail-box margin-top"><h4>Recent orders</h4>${jobs.length ? `<div class="table-wrapper"><table class="data-table clickable"><tbody>${jobs.map(o => `<tr data-modal-order="${esc(o.id)}"><td>${esc(o.code)}</td><td>${esc(o.customerName)}</td><td>${badge(o.status)}</td><td class="num">${money(o.total)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="hint">No orders yet.</p>'}</div>`, {
      wide: true,
      onMount: body => {
        body.querySelector('#mpForm').addEventListener('submit', async e => {
          e.preventDefault();
          try {
            await Admin.updateUser(id, { hub: body.querySelector('#mpHub').value, area: body.querySelector('#mpArea').value, name: body.querySelector('#mpName').value, phone: body.querySelector('#mpPhone').value, email: body.querySelector('#mpEmail').value, active: body.querySelector('#mpActive').checked });
            closeModal(); toast('Partner updated.');
          } catch (ex) { showErr(body.querySelector('#mpErr'), ex.message); }
        });
      },
    });
  }

  function customerModal(id) {
    const c = Admin.user(id);
    if (!c) return;
    const os = Orders.forCustomer(id);
    const spent = os.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
    openModal(`<span class="modal-kicker">Customer</span><h3 id="modalTitle">${esc(c.name)}</h3>
      <p class="modal-subtext">Customer since ${when(c.createdAt)} · ${os.length} orders · ${money(spent)} spent</p>
      <form id="mcForm" novalidate>
        <div class="form-row"><div class="form-group"><label for="mcName">Name</label><input id="mcName" class="form-control" value="${esc(c.name)}"></div><div class="form-group"><label for="mcPhone">Phone</label><input id="mcPhone" class="form-control" value="${esc(c.phone || '')}"></div></div>
        <div class="form-group"><label for="mcEmail">Email</label><input id="mcEmail" class="form-control" value="${esc(c.email)}"></div>
        <div class="form-group"><label for="mcAddress">Address</label><textarea id="mcAddress" class="form-control" rows="2">${esc(c.address || '')}</textarea></div>
        <label class="pay-option"><input type="checkbox" id="mcActive" ${c.active !== false ? 'checked' : ''}> Account active (unchecked = customer can’t sign in)</label>
        <p class="form-error hidden" id="mcErr"></p>
        <div class="modal-actions"><button class="btn btn-accent" type="submit">Save customer</button></div>
      </form>
      <div class="detail-box margin-top"><h4>Order history</h4>${os.length ? `<div class="table-wrapper"><table class="data-table clickable"><tbody>${os.map(o => `<tr data-modal-order="${esc(o.id)}"><td>${esc(o.code)}</td><td class="nowrap">${day(o.pickupDate)}</td><td>${esc(svcName(o.service))}</td><td>${badge(o.status)}</td><td class="num">${money(o.total)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="hint">No orders yet.</p>'}</div>`, {
      wide: true,
      onMount: body => {
        body.querySelector('#mcForm').addEventListener('submit', async e => {
          e.preventDefault();
          try {
            await Admin.updateUser(id, { name: body.querySelector('#mcName').value, phone: body.querySelector('#mcPhone').value, email: body.querySelector('#mcEmail').value, address: body.querySelector('#mcAddress').value, active: body.querySelector('#mcActive').checked });
            closeModal(); toast('Customer updated.');
          } catch (ex) { showErr(body.querySelector('#mcErr'), ex.message); }
        });
      },
    });
  }

  /* ---------------- Live updates ---------------- */
  let prev = null;
  function diffAndNotify() {
    const snap = { orders: new Map(RRDB.list('orders').map(o => [o.id, o])), notifs: new Set(RRDB.list('notifications').map(n => n.id)) };
    if (prev && me && dbState === 'ready') {
      if (me.role === 'customer') {
        snap.orders.forEach(o => { const p = prev.orders.get(o.id); if (o.customerId === me.id && p && p.status !== o.status && o.status !== 'Cancelled') toast(`${o.code} is now ${o.status}.`); if (o.customerId === me.id && p && !p.partnerId && o.partnerId) toast(`${o.partnerName} accepted ${o.code}.`); });
      }
      if (me.role === 'partner' && me.active !== false) {
        snap.orders.forEach(o => { if (!prev.orders.has(o.id) && o.status === 'Placed' && !o.partnerId) toast(`New order request: ${o.code}`); });
      }
      if (me.role === 'admin') {
        snap.orders.forEach(o => { if (!prev.orders.has(o.id)) toast(`New order ${o.code} from ${o.customerName}.`); });
      }
      if (me.role !== 'admin') {
        RRDB.list('notifications').forEach(n => { if (!prev.notifs.has(n.id) && (n.audience === 'all' || n.audience === me.role + 's')) toast(`🔔 ${n.title}`); });
      }
    }
    prev = snap;
  }

  function setDbStatus(state, mode) {
    dbState = state;
    const pill = $('#dbStatus');
    const txt = $('#dbStatusText');
    pill.classList.toggle('ok', state === 'ready');
    pill.classList.toggle('err', state === 'error');
    const label = mode === 'cloud'
      ? ({ loading: 'Connecting to database…', slow: 'Database is slow to respond', ready: 'Live database', error: 'Database offline' }[state])
      : 'Demo data (this browser)';
    txt.textContent = label;
    pill.title = mode === 'cloud' ? 'Orders are saved to the shared RinseRush database and sync live across customer, partner and admin.' : 'Shared database unavailable here, so data is kept in this browser only.';
    $('#resetDemoBtn').classList.toggle('hidden', mode !== 'local');
    $('#footerMode').textContent = mode === 'cloud' ? 'Live: orders sync instantly between customers, partners and admins.' : 'Demo mode: data is saved in this browser.';
    if (state === 'ready') { prev = null; diffAndNotify(); route(); }
  }
  $('#resetDemoBtn').addEventListener('click', async () => {
    if (await confirmBox('Reset demo data?', 'All orders and accounts created in this browser will be replaced with the original sample data.', 'Reset', true)) { RRDB.resetLocal(); Auth.signOut(); location.hash = 'login'; route(); toast('Demo data restored.'); }
  });

  let raf = 0;
  RRDB.subscribe(() => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; diffAndNotify(); route(); });
  });

  route();
  RRDB.init(setDbStatus);
}
