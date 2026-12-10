/* Progress lives in this browser only (localStorage). Nothing is sent anywhere. */
window.Store = {
  key: "wat-v1",
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || { st: {} }; } catch (e) { return { st: {} }; } },
  set(d) { try { localStorage.setItem(this.key, JSON.stringify(d)); } catch (e) {} },
  save(id, rec) { const d = this.get(); d.st[id] = rec; this.set(d); },
  done(id) { const r = this.get().st[id]; return !!(r && r.done); }
};
window.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
