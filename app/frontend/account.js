/* ==========================================================================
   account.js — ColoristShop Account Page
   Navigation tabs (Order History / Wallet / Wishlist), History filter,
   Wallet card preview, Wishlist render, Sign out
   ========================================================================== */

'use strict';

// ─── State ────────────────────────────────────────────────────────────────────
const acState = {
  activeSection: 'history',
  historyFilter: 'all',
  wishlist: JSON.parse(localStorage.getItem('colorist_wishlist') || '[]'),
  cart: JSON.parse(localStorage.getItem('colorist_cart') || '[]'),
  isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
  userName: localStorage.getItem('userName') || 'Guest'
};

// ─── Section navigation ───────────────────────────────────────────────────────
function showSection(sectionId) {
  const historyPanel  = document.querySelector('.history-panel');
  const walletPanel   = document.getElementById('walletPanel');
  const wishlistPanel = document.getElementById('wishlistPanel');

  // Hide all panels
  if (historyPanel)  historyPanel.style.display  = 'none';
  if (walletPanel)   walletPanel.style.display    = 'none';
  if (wishlistPanel) wishlistPanel.style.display  = 'none';

  // Show target
  if (sectionId === 'history' && historyPanel)  historyPanel.style.display  = 'block';
  if (sectionId === 'wallet'  && walletPanel)   walletPanel.style.display   = 'block';
  if (sectionId === 'wishlist' && wishlistPanel) {
    wishlistPanel.style.display = 'block';
    renderWishlist();
  }

  acState.activeSection = sectionId;

  // Update nav link active states
  document.querySelectorAll('.menu-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === `#${sectionId}`);
  });
}

function initSectionNav() {
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        showSection(href.slice(1));
      }
    });
  });
}

// ─── Order history filter ─────────────────────────────────────────────────────
function initHistoryFilter() {
  const select = document.getElementById('typeFilter');
  if (!select) return;

  select.addEventListener('change', () => {
    const val = select.value;
    document.querySelectorAll('.history-item').forEach(item => {
      const card = item.querySelector('.history-card');
      const cat  = card?.dataset.category || '';
      if (val === 'all') {
        item.style.display = '';
      } else {
        // map filter values to data-category values
        const match = {
          tops:        ['tops'],
          shoes:       ['shoes'],
          accessories: ['accessories']
        }[val] || [];
        item.style.display = match.includes(cat) ? '' : 'none';
      }
    });
  });
}

// ─── Wallet card preview ──────────────────────────────────────────────────────
function initWalletPreview() {
  const holderInput = document.getElementById('cardHolderName');
  const expiryInput = document.getElementById('expiryDate');
  const cvvInput    = document.getElementById('cvvNumber');
  const editBtn     = document.getElementById('btnEditCard');
  const cardNumber  = document.getElementById('cardNumber');
  const saveBtn     = document.getElementById('btnSaveWallet');

  const previewName   = document.getElementById('previewHolderName');
  const previewExpiry = document.getElementById('previewExpiry');

  if (!holderInput) return;

  holderInput.addEventListener('input', () => {
    if (previewName) previewName.textContent = holderInput.value || 'Cardholder';
  });

  expiryInput?.addEventListener('input', () => {
    if (previewExpiry) previewExpiry.textContent = expiryInput.value || 'MM/YY';
  });

  editBtn?.addEventListener('click', () => {
    const isReadonly = cardNumber.hasAttribute('readonly');
    if (isReadonly) {
      cardNumber.removeAttribute('readonly');
      cardNumber.value = '';
      cardNumber.placeholder = 'Enter 16-digit card number';
      cardNumber.focus();
      editBtn.innerHTML = '<i class="fa-solid fa-xmark"></i> cancel';
    } else {
      cardNumber.setAttribute('readonly', true);
      cardNumber.value = '•••• •••• •••• ' + (cardNumber.value.slice(-4) || '0000');
      editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> edit';
    }
  });

  saveBtn?.addEventListener('click', () => {
    const walletData = {
      holderName: holderInput.value,
      expiry: expiryInput?.value,
    };
    localStorage.setItem('colorist_wallet', JSON.stringify(walletData));
    acToast('บันทึกข้อมูลกระเป๋าเงินเรียบร้อย ✅', 'success');
  });
}

// ─── Wishlist render ──────────────────────────────────────────────────────────
function renderWishlist() {
  const container = document.getElementById('wishlistItemsContainer');
  if (!container) return;

  acState.wishlist = JSON.parse(localStorage.getItem('colorist_wishlist') || '[]');

  if (acState.wishlist.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:3rem;color:#999;">
        <i class="fa-regular fa-heart" style="font-size:3rem;margin-bottom:1rem;display:block;"></i>
        <p>ยังไม่มีสินค้าใน Wishlist</p>
        <a href="view-all.html" style="color:var(--color-brand-primary,#c97d4e);font-weight:600;">
          ไปเลือกสินค้า →
        </a>
      </div>`;
    return;
  }

  container.innerHTML = `
    <ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:1rem;">
      ${acState.wishlist.map(item => `
        <li style="background:#fff;border-radius:12px;padding:1rem;box-shadow:0 2px 8px rgba(0,0,0,.08);">
          <p style="font-weight:600;margin:0 0 .5rem;font-size:.9rem;">${item.name}</p>
          <button onclick="acRemoveWishlist('${item.id}')"
            style="background:none;border:1px solid #e74c3c;color:#e74c3c;padding:.3rem .8rem;
            border-radius:8px;cursor:pointer;font-size:.8rem;">
            <i class="fa-solid fa-trash"></i> ลบออก
          </button>
        </li>
      `).join('')}
    </ul>`;
}

function acRemoveWishlist(id) {
  acState.wishlist = acState.wishlist.filter(w => w.id !== id);
  localStorage.setItem('colorist_wishlist', JSON.stringify(acState.wishlist));
  renderWishlist();
  acToast('นำออกจาก Wishlist แล้ว', 'info');
}

// ─── User profile fill ────────────────────────────────────────────────────────
function fillProfileUI() {
  const nameEl = document.querySelector('.user-name');
  if (nameEl && acState.userName && acState.userName !== 'Guest') {
    // Keep existing design; only overwrite if we have real data
    const stored = JSON.parse(localStorage.getItem('colorist_user') || 'null');
    if (stored?.name) nameEl.textContent = stored.name;
  }
}

// ─── Sign out ─────────────────────────────────────────────────────────────────
function initSignOut() {
  const btn = document.getElementById('signOutBtn');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('colorist_user');
    window.location.href = 'homepage.html';
  });
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function acToast(msg, type = 'info') {
  const old = document.getElementById('ac-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.id = 'ac-toast';
  t.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;
    background:${type === 'success' ? '#2d6a4f' : type === 'error' ? '#9b2335' : '#333'};
    color:#fff;padding:.85rem 1.4rem;border-radius:10px;font-size:.9rem;
    box-shadow:0 4px 20px rgba(0,0,0,.3)`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  fillProfileUI();
  initSectionNav();
  initHistoryFilter();
  initWalletPreview();
  initSignOut();

  // Start with history visible
  showSection('history');
});
