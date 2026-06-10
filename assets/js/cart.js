// ═══════════════════════════════════════════════════════
//  BOVIDAE INVESTMENTS  —  Cart System
//  Persists across pages using localStorage
// ═══════════════════════════════════════════════════════

const Cart = {
  KEY: 'bovidae_cart',

  getItems() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateUI();
  },

  toggle(item) {
    const items = this.getItems();
    const idx = items.findIndex(i => i.id === item.id);
    if (idx > -1) { items.splice(idx, 1); }
    else { items.push(item); }
    this.save(items);
    return idx === -1; // returns true if added
  },

  remove(id) {
    this.save(this.getItems().filter(i => i.id !== id));
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.updateUI();
  },

  isSelected(id) {
    return this.getItems().some(i => i.id === id);
  },

  count() {
    return this.getItems().length;
  },

  updateUI() {
    const count = this.count();
    // Update nav badge
    const badge = document.getElementById('cartBadge');
    const countEl = document.getElementById('cartCount');
    if (badge) { badge.style.display = count > 0 ? 'flex' : 'none'; }
    if (countEl) countEl.textContent = count;
    // Update floating button
    const floatBtn = document.getElementById('floatCart');
    if (floatBtn) {
      floatBtn.classList.toggle('visible', count > 0);
      const fc = floatBtn.querySelector('.float-cart-count');
      if (fc) fc.textContent = count;
    }
    // Update all select buttons on page
    document.querySelectorAll('[data-product-id]').forEach(card => {
      const id = card.dataset.productId;
      const sel = this.isSelected(id);
      card.classList.toggle('selected', sel);
      const btn = card.querySelector('.select-btn');
      if (btn) {
        btn.classList.toggle('active', sel);
        btn.innerHTML = sel ? '✓ SELECTED' : 'SELECT';
      }
      const overlay = card.querySelector('.selected-overlay');
      if (overlay) overlay.style.display = sel ? 'flex' : 'none';
      const selBadge = card.querySelector('.selected-badge');
      const prodBadge = card.querySelector('.product-badge');
      if (selBadge) selBadge.style.display = sel ? 'flex' : 'none';
      if (prodBadge) prodBadge.style.display = sel ? 'none' : 'block';
    });
  }
};

// ─── CART DRAWER ────────────────────────────────────────
function openCart() {
  const overlay = document.getElementById('cartOverlay');
  if (!overlay) return;
  renderCartDrawer();
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartDrawer() {
  const items = Cart.getItems();
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;

  if (items.length === 0) { closeCart(); return; }

  const deptEmoji = d => d === 'butchery' ? '🥩' : d === 'grocery' ? '🛒' : '🐄';

  const itemsHTML = items.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-emoji">${deptEmoji(item.department)}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price}</div>
      </div>
      <button class="cart-item-remove" onclick="Cart.remove('${item.id}'); renderCartDrawer()">✕</button>
    </div>`).join('');

  drawer.innerHTML = `
    <div class="cart-handle"></div>
    <div class="cart-header">
      <div>
        <div class="cart-title">ORDER SUMMARY</div>
        <div class="cart-subtitle">${items.length} item${items.length === 1 ? '' : 's'} selected</div>
      </div>
      <button class="cart-close" onclick="closeCart()">✕</button>
    </div>
    <div class="cart-items">${itemsHTML}</div>
    <div class="cart-total">
      <div class="cart-total-label">Total Items</div>
      <div class="cart-total-num">${items.length}</div>
    </div>
    <div class="cart-actions">
      <button class="btn-primary" style="width:100%;text-align:center" onclick="showOrderForm()">Continue to Enquiry →</button>
      <button class="btn-outline" style="width:100%;text-align:center" onclick="closeCart()">Cancel</button>
    </div>`;
}

function showOrderForm() {
  const items = Cart.getItems();
  const drawer = document.getElementById('cartDrawer');
  if (!drawer || !items.length) return;

  const orderList = items.map(i => `<li>${i.name} &nbsp;·&nbsp; ${i.price}</li>`).join('');

  drawer.innerHTML = `
    <div class="cart-handle"></div>
    <div class="cart-header">
      <div>
        <div class="cart-title">YOUR DETAILS</div>
        <div class="cart-subtitle">Complete your enquiry</div>
      </div>
      <button class="cart-close" onclick="closeCart()">✕</button>
    </div>
    <div class="order-form">
      <div class="order-summary-box">
        <h4>Customer Order:</h4>
        <ul>${orderList}</ul>
      </div>
      <div class="order-form-title">Contact Information</div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Full Name *</label>
          <input class="form-input" id="oName" type="text" placeholder="Your full name"/>
        </div>
        <div class="form-group">
          <label class="form-label">Phone / WhatsApp *</label>
          <input class="form-input" id="oPhone" type="tel" placeholder="+263 XXX XXX XXX"/>
        </div>
      </div>
      <div class="form-row-single form-group" style="margin-bottom:14px">
        <label class="form-label">Email (optional)</label>
        <input class="form-input" id="oEmail" type="email" placeholder="your@email.com"/>
      </div>
      <div class="form-row-single form-group" style="margin-bottom:20px">
        <label class="form-label">Additional Notes</label>
        <textarea class="form-textarea" id="oNote" placeholder="Delivery requirements, quantities, etc."></textarea>
      </div>
      <button class="btn-primary" style="width:100%;text-align:center;margin-bottom:10px" onclick="submitOrder()">Submit Order →</button>
      <button class="btn-outline" style="width:100%;text-align:center" onclick="renderCartDrawer()">← Back to Summary</button>
      <div style="height:16px"></div>
    </div>`;
}

function submitOrder() {
  const name = document.getElementById('oName')?.value.trim();
  const phone = document.getElementById('oPhone')?.value.trim();
  if (!name || !phone) {
    alert('Please enter your name and phone number.');
    return;
  }
  Cart.clear();
  closeCart();
  showToast('✅  Order submitted! We will contact you shortly.', 'green');
}

// ─── TOAST ──────────────────────────────────────────────
function showToast(msg, type = 'gold') {
  const t = document.createElement('div');
  t.style.cssText = `position:fixed;bottom:30px;left:50%;transform:translateX(-50%);
    background:${type === 'green' ? '#4A8C2A' : '#C8860A'};color:${type === 'green' ? '#fff' : '#1A1208'};
    padding:14px 28px;border-radius:8px;font-family:'Cinzel',serif;font-size:.85rem;
    font-weight:700;letter-spacing:1px;z-index:2000;box-shadow:0 8px 24px rgba(0,0,0,.4);
    animation:slideUp .3s ease`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

// ─── INIT ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateUI();
  // Close overlay on bg click
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) closeCart(); });
});
