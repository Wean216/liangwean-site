/* =========================================================
   梁未安 · 体验版登录层  auth.js
   - 纯前端模拟登录：QQ号 / QQ邮箱 / 手机号 三选一，不校验真伪
   - 登录态、昵称、头像存在浏览器 localStorage（各人各设备独立）
   - 只控制"能否看更多/播放/留言"，不涉及任何真实平台接口
   ========================================================= */

const AUTH_KEY = 'lwa_auth_user_v1';   // 当前登录用户
const PROFILE_KEY = 'lwa_profile_v1';  // 昵称头像（按登录账号存）

function authUser() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch (e) { return null; }
}
function isLogin() { return !!authUser(); }
function profile() {
  const u = authUser();
  const all = (() => { try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}'); } catch (e) { return {}; } })();
  return (u && all[u.id]) || { name: '', avatar: '' };
}
function saveProfile(p) {
  const u = authUser(); if (!u) return;
  const all = (() => { try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}'); } catch (e) { return {}; } })();
  all[u.id] = Object.assign(all[u.id] || {}, p);
  localStorage.setItem(PROFILE_KEY, JSON.stringify(all));
}
function logout() { localStorage.removeItem(AUTH_KEY); toast && toast('已退出登录'); render && render(); }

/* ---------- 登录弹层 UI ---------- */
function openLogin(reason) {
  closeLogin();
  const mask = document.createElement('div');
  mask.className = 'authMask'; mask.id = 'authMask';
  mask.innerHTML = `
    <div class="authBox">
      <div class="authIc">♡</div>
      <b class="authT">登录后查看完整内容</b>
      <span class="authSub">${reason ? esc(reason) : '登录后可阅读全文、播放原声、留言互动'}</span>
      <div class="authTabs">
        <b data-m="qq" class="on">QQ号</b><b data-m="mail">QQ邮箱</b><b data-m="phone">手机号</b>
      </div>
      <input id="authInput" class="authInput" placeholder="请输入 QQ 号">
      <div class="authNames">
        <input id="authName" class="authInput" placeholder="昵称（选填，之后也能改）">
      </div>
      <button class="authOk" id="authOk">登 录</button>
      <button class="authNo" id="authNo">先逛逛</button>
      <em class="authTip">体验版登录 · 不验证真伪 · 资料只存你本机</em>
    </div>`;
  document.body.appendChild(mask);
  requestAnimationFrame(() => mask.classList.add('on'));

  let mode = 'qq';
  const input = mask.querySelector('#authInput');
  mask.querySelectorAll('.authTabs b').forEach(b => b.onclick = () => {
    mask.querySelectorAll('.authTabs b').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); mode = b.dataset.m;
    input.placeholder = { qq: '请输入 QQ 号', mail: '请输入 QQ 邮箱', phone: '请输入手机号' }[mode];
    input.value = '';
  });
  const doLogin = () => {
    let v = input.value.trim();
    if (!v) { toast && toast('填一下再登录哦'); return; }
    if (mode === 'qq' && !/^\d{5,12}$/.test(v)) { toast && toast('QQ号一般是5-12位数字'); return; }
    if (mode === 'mail' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { toast && toast('邮箱格式不太对'); return; }
    if (mode === 'phone' && !/^1\d{10}$/.test(v)) { toast && toast('手机号应是11位数字'); return; }
    const id = mode + ':' + v;
    const name = mask.querySelector('#authName').value.trim() || (mode === 'mail' ? v.split('@')[0] : v);
    localStorage.setItem(AUTH_KEY, JSON.stringify({ id, mode, account: v, time: Date.now() }));
    saveProfile({ name });
    closeLogin();
    toast && toast('欢迎 ' + name);
    render && render();
  };
  mask.querySelector('#authOk').onclick = doLogin;
  input.onkeydown = e => { if (e.key === 'Enter') doLogin(); };
  mask.querySelector('#authNo').onclick = closeLogin;
  mask.onclick = e => { if (e.target === mask) closeLogin(); };
}
function closeLogin() { const m = document.getElementById('authMask'); if (m) m.remove(); }

/* 需要登录才执行；已登录直接跑，未登录弹窗 */
function needLogin(fn, reason) {
  if (isLogin()) { fn && fn(); return true; }
  openLogin(reason);
  return false;
}

/* ---------- 右上角"我的"头像菜单 ---------- */
function authBarHTML() {
  if (!isLogin()) {
    return `<button class="authMini" id="authMiniBtn">♡ 登录</button>`;
  }
  const p = profile();
  const av = p.avatar
    ? `<img src="${esc(p.avatar)}" alt="">`
    : `<span class="authAvatarDef">♡</span>`;
  return `<div class="authMe" id="authMe">
    <div class="authAvatar">${av}</div>
    <span class="authNameTxt">${esc(p.name || '我')}</span>
  </div>`;
}
function bindAuthBar() {
  const btn = document.getElementById('authMiniBtn');
  if (btn) btn.onclick = () => openLogin();
  const me = document.getElementById('authMe');
  if (me) me.onclick = () => openProfileSheet();
}
function openProfileSheet() {
  closeProfileSheet();
  const p = profile();
  const mask = document.createElement('div');
  mask.className = 'authMask'; mask.id = 'profMask';
  mask.innerHTML = `
    <div class="authBox">
      <b class="authT">我的资料</b>
      <span class="authSub">只存在你自己的手机浏览器里，别人看不到</span>
      <div class="profAvatarWrap">
        <div class="authAvatar big" id="profAvatar">${p.avatar ? `<img src="${esc(p.avatar)}">` : '<span class="authAvatarDef">♡</span>'}</div>
        <button class="profUpBtn" id="profUpBtn">换头像</button>
        <input type="file" id="profFile" accept="image/*" hidden>
      </div>
      <div class="authNames"><input id="profName" class="authInput" placeholder="昵称" value="${esc(p.name || '')}"></div>
      <button class="authOk" id="profSave">保存</button>
      <button class="authNo" id="profLogout">退出登录</button>
      <button class="authNo" id="profClose">关闭</button>
    </div>`;
  document.body.appendChild(mask);
  requestAnimationFrame(() => mask.classList.add('on'));
  let avBuf = p.avatar || '';
  mask.querySelector('#profFile').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      // 压缩到小尺寸，避免 localStorage 超限
      const img = new Image();
      img.onload = () => {
        const sz = 160, c = document.createElement('canvas'); c.width = sz; c.height = sz;
        const g = c.getContext('2d');
        const m = Math.min(img.width, img.height);
        g.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, sz, sz);
        avBuf = c.toDataURL('image/jpeg', 0.7);
        mask.querySelector('#profAvatar').innerHTML = `<img src="${avBuf}">`;
      };
      img.src = r.result;
    };
    r.readAsDataURL(f);
  };
  mask.querySelector('#profUpBtn').onclick = () => mask.querySelector('#profFile').click();
  mask.querySelector('#profSave').onclick = () => {
    const n = mask.querySelector('#profName').value.trim();
    try { saveProfile({ name: n, avatar: avBuf }); }
    catch (e) { toast && toast('头像太大，换张小图试试'); return; }
    closeProfileSheet(); toast && toast('资料已保存'); render && render();
  };
  mask.querySelector('#profLogout').onclick = () => { closeProfileSheet(); logout(); };
  mask.querySelector('#profClose').onclick = closeProfileSheet;
  mask.onclick = e => { if (e.target === mask) closeProfileSheet(); };
}
function closeProfileSheet() { const m = document.getElementById('profMask'); if (m) m.remove(); }
