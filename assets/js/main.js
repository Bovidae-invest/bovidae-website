// ═══════════════════════════════════════════════════════
//  BOVIDAE INVESTMENTS  —  Main JS
//  Nav, mobile menu, nav injection, footer injection
// ═══════════════════════════════════════════════════════

const NAV_HTML = `
<nav id="navbar">
  <div class="nav-inner">
    <a href="index.html" class="nav-brand">
      <img src="assets/images/bovidae_logo.png" alt="Bovidae Logo" class="nav-logo"
        onerror="this.style.display='none'"/>
      <div class="nav-title">
        <span class="nav-bovidae">BOVIDAE</span>
        <span class="nav-investments">INVESTMENTS</span>
      </div>
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="index.html">Home</a></li>
      <li><a href="livestock.html">Livestock</a></li>
      <li><a href="butchery.html">Butchery</a></li>
      <li><a href="grocery.html">Grocery</a></li>
      <li><a href="catalog.html">Catalog</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="nav-right">
      <div class="cart-badge" id="cartBadge" onclick="openCart()" style="display:none">
        🛒 <span id="cartCount">0</span>
      </div>
      <span class="flag">🇿🇼</span>
      <button class="hamburger" id="hamburger" onclick="toggleMenu()">☰</button>
    </div>
  </div>
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html">Home</a>
    <a href="livestock.html">Livestock</a>
    <a href="butchery.html">Butchery</a>
    <a href="grocery.html">Grocery</a>
    <a href="catalog.html">Catalog</a>
    <a href="contact.html">Contact</a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <img src="assets/images/bovidae_logo.png" alt="Bovidae"
          onerror="this.style.display='none'"/>
        <p>Bovidae Investments is Zimbabwe's trusted source for premium
          livestock, fresh butchery cuts, and everyday grocery supplies.
          Farm fresh, every time.</p>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="livestock.html">Livestock</a></li>
          <li><a href="butchery.html">Butchery</a></li>
          <li><a href="grocery.html">Grocery</a></li>
          <li><a href="catalog.html">Catalog</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Products</h4>
        <ul>
          <li><a href="livestock.html">Boer Goats</a></li>
          <li><a href="livestock.html">Dorper Sheep</a></li>
          <li><a href="livestock.html">Free-Range Chickens</a></li>
          <li><a href="livestock.html">Beef Cattle</a></li>
          <li><a href="butchery.html">Fresh Meat Cuts</a></li>
          <li><a href="grocery.html">Groceries</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:+263000000000">📞 +263 XXX XXX XXX</a></li>
          <li><a href="mailto:info@bovidaeinvestments.co.zw">📧 info@bovidaeinvestments.co.zw</a></li>
          <li>📍 Zimbabwe</li>
          <li><a href="#">💬 WhatsApp Us</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© 2025 Bovidae Investments. All rights reserved.
        Proudly Zimbabwean 🇿🇼</p>
      <p class="footer-designer">Website designed by
        <a href="mailto:thuthukani@example.com">Thuthukani Arnold Hanana</a>
      </p>
    </div>
  </div>
</footer>`;

const CART_OVERLAY_HTML = `
<div class="cart-overlay" id="cartOverlay">
  <div class="cart-drawer" id="cartDrawer"></div>
</div>`;

const FLOAT_CART_HTML = `
<button class="float-cart" id="floatCart" onclick="openCart()">
  🛒 SUBMIT ORDER
  <span class="float-cart-count">0</span>
</button>`;

// ─── INJECT SHARED ELEMENTS ─────────────────────────────
function injectShared() {
  // Nav
  const navEl = document.getElementById('nav-placeholder');
  if (navEl) navEl.outerHTML = NAV_HTML;

  // Footer
  const footEl = document.getElementById('footer-placeholder');
  if (footEl) footEl.outerHTML = FOOTER_HTML;

  // Cart overlay + float button (append to body)
  document.body.insertAdjacentHTML('beforeend', CART_OVERLAY_HTML);
  document.body.insertAdjacentHTML('beforeend', FLOAT_CART_HTML);

  // Highlight active nav link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Navbar scroll shadow
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled',
      window.scrollY > 20);
  });
}

// ─── MOBILE MENU ────────────────────────────────────────
function toggleMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

// ─── SELECT PRODUCT ─────────────────────────────────────
function selectProduct(id, name, price, priceNote, department) {
  const added = Cart.toggle({ id, name, price, priceNote, department });
  showToast(added ? `✓ ${name} added to order` : `Removed: ${name}`, added ? 'gold' : 'green');
}

// ─── ENQUIRY DIALOG (single product, non-cart pages) ────
function showEnquiryDialog(productName) {
  const overlay = document.createElement('div');
  overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,.8);
    z-index:1100;display:flex;align-items:center;justify-content:center;padding:20px`;
  overlay.innerHTML = `
    <div style="background:#1C1408;border:1px solid rgba(200,134,10,.3);border-radius:10px;
      padding:28px;max-width:480px;width:100%;max-height:90vh;overflow-y:auto">
      <div style="font-family:'Cinzel',serif;color:#E6A820;font-size:1.1rem;
        font-weight:700;letter-spacing:2px;margin-bottom:4px">SEND ENQUIRY</div>
      <div style="font-size:.85rem;color:rgba(253,246,227,.6);margin-bottom:20px">
        ${productName}</div>
      <div style="width:50px;height:3px;background:#C8860A;margin-bottom:20px;border-radius:2px"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
        <div>
          <label class="form-label" style="display:block;margin-bottom:6px">Full Name</label>
          <input class="form-input" id="eq_name" type="text" placeholder="Your name"/>
        </div>
        <div>
          <label class="form-label" style="display:block;margin-bottom:6px">Phone</label>
          <input class="form-input" id="eq_phone" type="tel" placeholder="+263 XXX XXX XXX"/>
        </div>
      </div>
      <div style="margin-bottom:12px">
        <label class="form-label" style="display:block;margin-bottom:6px">Message</label>
        <textarea class="form-textarea" id="eq_msg"
          style="min-height:80px">Hi, I am interested in: ${productName}. Please send me pricing and availability.</textarea>
      </div>
      <div style="display:flex;gap:10px;margin-top:4px">
        <button class="btn-primary" style="flex:1" onclick="submitEnquiry()">Send Enquiry →</button>
        <button class="btn-outline" onclick="this.closest('[style]').remove()">Cancel</button>
      </div>
    </div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

function submitEnquiry() {
  const name = document.getElementById('eq_name')?.value.trim();
  const phone = document.getElementById('eq_phone')?.value.trim();
  if (!name || !phone) { alert('Please enter your name and phone number.'); return; }
  document.querySelector('[id]')?.closest('[style*="fixed"]')?.remove();
  document.querySelectorAll('[style*="fixed"]').forEach(el => {
    if (el.querySelector('#eq_name')) el.remove();
  });
  showToast('✅  Thank you! We will get back to you shortly.', 'green');
}

// ─── SMOOTH SCROLL ──────────────────────────────────────
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))
      ?.scrollIntoView({ behavior: 'smooth' });
  }
});

// ─── INIT ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectShared();
  Cart.updateUI();
});
