/* =====================================================================
   SPORTS ZONE — Shopping Cart Module (LocalStorage)
   ===================================================================== */

(function () {
  const CART_KEY = 'sz_cart_v2';
  const COUPON_KEY = 'sz_coupon_v2';
  const FREE_SHIP_THRESHOLD = 999;
  const SHIPPING_FEE = 99;

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateBadges();
  }

  function getAppliedCoupon() {
    try {
      return localStorage.getItem(COUPON_KEY) || '';
    } catch {
      return '';
    }
  }

  function setAppliedCoupon(code) {
    if (!code) {
      localStorage.removeItem(COUPON_KEY);
    } else {
      localStorage.setItem(COUPON_KEY, code.toUpperCase());
    }
  }

  function getProductById(id) {
    return (window.SZ_PRODUCTS || []).find((p) => p.id === Number(id));
  }

  function addItem(productId, qty = 1, size = '', color = '') {
    const product = getProductById(productId);
    if (!product) return false;
    const selectedSize = size || product.sizes[0] || 'Standard';
    const selectedColor = color || product.colors[0] || 'Default';
    const items = loadCart();
    const existing = items.find(
      (i) => i.id === product.id && i.size === selectedSize && i.color === selectedColor
    );
    if (existing) {
      existing.qty = Math.min(20, existing.qty + Number(qty || 1));
    } else {
      items.push({
        id: product.id,
        size: selectedSize,
        color: selectedColor,
        qty: Math.max(1, Math.min(20, Number(qty || 1)))
      });
    }
    saveCart(items);
    if (window.SZUI && window.SZUI.toast) {
      window.SZUI.toast(`Added "${product.name}" to your cart!`);
    }
    return true;
  }

  function removeItem(index) {
    const items = loadCart();
    const removed = items[index];
    items.splice(index, 1);
    saveCart(items);
    if (removed && window.SZUI && window.SZUI.toast) {
      window.SZUI.toast('Item removed from cart.', 'orange');
    }
    renderCartPage();
  }

  function updateQty(index, delta) {
    const items = loadCart();
    if (!items[index]) return;
    items[index].qty = Math.max(1, Math.min(20, items[index].qty + delta));
    saveCart(items);
    renderCartPage();
  }

  function clearCart() {
    saveCart([]);
    setAppliedCoupon('');
  }

  function getDetailedItems() {
    return loadCart()
      .map((entry, idx) => {
        const product = getProductById(entry.id);
        if (!product) return null;
        return { ...entry, idx, product, lineTotal: product.price * entry.qty, lineMrp: product.originalPrice * entry.qty };
      })
      .filter(Boolean);
  }

  function getTotals() {
    const detailed = getDetailedItems();
    const mrpSubtotal = detailed.reduce((sum, i) => sum + i.lineMrp, 0);
    const subtotal = detailed.reduce((sum, i) => sum + i.lineTotal, 0);
    const productDiscount = Math.max(0, mrpSubtotal - subtotal);
    const count = detailed.reduce((sum, i) => sum + i.qty, 0);

    const code = getAppliedCoupon();
    const couponDef = code && window.SZ_COUPONS ? window.SZ_COUPONS[code] : null;
    let couponDiscount = 0;
    let activeCoupon = '';
    if (couponDef && subtotal >= couponDef.minSubtotal) {
      activeCoupon = code;
      couponDiscount =
        couponDef.type === 'percent'
          ? Math.round((subtotal * couponDef.value) / 100)
          : Math.min(subtotal, couponDef.value);
    }

    const afterCoupon = Math.max(0, subtotal - couponDiscount);
    const shipping = subtotal === 0 ? 0 : afterCoupon >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterCoupon + shipping;

    return {
      items: detailed,
      count,
      mrpSubtotal,
      subtotal,
      productDiscount,
      couponDiscount,
      activeCoupon,
      shipping,
      total
    };
  }

  function applyCoupon(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      setAppliedCoupon('');
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    const def = (window.SZ_COUPONS || {})[code];
    if (!def) {
      return { ok: false, message: `Code "${code}" is invalid. Try PLAY10, FIT15, WELCOME200, or PRO20.` };
    }
    const { subtotal } = getTotals();
    if (subtotal < def.minSubtotal) {
      return { ok: false, message: `Add ${window.SZ_FORMAT_INR(def.minSubtotal - subtotal)} more to unlock ${code} (${def.label}).` };
    }
    setAppliedCoupon(code);
    return { ok: true, message: `Coupon ${code} applied! (${def.label})` };
  }

  function updateBadges() {
    const count = loadCart().reduce((sum, i) => sum + Number(i.qty || 0), 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = count;
      el.setAttribute('aria-label', `${count} items in cart`);
    });
  }

  function renderCartPage() {
    const container = document.getElementById('cartItemsContainer');
    const summaryEl = document.getElementById('cartSummaryContainer');
    if (!container || !summaryEl) return;

    const totals = getTotals();
    if (totals.items.length === 0) {
      container.innerHTML = `
        <div class="sz-empty-state">
          <i class="fa-solid fa-cart-shopping"></i>
          <h2 class="h3 text-uppercase mb-2">Your Cart Is Empty</h2>
          <p class="text-muted mb-4">Looks like you haven't geared up yet. Explore trending cricket, running, football, and gym essentials.</p>
          <a href="shop.html" class="btn-sz-lime">Browse Products <i class="fa-solid fa-arrow-right"></i></a>
        </div>`;
      summaryEl.innerHTML = `
        <h3 class="h5 mb-3">Order Summary</h3>
        <p class="text-muted small mb-0">Add items to see subtotal, shipping, and demo coupon savings.</p>`;
      return;
    }

    container.innerHTML = totals.items
      .map(
        (item) => `
      <div class="sz-cart-item mb-3">
        <div class="row g-3 align-items-center">
          <div class="col-auto">
            <a href="product-details.html?id=${item.product.id}">
              <img src="${item.product.images[0]}" alt="${item.product.name}" class="sz-cart-thumb" loading="lazy">
            </a>
          </div>
          <div class="col">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <div>
                <div class="sz-product-brand">${item.product.brand}</div>
                <h3 class="h6 mb-1"><a href="product-details.html?id=${item.product.id}">${item.product.name}</a></h3>
                <div class="small text-muted">
                  Size: <strong class="text-dark">${item.size}</strong> &middot;
                  Color: <strong class="text-dark">${item.color}</strong>
                </div>
              </div>
              <button class="btn btn-sm btn-outline-danger rounded-circle" onclick="SZCart.removeItem(${item.idx})" aria-label="Remove ${item.product.name}">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3">
              <div class="sz-qty-stepper">
                <button type="button" onclick="SZCart.updateQty(${item.idx}, -1)" aria-label="Decrease quantity">-</button>
                <input type="text" value="${item.qty}" readonly aria-label="Quantity">
                <button type="button" onclick="SZCart.updateQty(${item.idx}, 1)" aria-label="Increase quantity">+</button>
              </div>
              <div class="text-end">
                <div class="fw-bold fs-5 text-midnight">${window.SZ_FORMAT_INR(item.lineTotal)}</div>
                <div class="small text-muted text-decoration-line-through">${window.SZ_FORMAT_INR(item.lineMrp)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');

    const remainingFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - (totals.subtotal - totals.couponDiscount));
    summaryEl.innerHTML = `
      <h3 class="h4 text-uppercase font-display mb-3">Order Summary</h3>
      <div class="mb-3">
        ${remainingFreeShip === 0
          ? '<div class="small fw-bold text-success"><i class="fa-solid fa-circle-check me-1"></i> You unlocked Free Standard Delivery!</div>'
          : `<div class="small text-muted"><i class="fa-solid fa-truck-fast me-1 text-orange"></i> Add <strong>${window.SZ_FORMAT_INR(remainingFreeShip)}</strong> more for free shipping.</div>`}
      </div>
      <div class="d-flex justify-content-between mb-2 small">
        <span class="text-muted">MRP Total (${totals.count} items)</span>
        <span>${window.SZ_FORMAT_INR(totals.mrpSubtotal)}</span>
      </div>
      <div class="d-flex justify-content-between mb-2 small text-success fw-semibold">
        <span>Product Savings</span>
        <span>-${window.SZ_FORMAT_INR(totals.productDiscount)}</span>
      </div>
      <div class="d-flex justify-content-between mb-2 small">
        <span class="text-muted">Subtotal</span>
        <span class="fw-semibold">${window.SZ_FORMAT_INR(totals.subtotal)}</span>
      </div>
      ${totals.couponDiscount > 0 ? `
      <div class="d-flex justify-content-between mb-2 small text-success fw-bold">
        <span>Coupon (${totals.activeCoupon}) <button class="btn btn-link btn-sm p-0 text-danger text-decoration-none ms-1" onclick="SZCart.clearCoupon()">Remove</button></span>
        <span>-${window.SZ_FORMAT_INR(totals.couponDiscount)}</span>
      </div>` : ''}
      <div class="d-flex justify-content-between mb-3 small">
        <span class="text-muted">Estimated Shipping</span>
        <span class="fw-semibold">${totals.shipping === 0 ? '<span class="text-success">FREE</span>' : window.SZ_FORMAT_INR(totals.shipping)}</span>
      </div>
      <hr>
      <div class="d-flex justify-content-between align-items-baseline mb-3">
        <span class="fw-bold fs-6">Total Payable</span>
        <span class="font-display fs-2 fw-bold text-midnight">${window.SZ_FORMAT_INR(totals.total)}</span>
      </div>
      <form id="couponForm" class="mb-3">
        <label for="couponInput" class="form-label small fw-bold mb-1">Apply Demo Coupon</label>
        <div class="input-group">
          <input type="text" class="form-control" id="couponInput" placeholder="e.g. PLAY10" value="${totals.activeCoupon}">
          <button class="btn btn-dark fw-bold" type="submit">Apply</button>
        </div>
        <div id="couponFeedback" class="small mt-1"></div>
        <div class="d-flex flex-wrap gap-1 mt-2">
          <button type="button" class="badge border-0 bg-white text-dark border" onclick="document.getElementById('couponInput').value='PLAY10'">PLAY10</button>
          <button type="button" class="badge border-0 bg-white text-dark border" onclick="document.getElementById('couponInput').value='FIT15'">FIT15</button>
          <button type="button" class="badge border-0 bg-white text-dark border" onclick="document.getElementById('couponInput').value='WELCOME200'">WELCOME200</button>
          <button type="button" class="badge border-0 bg-white text-dark border" onclick="document.getElementById('couponInput').value='PRO20'">PRO20</button>
        </div>
      </form>
      <a href="checkout.html" class="btn-sz-lime w-100 mb-2">Proceed to Checkout <i class="fa-solid fa-arrow-right"></i></a>
      <a href="shop.html" class="btn-sz-outline-dark w-100">Continue Shopping</a>
      <p class="small text-muted text-center mt-3 mb-0"><i class="fa-solid fa-circle-info me-1"></i> Demo cart saved in your browser via LocalStorage.</p>`;

    const couponForm = document.getElementById('couponForm');
    if (couponForm) {
      couponForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('couponInput').value;
        const result = applyCoupon(code);
        renderCartPage();
        const fb = document.getElementById('couponFeedback');
        if (fb) {
          fb.className = `small mt-1 fw-semibold ${result.ok ? 'text-success' : 'text-danger'}`;
          fb.textContent = result.message;
        }
      });
    }
  }

  function clearCoupon() {
    setAppliedCoupon('');
    renderCartPage();
    if (window.SZUI) window.SZUI.toast('Coupon removed.', 'orange');
  }

  window.SZCart = {
    loadCart,
    addItem,
    removeItem,
    updateQty,
    clearCart,
    getDetailedItems,
    getTotals,
    applyCoupon,
    clearCoupon,
    updateBadges,
    renderCartPage
  };

  document.addEventListener('DOMContentLoaded', () => {
    updateBadges();
    renderCartPage();
  });
})();
