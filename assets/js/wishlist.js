/* =====================================================================
   SPORTS ZONE — Wishlist Module (LocalStorage)
   ===================================================================== */

(function () {
  const WISH_KEY = 'sz_wishlist_v2';

  function loadWishlist() {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveWishlist(ids) {
    localStorage.setItem(WISH_KEY, JSON.stringify([...new Set(ids.map(Number))]));
    updateBadges();
    syncHeartButtons();
  }

  function has(productId) {
    return loadWishlist().includes(Number(productId));
  }

  function toggle(productId) {
    const id = Number(productId);
    const ids = loadWishlist();
    const product = (window.SZ_PRODUCTS || []).find((p) => p.id === id);
    if (ids.includes(id)) {
      saveWishlist(ids.filter((x) => x !== id));
      if (window.SZUI) window.SZUI.toast('Removed from wishlist.', 'orange');
    } else {
      ids.push(id);
      saveWishlist(ids);
      if (window.SZUI) window.SZUI.toast(`Saved "${product ? product.name : 'Item'}" to wishlist!`);
    }
    renderWishlistPage();
  }

  function remove(productId) {
    saveWishlist(loadWishlist().filter((x) => x !== Number(productId)));
    if (window.SZUI) window.SZUI.toast('Removed from wishlist.', 'orange');
    renderWishlistPage();
  }

  function moveToCart(productId) {
    const id = Number(productId);
    if (window.SZCart) {
      window.SZCart.addItem(id, 1);
    }
    saveWishlist(loadWishlist().filter((x) => x !== id));
    renderWishlistPage();
  }

  function updateBadges() {
    const count = loadWishlist().length;
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = count;
      el.setAttribute('aria-label', `${count} items in wishlist`);
    });
  }

  function syncHeartButtons() {
    const ids = loadWishlist();
    document.querySelectorAll('[data-wish-btn]').forEach((btn) => {
      const id = Number(btn.getAttribute('data-wish-btn'));
      const active = ids.includes(id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = active ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      }
    });
  }

  function renderWishlistPage() {
    const container = document.getElementById('wishlistContainer');
    const countLabel = document.getElementById('wishlistPageCount');
    if (!container) return;

    const ids = loadWishlist();
    const products = ids
      .map((id) => (window.SZ_PRODUCTS || []).find((p) => p.id === id))
      .filter(Boolean);

    if (countLabel) countLabel.textContent = `${products.length} Saved ${products.length === 1 ? 'Item' : 'Items'}`;

    if (products.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <div class="sz-empty-state">
            <i class="fa-regular fa-heart"></i>
            <h2 class="h3 text-uppercase mb-2">Your Wishlist Is Empty</h2>
            <p class="text-muted mb-4">Tap the heart icon on any gear you love to bookmark it for later comparison.</p>
            <a href="shop.html" class="btn-sz-lime">Discover Gear <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>`;
      return;
    }

    container.innerHTML = products
      .map((p) => {
        const discount = window.SZ_GET_DISCOUNT(p);
        return `
        <div class="col-sm-6 col-lg-4 col-xl-3">
          <article class="sz-product-card">
            <div class="sz-product-media">
              <div class="sz-product-badges">
                ${discount ? `<span class="sz-discount-badge">-${discount}% OFF</span>` : ''}
              </div>
              <button class="sz-wish-btn active" onclick="SZWishlist.remove(${p.id})" aria-label="Remove ${p.name} from wishlist">
                <i class="fa-solid fa-xmark"></i>
              </button>
              <a href="product-details.html?id=${p.id}">
                <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
              </a>
            </div>
            <div class="sz-product-body">
              <div class="sz-product-top">
                <span class="sz-product-brand">${p.brand}</span>
                <span class="sz-stock-pill ${p.stockStatus === 'In Stock' ? 'in-stock' : 'low-stock'}">
                  <span class="sz-stock-dot"></span>${p.stockStatus}
                </span>
              </div>
              <h3 class="sz-product-title"><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
              <div class="sz-price-row">
                <span class="sz-price">${window.SZ_FORMAT_INR(p.price)}</span>
                <span class="sz-mrp">${window.SZ_FORMAT_INR(p.originalPrice)}</span>
              </div>
              <div class="d-grid gap-2">
                <button class="sz-btn-add" onclick="SZWishlist.moveToCart(${p.id})">
                  <i class="fa-solid fa-cart-plus"></i> Move to Cart
                </button>
                <a href="product-details.html?id=${p.id}" class="sz-btn-view">View Details</a>
              </div>
            </div>
          </article>
        </div>`;
      })
      .join('');
  }

  window.SZWishlist = {
    loadWishlist,
    has,
    toggle,
    remove,
    moveToCart,
    updateBadges,
    syncHeartButtons,
    renderWishlistPage
  };

  document.addEventListener('DOMContentLoaded', () => {
    updateBadges();
    renderWishlistPage();
    syncHeartButtons();
  });
})();
