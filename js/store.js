/* =========================================================
   梁未安 · 数据层  store.js
   - 配置了 SUPABASE_URL / SUPABASE_KEY  -> 全站数据云端共享
   - 没配置                              -> 自动降级为浏览器本地存储
   ========================================================= */

const CFG = {
  URL: '',
  KEY: '',
  TABLE: 'lwa_state',
  AUTHOR_PW: 'liangwean.216'
};

const LS_KEY = 'lwa_local_state_v1';
const hasCloud = () => !!(CFG.URL && CFG.KEY);

const DEFAULT_SETTINGS = {
  siteTitle: '梁未安 · 网页版',
  heroName: '梁未安 ✡',
  heroSign: '你✿我 · 今天也要亮亮的',
  pillText: '网页内体验',
  tab1: 'emo版', tab2: '治愈版', tab3: '梁未安',
  noteTitle: '作者随手写',
  gridTitle: '梁未安',
  listTitle: '作品',
  musicTitle: '作品原声',
  musicPlayerName: '梁未安的作品原声',
  favTitle: '我的',
  postTitle: '作者更新',
  msgTitle: '留言墙',
  dkHome: '主页', dkGrid: '页面', dkMusic: '原声', dkPost: '作者', dkMsg: '留言',
  lbPV: '总浏览', lbUV: '今日到访', lbLike: '赞藏', lbMsg: '留言',
  unlockTip: '这是作者更新页<br>请输入作者密码解锁',
  lockMusic: '只有作者可以发布 / 上传歌曲',
  lockMusicSub: '游客可浏览、点赞、收藏、留言',
  posterSign: '你✿我 · 今天也要亮亮的'
};

const SEED = {
  settings: Object.assign({}, DEFAULT_SETTINGS),
  posts: [
    { id: 'p1', type: 'text', title: '就这样吧', en: 'Just let it be', body: '故事写到这刚刚好，\n再往下就是打扰。\n\n灯留一盏就好，\n不必照亮整夜。', enBody: 'The story ends right here,\nOne more line would be a bother.\n\nOne lamp is enough,\nNo need to light the whole night.', cover: '', time: '2026-12-28 21:00', music: '' },
    { id: 'p2', type: 'image', title: '今天也要亮亮的', en: 'Shine today too', body: '你✿我 · 今天也要亮亮的。\n把喜欢的事做久一点，把不值得的事放轻一点。', enBody: 'You & me · shine a little today.', cover: '', time: '2026-12-29 09:12', music: '' },
    { id: 'p3', type: 'voice', title: '旁人再优秀都和我无关', en: 'Nothing else matters', body: '你永远是我眼里最闪的那束光。\n你不用和任何人比，在我这里你永远是独一无二。', enBody: "You don't have to compare. To me you're one of a kind.", cover: '', time: '2026-12-29 23:30', music: '' }
  ],
  music: [{ id: 'm1', name: '梁未安的作品原声', url: '', cover: '', time: '2026-12-28 20:00' }],
  msgs: [{ id: 'g1', name: '梁未安', text: '写一句就好，这里留给你。', time: '2026-12-28 20:10' }],
  notes: ['旁人再优秀都和我无关，你永远是我眼里最闪的那束光。', '你不用和任何人比，在我这里你永远是独一无二。'],
  stats: { pv: 0, uv: 0 }
};

const Local = {
  read() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_KEY));
      if (s && s.posts) { s.settings = Object.assign({}, DEFAULT_SETTINGS, s.settings || {}); return s; }
    } catch (e) {}
    const s = JSON.parse(JSON.stringify(SEED));
    localStorage.setItem(LS_KEY, JSON.stringify(s));
    return s;
  },
  write(s) { localStorage.setItem(LS_KEY, JSON.stringify(s)); },
  async get() { return this.read(); },
  async save(patch) { const s = this.read(); Object.assign(s, patch); this.write(s); return s; }
};

const headers = () => ({ 'Content-Type': 'application/json', 'apikey': CFG.KEY, 'Authorization': 'Bearer ' + CFG.KEY });
const Cloud = {
  async get() {
    const r = await fetch(`${CFG.URL}/rest/v1/${CFG.TABLE}?id=eq.1&select=state`, { headers: headers() });
    if (!r.ok) throw new Error('云端读取失败 ' + r.status);
    const rows = await r.json();
    if (rows.length && rows[0].state && rows[0].state.posts) { rows[0].state.settings = Object.assign({}, DEFAULT_SETTINGS, rows[0].state.settings || {}); return rows[0].state; }
    const init = Local.read(); await this.save(init); return init;
  },
  async save(patch) {
    const cur = await this.get(); const next = Object.assign({}, cur, patch);
    const r = await fetch(`${CFG.URL}/rest/v1/${CFG.TABLE}?id=eq.1`, { method: 'PATCH', headers: Object.assign(headers(), { 'Prefer': 'return=minimal' }), body: JSON.stringify({ state: next, updated_at: new Date().toISOString() }) });
    if (!r.ok) throw new Error('云端写入失败 ' + r.status); return next;
  }
};

const DB = {
  mode: hasCloud() ? 'cloud' : 'local', cache: null,
  async get() {
    if (this.cache) return this.cache;
    try { this.cache = hasCloud() ? await Cloud.get() : await Local.get(); }
    catch (e) { this.mode = 'local'; this.cache = Local.read(); }
    return this.cache;
  },
  async save(patch) {
    this.cache = Object.assign({}, await this.get(), patch);
    try { if (hasCloud()) { await Cloud.save(patch); return this.cache; } } catch (e) {}
    Local.write(this.cache); return this.cache;
  },
  uid() { return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); },
  now() { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; },
  esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '<', '>': '>', '"': '&quot;' }[c])); }
};
