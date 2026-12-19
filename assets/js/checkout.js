/* =====================================================================
   SPORTS ZONE — Demo Checkout Validation & Order Confirmation Module
   IMPORTANT: Frontend demonstration only. Never collects real payment
   card numbers or processes real orders/payments.
   ===================================================================== */

(function () {
  const LAST_ORDER_KEY = 'sz_demo_last_order_v2';

  function renderCheckoutSummary() {
    const el = document.getElementById('checkoutOrderSummary');
    if (!el || !window.SZCart) return;

    const totals = window.SZCart.getTotals();
    if (totals.items.length === 0) {
      el.innerHTML = `
        <h3 class="h4 text-uppercase font-display mb-3">Order Summary</h3>
        <p class="text-muted small mb-3">Your cart is empty. Add products before testing demo checkout.</p>
        <a href="shop.html" class="btn-sz-lime w-100">Go to Shop</a>`;
      const btn = document.getElementById('placeOrderBtn');
      if (btn) btn.disabled = true;
      return;
    }

    el.innerHTML = `
      <h3 class="h4 text-uppercase font-display mb-3">Order Summary (${totals.count} items)</h3>
      <div class="mb-3" style="max-height:280px;overflow-y:auto;">
        ${totals.items
          .map(
            (i) => `
          <div class="d-flex align-items-center gap-2 mb-3 pb-2 border-bottom">
            <img src="${i.product.images[0]}" alt="${i.product.name}" width="54" height="54" class="rounded object-fit-cover bg-white border">
            <div class="flex-grow-1 small lh-sm">
              <div class="fw-bold text-midnight">${i.product.name}</div>
              <div class="text-muted">${i.size} &middot; ${i.color} &times; ${i.qty}</div>
            </div>
            <div class="small fw-bold">${window.SZ_FORMAT_INR(i.lineTotal)}</div>
          </div>`
          )
          .join('')}
      </div>
      <div class="d-flex justify-content-between small mb-2">
        <span class="text-muted">Subtotal</span>
        <span>${window.SZ_FORMAT_INR(totals.subtotal)}</span>
      </div>
      ${totals.couponDiscount > 0 ? `
      <div class="d-flex justify-content-between small text-success fw-semibold mb-2">
        <span>Demo Coupon (${totals.activeCoupon})</span>
        <span>-${window.SZ_FORMAT_INR(totals.couponDiscount)}</span>
      </div>` : ''}
      <div class="d-flex justify-content-between small mb-3">
        <span class="text-muted">Delivery Fee</span>
        <span>${totals.shipping === 0 ? '<strong class="text-success">FREE</strong>' : window.SZ_FORMAT_INR(totals.shipping)}</span>
      </div>
      <hr>
      <div class="d-flex justify-content-between align-items-baseline">
        <span class="fw-bold">Total (Demo)</span>
        <span class="font-display fs-2 fw-bold text-midnight">${window.SZ_FORMAT_INR(totals.total)}</span>
      </div>`;
  }

  function initCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const totals = window.SZCart.getTotals();
      if (totals.items.length === 0) {
        if (window.SZUI) window.SZUI.toast('Please add at least one item to cart first.', 'orange');
        return;
      }

      // Custom validation checks
      const phoneEl = document.getElementById('coPhone');
      const pinEl = document.getElementById('coPincode');
      const emailEl = document.getElementById('coEmail');

      const phoneOk = /^[0-9+\-\s]{10,15}$/.test((phoneEl.value || '').trim());
      phoneEl.setCustomValidity(phoneOk ? '' : 'Enter a valid 10-digit phone number.');

      const pinOk = /^\d{6}$/.test((pinEl.value || '').trim());
      pinEl.setCustomValidity(pinOk ? '' : 'Enter a valid 6-digit pincode.');

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((emailEl.value || '').trim());
      emailEl.setCustomValidity(emailOk ? '' : 'Enter a valid email address.');

      form.classList.add('was-validated');
      if (!form.checkValidity()) {
        if (window.SZUI) window.SZUI.toast('Please fix the highlighted checkout fields.', 'orange');
        return;
      }

      const paymentMethod = (form.querySelector('input[name="paymentMethod"]:checked') || {}).value || 'Cash on Delivery (Demo)';
      const orderRef = 'SZ-DEMO-' + Math.floor(100000 + Math.random() * 900000);

      // Save non-sensitive demo snapshot solely to render order-confirmation.html
      const demoOrder = {
        orderRef,
        createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        customerName: document.getElementById('coName').value.trim(),
        city: document.getElementById('coCity').value.trim(),
        state: document.getElementById('coState').value.trim(),
        pincode: pinEl.value.trim(),
        paymentMethod,
        subtotal: totals.subtotal,
        couponDiscount: totals.couponDiscount,
        activeCoupon: totals.activeCoupon,
        shipping: totals.shipping,
        total: totals.total,
        items: totals.items.map((i) => ({
          name: i.product.name,
          brand: i.product.brand,
          size: i.size,
          color: i.color,
          qty: i.qty,
          price: i.product.price,
          lineTotal: i.lineTotal,
          image: i.product.images[0]
        }))
      };

      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(demoOrder));
      window.SZCart.clearCart();
      window.location.href = 'order-confirmation.html';
    });
  }

  function renderConfirmationPage() {
    const root = document.getElementById('orderConfirmationRoot');
    if (!root) return;

    let order = null;
    try {
      order = JSON.parse(sessionStorage.getItem(LAST_ORDER_KEY) || 'null');
    } catch {
      order = null;
    }

    if (!order) {
      root.innerHTML = `
        <div class="sz-empty-state">
          <i class="fa-solid fa-receipt"></i>
          <h2 class="h3 text-uppercase mb-2">No Demo Order Found</h2>
          <p class="text-muted mb-4">Complete the demo checkout form with items in your cart to preview an order confirmation receipt.</p>
          <a href="shop.html" class="btn-sz-lime">Browse Products</a>
        </div>`;
      return;
    }

    root.innerHTML = `
      <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div class="bg-midnight text-white p-4 p-md-5 text-center">
          <div class="sz-confirm-icon"><i class="fa-solid fa-check"></i></div>
          <h1 class="display-5 text-uppercase mb-2">Demo Order Preview Created!</h1>
          <p class="text-white-50 mb-3">Thank you, <strong class="text-white">${order.customerName}</strong>. Here is your simulated confirmation summary.</p>
          <div class="d-inline-flex flex-wrap gap-3 justify-content-center align-items-center bg-black bg-opacity-25 px-4 py-2 rounded-pill border border-secondary">
            <span>Demo Ref: <strong class="text-lime">${order.orderRef}</strong></span>
            <span class="text-white-50">&middot;</span>
            <span class="small text-white-50">${order.createdAt}</span>
          </div>
        </div>
        <div class="card-body p-4 p-md-5">
          <div class="sz-demo-notice mb-4">
            <i class="fa-solid fa-triangle-exclamation me-2"></i>
            <strong>Frontend Demo Notice:</strong> No real order has been placed, no payment was charged, and no shipping dispatch has been scheduled. This screen demonstrates post-checkout UI only.
          </div>
          <div class="row g-4 mb-4">
            <div class="col-md-6">
              <h2 class="h6 text-uppercase text-muted mb-2">Delivery Destination (Demo)</h2>
              <p class="mb-0 fw-semibold">${order.customerName}<br>${order.city}, ${order.state} – ${order.pincode}</p>
            </div>
            <div class="col-md-6">
              <h2 class="h6 text-uppercase text-muted mb-2">Selected Payment Mode</h2>
              <p class="mb-0 fw-semibold"><i class="fa-solid fa-shield-halved text-orange me-2"></i>${order.paymentMethod}</p>
            </div>
          </div>
          <h2 class="h5 text-uppercase font-display mb-3">Items in Demo Order</h2>
          <div class="table-responsive mb-4">
            <table class="table align-middle">
              <thead class="table-light">
                <tr><th>Product</th><th>Variant</th><th class="text-center">Qty</th><th class="text-end">Amount</th></tr>
              </thead>
              <tbody>
                ${order.items
                  .map(
                    (i) => `
                  <tr>
                    <td><strong>${i.name}</strong><div class="small text-muted">${i.brand}</div></td>
                    <td class="small">${i.size} / ${i.color}</td>
                    <td class="text-center">${i.qty}</td>
                    <td class="text-end fw-semibold">${window.SZ_FORMAT_INR(i.lineTotal)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
              <tfoot>
                <tr><td colspan="3" class="text-end text-muted">Subtotal</td><td class="text-end">${window.SZ_FORMAT_INR(order.subtotal)}</td></tr>
                ${order.couponDiscount > 0 ? `<tr><td colspan="3" class="text-end text-success">Coupon (${order.activeCoupon})</td><td class="text-end text-success">-${window.SZ_FORMAT_INR(order.couponDiscount)}</td></tr>` : ''}
                <tr><td colspan="3" class="text-end text-muted">Shipping</td><td class="text-end">${order.shipping === 0 ? 'FREE' : window.SZ_FORMAT_INR(order.shipping)}</td></tr>
                <tr class="table-light"><td colspan="3" class="text-end fw-bold fs-5">Demo Total</td><td class="text-end fw-bold fs-5 text-midnight">${window.SZ_FORMAT_INR(order.total)}</td></tr>
              </tfoot>
            </table>
          </div>
          <div class="d-flex flex-wrap gap-3 justify-content-center no-print">
            <button type="button" class="btn-sz-outline-dark" onclick="window.print()"><i class="fa-solid fa-print"></i> Print Summary</button>
            <a href="shop.html" class="btn-sz-lime">Continue Browsing <i class="fa-solid fa-arrow-right"></i></a>
            <a href="index.html" class="btn-sz-dark">Back to Home</a>
          </div>
        </div>
      </div>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderCheckoutSummary();
    initCheckoutForm();
    renderConfirmationPage();
  });
})();
