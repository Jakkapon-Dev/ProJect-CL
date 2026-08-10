/* ==========================================================================
   TEST-signin.js — ColoristShop Signin Page
   Password show/hide toggle, form validation, API login, localStorage fallback
   ========================================================================== */

'use strict';

const SIGNIN_API = 'http://localhost:5000/api';

// ─── Toast helper ─────────────────────────────────────────────────────────────
function signinToast(msg, type = 'info') {
  const old = document.getElementById('si-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.id = 'si-toast';
  t.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;
    background:${type === 'success' ? '#2d6a4f' : type === 'error' ? '#9b2335' : '#444'};
    color:#fff;padding:.85rem 1.4rem;border-radius:10px;font-size:.9rem;
    box-shadow:0 4px 20px rgba(0,0,0,.3);max-width:320px;`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ─── Password toggle (eye icon) ───────────────────────────────────────────────
function initPasswordToggle() {
  const toggleBtn  = document.getElementById('togglePassword');
  const passwordEl = document.getElementById('password');
  const eyeIcon    = document.getElementById('eyeIcon');

  if (!toggleBtn || !passwordEl) return;

  // SVG paths for open/closed eye
  const eyeOpenPath = `
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>`;
  const eyeClosedPath = `
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8
      a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4
      c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07
      a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>`;

  let visible = false;

  toggleBtn.addEventListener('click', () => {
    visible = !visible;
    passwordEl.type = visible ? 'text' : 'password';
    if (eyeIcon) eyeIcon.innerHTML = visible ? eyeClosedPath : eyeOpenPath;
  });
}

// ─── Dev seed login (plain text fallback for local dev) ──────────────────────
const DEV_SEEDS = [
  { username: 'admin',          email: 'admin@coloristshop.com', password: '123456', role: 'admin',    name: 'Admin' },
  { username: 'user-01',        email: 'autumn@example.com',     password: '123456', role: 'customer', name: 'Autumn User' }
];

function tryDevSeedLogin(identifier, password) {
  return DEV_SEEDS.find(u =>
    (u.username === identifier || u.email === identifier) && u.password === password
  ) || null;
}

// ─── Submit handler ───────────────────────────────────────────────────────────
async function handleSignin(e) {
  e.preventDefault();

  const identifier = document.getElementById('username')?.value.trim() || '';
  const password   = document.getElementById('password')?.value || '';
  const rememberMe = document.getElementById('remember-me')?.checked ?? true;

  if (!identifier) { signinToast('กรุณากรอก Username หรือ Email', 'error'); return; }
  if (!password)   { signinToast('กรุณากรอกรหัสผ่าน', 'error'); return; }

  const submitBtn = document.querySelector('.signin-btn');
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'กำลังเข้าสู่ระบบ...'; }

  try {
    const res = await fetch(`${SIGNIN_API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: identifier, password })
    });
    const data = await res.json();

    if (res.ok && data.success) {
      saveLoginState(data.user || { name: identifier, email: identifier }, rememberMe);
      signinToast(`ยินดีต้อนรับกลับมา ${data.user?.name || identifier}!`, 'success');
      setTimeout(() => { window.location.href = 'homepage.html'; }, 1200);
      return;
    }

    // API returned error — try dev seed before giving up
    const seed = tryDevSeedLogin(identifier, password);
    if (seed) {
      saveLoginState(seed, rememberMe);
      signinToast(`ยินดีต้อนรับกลับมา ${seed.name}!`, 'success');
      setTimeout(() => { window.location.href = 'homepage.html'; }, 1200);
      return;
    }

    signinToast(data.message || 'Username/Email หรือรหัสผ่านไม่ถูกต้อง', 'error');
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Sign in'; }

  } catch (_) {
    // API offline — try dev seeds only
    const seed = tryDevSeedLogin(identifier, password);
    if (seed) {
      saveLoginState(seed, rememberMe);
      signinToast(`ยินดีต้อนรับ (Offline Mode) ${seed.name}!`, 'success');
      setTimeout(() => { window.location.href = 'homepage.html'; }, 1200);
    } else {
      signinToast('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ และไม่พบบัญชีในโหมด Offline', 'error');
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Sign in'; }
    }
  }
}

// ─── Save login to localStorage ───────────────────────────────────────────────
function saveLoginState(user, remember) {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userName', user.name || user.username || user.email || 'User');
  localStorage.setItem('userRole', user.role || 'customer');
  if (user.avatar) localStorage.setItem('userAvatar', user.avatar);
  if (remember) localStorage.setItem('colorist_user', JSON.stringify(user));
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();

  const form = document.querySelector('form');
  form?.addEventListener('submit', handleSignin);

  // If already logged in, redirect
  if (localStorage.getItem('isLoggedIn') === 'true') {
    const name = localStorage.getItem('userName') || '';
    signinToast(`คุณเข้าสู่ระบบแล้วในชื่อ "${name}"`, 'info');
    setTimeout(() => { window.location.href = 'homepage.html'; }, 1500);
  }
});
