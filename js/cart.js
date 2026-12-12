/**
 * SPORTS ZONE - Shopping Cart & Wishlist Manager (localStorage)
 * Handles persistent cart, wishlist, badge counters, and cart/wishlist page rendering.
 */

(function (window) {
  const CART_KEY = "sz_cart_items";
  const WISHLIST_KEY = "sz_wishlist_items";
  const ORDERS_KEY = "sz_orders";
  const FREE_SHIPPING_THRESHOLD = 999;
  const SHIPPING_FEE = 79;

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function getCart() {
    const data = safeParse(CART_KEY, []);
    return Array.isArray(data) ? data : [];
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateBadges();
  }

  function getWishlist() {
    const data = safeParse(WISHLIST_KEY, []);
    return Array.isArray(data) ? data : [];
  }

  function saveWishlist(list) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    updateBadges();
    refreshWishlistButtons();
  }

  function isInWishlist(productId) {
    return getWishlist().includes(Number(productId));
  }

  function showToast(message, type = "success") {
    let container = document.getElementById("szToastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "szToastContainer";
      container.className = "toast-container position-fixed bottom-0 end-0 p-3";
      container.style.zIndex = "1080";
      document.body.appendChild(container);
    }

    const iconClass =
      type === "danger"
        ? "fa-circle-exclamation text-danger"
        : type === "info"
        ? "fa-circle-info text-info"
        : "fa-circle-check text-neon-green";

    const toastEl = document.createElement("div");
    toastEl.className = "toast align-items-center text-bg-dark border border-success border-opacity-50 shadow-lg";
    toastEl.setAttribute("role", "alert");
    toastEl.setAttribute("aria-live", "assertive");
    toastEl.setAttribute("aria-atomic", "true");
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2">
          <i class="fa-solid ${iconClass}"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
    container.appendChild(toastEl);

    if (window.bootstrap && window.bootstrap.Toast) {
      const toast = new window.bootstrap.Toast(toastEl, { delay: 2400 });
      toast.show();
      toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
    } else {
      setTimeout(() => toastEl.remove(), 2500);
    }
  }

  function addToCart(productId, qty = 1) {
    const id = Number(productId);
    const product = typeof getProductById === "function" ? getProductById(id) : null;
    if (!product) return;

    const quantity = Math.max(1, Number(qty) || 1);
    const cart = getCart();
    const existing = cart.find((item) => item.id === id);

    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({ id, qty: quantity });
    }

    saveCart(cart);
    showToast(`<strong>${product.name}</strong> added to your cart!`);
    if (document.getElementById("cartItemsContainer")) {
      renderCartPage();
    }
  }

  function updateQty(productId, delta) {
    const id = Number(productId);
    const cart = getCart();
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    item.qty += Number(delta);
    if (item.qty <= 0) {
      removeFromCart(id);
      return;
    }
    saveCart(cart);
    renderCartPage();
  }

  function removeFromCart(productId) {
    const id = Number(productId);
    const cart = getCart().filter((entry) => entry.id !== id);
    saveCart(cart);
    showToast("Item removed from cart.", "info");
    renderCartPage();
  }

  function clearCart() {
    saveCart([]);
    renderCartPage();
  }

  function toggleWishlist(productId) {
    const id = Number(productId);
    const product = typeof getProductById === "function" ? getProductById(id) : null;
    let list = getWishlist();

    if (list.includes(id)) {
      list = list.filter((item) => item !== id);
      saveWishlist(list);
      showToast(product ? `Removed <strong>${product.name}</strong> from wishlist.` : "Removed from wishlist.", "info");
    } else {
      list.push(id);
      saveWishlist(list);
      showToast(product ? `Saved <strong>${product.name}</strong> to wishlist!` : "Added to wishlist!");
    }

    if (document.getElementById("wishlistContainer")) {
      renderWishlistPage();
    }
  }

  function removeFromWishlist(productId) {
    const id = Number(productId);
    const list = getWishlist().filter((item) => item !== id);
    saveWishlist(list);
    showToast("Removed from wishlist.", "info");
    renderWishlistPage();
  }

  function getCartTotals() {
    const cart = getCart();
    let count = 0;
    let subtotal = 0;

    cart.forEach((entry) => {
      const product = typeof getProductById === "function" ? getProductById(entry.id) : null;
      if (product) {
        count += entry.qty;
        subtotal += product.price * entry.qty;
      }
    });

    const shipping = subtotal === 0 ? 0 : subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;
    return { count, subtotal, shipping, total };
  }

  function updateBadges() {
    const cartCount = getCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    const wishlistCount = getWishlist().length;

    document.querySelectorAll(".cart-count-badge").forEach((el) => {
      el.textContent = cartCount;
    });
    document.querySelectorAll(".wishlist-count-badge").forEach((el) => {
      el.textContent = wishlistCount;
    });
  }

  function refreshWishlistButtons() {
    document.querySelectorAll(".btn-wishlist-toggle").forEach((btn) => {
      const id = Number(btn.getAttribute("data-id"));
      const active = isInWishlist(id);
      btn.classList.toggle("wishlisted", active);
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = active ? "fa-solid fa-heart" : "fa-regular fa-heart";
      }
      btn.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
    });
  }

  function renderCartPage() {
    const itemsContainer = document.getElementById("cartItemsContainer");
    const summaryContainer = document.getElementById("cartSummaryContainer");
    if (!itemsContainer || !summaryContainer) return;

    const cart = getCart();
    const validItems = cart
      .map((entry) => ({ product: getProductById(entry.id), qty: entry.qty }))
      .filter((entry) => entry.product !== null);

    if (validItems.length === 0) {
      itemsContainer.innerHTML = `
        <div class="text-center py-5 px-3 bg-light-green rounded-4 border">
          <i class="fa-solid fa-cart-shopping fa-3x text-primary-green mb-3 opacity-75"></i>
          <h3 class="mb-2">Your Shopping Cart is Empty</h3>
          <p class="text-muted mb-4">Looks like you haven't added any sports gear yet. Explore our collection and gear up!</p>
          <a href="shop.html" class="btn btn-sz-primary">
            <i class="fa-solid fa-bag-shopping me-2"></i>Start Shopping
          </a>
        </div>
      `;
      summaryContainer.innerHTML = `
        <div class="sz-summary-card">
          <h4 class="mb-3">ORDER SUMMARY</h4>
          <p class="text-muted small mb-0">Add items to your cart to view subtotal, shipping eligibility, and total.</p>
        </div>
      `;
      return;
    }

    itemsContainer.innerHTML = validItems
      .map(
        ({ product, qty }) => `
      <div class="card border rounded-4 mb-3 shadow-sm">
        <div class="card-body p-3">
          <div class="row align-items-center g-3">
            <div class="col-4 col-sm-2">
              <a href="product-details.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}" class="img-fluid rounded-3 bg-light-green" style="aspect-ratio:1/1;object-fit:cover;">
              </a>
            </div>
            <div class="col-8 col-sm-4">
              <span class="badge bg-success-subtle text-success mb-1">${product.category}</span>
              <h5 class="mb-1">
                <a href="product-details.html?id=${product.id}" class="text-decoration-none text-dark">${product.name}</a>
              </h5>
              <div class="small text-muted">${formatINR(product.price)} each</div>
            </div>
            <div class="col-6 col-sm-3">
              <div class="sz-qty-control">
                <button type="button" onclick="SZCart.updateQty(${product.id}, -1)" aria-label="Decrease quantity">-</button>
                <span>${qty}</span>
                <button type="button" onclick="SZCart.updateQty(${product.id}, 1)" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div class="col-4 col-sm-2 text-sm-end">
              <strong class="fs-5 text-dark">${formatINR(product.price * qty)}</strong>
            </div>
            <div class="col-2 col-sm-1 text-end">
              <button type="button" class="btn btn-sm btn-outline-danger rounded-circle" onclick="SZCart.removeFromCart(${product.id})" title="Remove item" aria-label="Remove item">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    const totals = getCartTotals();
    const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD + 1 - totals.subtotal);

    summaryContainer.innerHTML = `
      <div class="sz-summary-card shadow-sm">
        <h4 class="mb-3">ORDER SUMMARY</h4>
        <div class="d-flex justify-content-between mb-2">
          <span class="text-muted">Items (${totals.count})</span>
          <span class="fw-semibold">${formatINR(totals.subtotal)}</span>
        </div>
        <div class="d-flex justify-content-between mb-2">
          <span class="text-muted">Shipping</span>
          <span class="fw-semibold ${totals.shipping === 0 ? "text-primary-green" : ""}">
            ${totals.shipping === 0 ? "FREE" : formatINR(totals.shipping)}
          </span>
        </div>
        ${
          totals.shipping > 0
            ? `<div class="alert alert-success py-2 px-3 small mb-3 rounded-3">
                Add <strong>${formatINR(remainingForFree)}</strong> more to unlock FREE delivery (orders above ₹999)!
               </div>`
            : `<div class="alert alert-success py-2 px-3 small mb-3 rounded-3">
                <i class="fa-solid fa-truck-fast me-1"></i> You unlocked <strong>FREE Delivery</strong>!
               </div>`
        }
        <hr>
        <div class="d-flex justify-content-between align-items-center mb-4">
          <span class="fs-5 fw-bold">Total</span>
          <span class="fs-4 fw-extrabold text-primary-green">${formatINR(totals.total)}</span>
        </div>
        <a href="checkout.html" class="btn btn-sz-primary w-100 mb-2 py-2">
          Proceed to Checkout <i class="fa-solid fa-arrow-right ms-2"></i>
        </a>
        <button type="button" class="btn btn-outline-secondary w-100 rounded-pill btn-sm" onclick="SZCart.clearCart()">
          <i class="fa-solid fa-broom me-1"></i> Clear Cart
        </button>
      </div>
    `;
  }

  function renderWishlistPage() {
    const container = document.getElementById("wishlistContainer");
    if (!container) return;

    const list = getWishlist();
    const products = list.map((id) => getProductById(id)).filter(Boolean);

    if (products.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <div class="text-center py-5 px-3 bg-light-green rounded-4 border">
            <i class="fa-regular fa-heart fa-3x text-primary-green mb-3 opacity-75"></i>
            <h3 class="mb-2">Your Wishlist is Empty</h3>
            <p class="text-muted mb-4">Save your favorite equipment here so you can easily compare and buy later.</p>
            <a href="shop.html" class="btn btn-sz-primary">
              <i class="fa-solid fa-compass me-2"></i>Explore Products
            </a>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = products
      .map((product) => {
        const discount = getDiscountPercent(product.originalPrice, product.price);
        return `
        <div class="col-sm-6 col-lg-4 col-xl-3">
          <div class="sz-product-card">
            <div class="sz-product-img-wrap">
              <a href="product-details.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
              </a>
              <div class="sz-product-badges">
                ${discount ? `<span class="sz-badge-discount">-${discount}% OFF</span>` : ""}
              </div>
              <div class="sz-product-actions">
                <button type="button" class="sz-action-circle wishlisted" onclick="SZCart.removeFromWishlist(${product.id})" title="Remove from wishlist" aria-label="Remove from wishlist">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
            <div class="sz-product-body">
              <div class="sz-product-category">${product.category}</div>
              <h3 class="sz-product-title">
                <a href="product-details.html?id=${product.id}">${product.name}</a>
              </h3>
              <div class="sz-rating">
                ${renderStars(product.rating)}
                <span>(${product.rating})</span>
              </div>
              <div class="sz-price-row">
                <span class="sz-price-current">${formatINR(product.price)}</span>
                <span class="sz-price-old">${formatINR(product.originalPrice)}</span>
              </div>
              <button type="button" class="btn btn-sz-primary w-100 btn-sm" onclick="SZCart.addToCart(${product.id}, 1)">
                <i class="fa-solid fa-cart-plus me-2"></i>Add to Cart
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join("");
  }

  function saveOrder(order) {
    const orders = safeParse(ORDERS_KEY, []);
    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  window.SZCart = {
    getCart,
    saveCart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    getCartTotals,
    getWishlist,
    toggleWishlist,
    removeFromWishlist,
    isInWishlist,
    updateBadges,
    refreshWishlistButtons,
    renderCartPage,
    renderWishlistPage,
    saveOrder,
    showToast
  };

  document.addEventListener("DOMContentLoaded", () => {
    updateBadges();
    refreshWishlistButtons();
    renderCartPage();
    renderWishlistPage();
  });
})(window);
