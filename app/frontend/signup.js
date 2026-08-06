/* ==========================================================================
   signup.js — ColoristShop Signup Page
   Form validation, API registration, localStorage fallback
   ========================================================================== */

'use strict';

const SIGNUP_API = 'http://localhost:5000/api';

// ─── Toast helper ─────────────────────────────────────────────────────────────
function signupToast(msg, type = 'info') {
  const old = document.getElementById('su-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.id = 'su-toast';
  t.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;
    background:${type === 'success' ? '#2d6a4f' : type === 'error' ? '#9b2335' : '#444'};
    color:#fff;padding:.85rem 1.4rem;border-radius:10px;font-size:.9rem;
    box-shadow:0 4px 20px rgba(0,0,0,.3);max-width:320px;`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ─── Field validation ─────────────────────────────────────────────────────────
function validateSignupForm(data) {
  const errors = [];

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('กรุณากรอกอีเมลให้ถูกต้อง');
  }
  if (!data.password || data.password.length < 6) {
    errors.push('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
  }
  if (data.phone && !/^0[0-9]{8,9}$/.test(data.phone.replace(/-/g, ''))) {
    errors.push('เบอร์โทรศัพท์ไม่ถูกต้อง (ตัวอย่าง: 081xxxxxxx)');
  }
  if (data.postcode && !/^\d{5}$/.test(data.postcode)) {
    errors.push('รหัสไปรษณีย์ต้องเป็นตัวเลข 5 หลัก');
  }

  return errors;
}

// ─── Submit handler ───────────────────────────────────────────────────────────
async function handleSignup(e) {
  e.preventDefault();

  const form     = e.target;
  const email    = form.querySelector('#email')?.value.trim() || '';
  const password = form.querySelector('#password-signup')?.value || '';
  const phone    = form.querySelector('#phone-number')?.value.trim() || '';
  const postcode = form.querySelector('#postcode')?.value.trim() || '';
  const birth    = form.querySelector('#birth')?.value || '';
  const gender   = form.querySelector('input[name="gender"]:checked')?.value || 'female';

  const formData = { email, password, phone, postcode, birth, gender };
  const errors   = validateSignupForm(formData);

  if (errors.length > 0) {
    signupToast(errors[0], 'error');
    return;
  }

  // Disable button while submitting
  const submitBtn = form.querySelector('.signup__button');
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'กำลังสมัคร...'; }

  try {
    const res = await fetch(`${SIGNUP_API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: email.split('@')[0],
        email,
        password,
        phone,
        postcode,
        birth,
        gender,
        season: 'unknown'
      })
    });

    const data = await res.json();

    if (res.ok && data.success) {
      // Save to localStorage
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userName', data.user?.name || email.split('@')[0]);
      localStorage.setItem('colorist_user', JSON.stringify(data.user || { email, name: email.split('@')[0] }));

      signupToast('สมัครสมาชิกสำเร็จ! กำลังพาไปหน้าหลัก...', 'success');
      setTimeout(() => { window.location.href = 'homepage.html'; }, 1500);
    } else {
      signupToast(data.message || 'สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่', 'error');
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Continue'; }
    }
  } catch (_) {
    // API offline — save locally
    const localUser = {
      id: 'local-' + Date.now(),
      name: email.split('@')[0],
      email, phone, postcode, birth, gender,
      season: 'unknown',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', localUser.name);
    localStorage.setItem('colorist_user', JSON.stringify(localUser));

    signupToast('สมัครสมาชิกสำเร็จ (Offline Mode)! กำลังพาไปหน้าหลัก...', 'success');
    setTimeout(() => { window.location.href = 'homepage.html'; }, 1500);
  }
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.signup--form');
  form?.addEventListener('submit', handleSignup);

  // Real-time feedback for password field
  document.getElementById('password-signup')?.addEventListener('input', function () {
    const len = this.value.length;
    this.style.borderColor = len === 0 ? '' : len >= 6 ? '#2d6a4f' : '#9b2335';
  });

  // Auto-format phone number
  document.getElementById('phone-number')?.addEventListener('input', function () {
    this.value = this.value.replace(/[^0-9-]/g, '').slice(0, 12);
  });

  // Auto-format postcode
  document.getElementById('postcode')?.addEventListener('input', function () {
    this.value = this.value.replace(/[^0-9]/g, '').slice(0, 5);
  });
});
