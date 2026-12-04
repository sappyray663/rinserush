/* RinseRush database layer.
 * Uses the artifact's shared cloud database when the page runs on claude.ai,
 * so an order placed by a customer shows up live for partners and admins.
 * Anywhere else (GitHub Pages, a local file) it falls back to localStorage with dummy data. */
window.RRDB = (() => {
  const COLS = ['users', 'orders', 'notifications'];
  const LS_KEY = 'rinserush-db-v2';
  let cache = { users: new Map(), orders: new Map(), notifications: new Map() };
  const subs = new Set();
  let db = null;
  let mode = 'local';
  const fresh = new Set();

  const emit = () => subs.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
  const clone = v => JSON.parse(JSON.stringify(v));

  function loadLocal() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { data = null; }
    if (!data) { data = clone(window.RR_SEED || { users: [], orders: [], notifications: [] }); saveRaw(data); }
    COLS.forEach(c => { cache[c] = new Map((data[c] || []).map(d => [d.id, d])); });
  }
  function saveRaw(data) { try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable */ } }
  function saveLocal() { const data = {}; COLS.forEach(c => { data[c] = [...cache[c].values()]; }); saveRaw(data); }

  async function init(onStatus) {
    const status = s => { try { onStatus && onStatus(s, mode); } catch (e) { console.error(e); } };
    let handle = null;
    try {
      if (window.claude && typeof window.claude.use === 'function') {
        handle = await Promise.race([window.claude.use('db'), new Promise(r => setTimeout(() => r(null), 8000))]);
      }
    } catch (e) { handle = null; }

    if (!handle) {
      mode = 'local';
      loadLocal();
      window.addEventListener('storage', e => { if (e.key === LS_KEY) { loadLocal(); emit(); } });
      status('ready');
      emit();
      return;
    }

    db = handle;
    mode = 'cloud';
    status('loading');
    const timer = setTimeout(() => status('slow'), 10000);
    COLS.forEach(c => {
      db.collection(c).onSnapshot(snap => {
        const m = new Map();
        snap.docs.forEach(d => { if (d.exists) m.set(d.id, { ...d.data(), id: d.id }); });
        cache[c] = m;
        if (!snap.metadata.fromCache) {
          fresh.add(c);
          if (fresh.size === COLS.length) { clearTimeout(timer); status('ready'); }
        }
        emit();
      }, err => {
        clearTimeout(timer);
        console.error('Database listener stopped:', err);
        status('error');
      });
    });
  }

  async function withRetry(fn) {
    try { return await fn(); } catch (e) {
      if (e && e.code === 'unavailable') { await new Promise(r => setTimeout(r, 600 + Math.random() * 600)); return fn(); }
      if (e && e.code === 'invalid_argument') throw new Error('You do not have permission to change this data.');
      if (e && e.code === 'quota_exceeded') throw new Error('The database is full. Ask the admin to clear old records.');
      throw new Error((e && e.message) || 'Database error');
    }
  }

  async function put(col, obj) {
    const doc = clone(obj);
    const prev = cache[col].get(doc.id);
    cache[col].set(doc.id, doc);
    emit();
    if (mode === 'cloud') {
      try { await withRetry(() => db.collection(col).doc(doc.id).set(doc)); }
      catch (e) { if (prev) cache[col].set(doc.id, prev); else cache[col].delete(doc.id); emit(); throw e; }
    } else saveLocal();
    return doc;
  }

  async function patch(col, id, part) {
    const cur = cache[col].get(id);
    if (!cur) throw new Error('Record not found');
    return put(col, { ...cur, ...part, id });
  }

  async function remove(col, id) {
    const prev = cache[col].get(id);
    cache[col].delete(id);
    emit();
    if (mode === 'cloud') {
      try { await withRetry(() => db.collection(col).doc(id).delete()); }
      catch (e) { if (prev) cache[col].set(id, prev); emit(); throw e; }
    } else saveLocal();
  }

  function resetLocal() { if (mode !== 'local') return; try { localStorage.removeItem(LS_KEY); } catch (e) { /* ignore */ } loadLocal(); emit(); }

  return {
    init,
    get mode() { return mode; },
    list: col => [...cache[col].values()],
    get: (col, id) => cache[col].get(id) || null,
    put, patch, remove, resetLocal,
    subscribe: fn => { subs.add(fn); return () => subs.delete(fn); },
  };
})();
