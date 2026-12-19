/* =====================================================================
   SPORTS ZONE — Core UI, Shared Renderers, Product Details & Preferences
   ===================================================================== */

(function () {
  const PREF_KEY = 'sz_ui_prefs_v2';
  const DEMO_USER_KEY = 'sz_demo_user_v2';

  function toast(message, variant = 'lime') {
    let stack = document.getElementById('szToastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'szToastStack';
      stack.className = 'sz-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = `sz-toast ${variant === 'orange' ? 'sz-toast-orange' : ''}`;
    el.innerHTML = `<i class="fa-solid ${variant === 'orange' ? 'fa-circle-info text-orange' : 'fa-circle-check text-lime'}"></i><span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.4;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
    if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) html += '<i class="fa-regular fa-star"></i>';
    return html;
  }

  function createProductCard(product, colClass = 'col-sm-6 col-lg-3') {
    const discount = window.SZ_GET_DISCOUNT(product);
    const isWished = window.SZWishlist && window.SZWishlist.has(product.id);
    const stockClass =
      product.stockStatus === 'In Stock'
        ? 'in-stock'
        : product.stockStatus === 'Low Stock'
        ? 'low-stock'
        : 'out-of-stock';

    return `
      <div class="${colClass}">
        <article class="sz-product-card">
          <div class="sz-product-media">
            <div class="sz-product-badges">
              ${discount ? `<span class="sz-discount-badge">-${discount}%</span>` : ''}
              ${product.badge ? `<span class="sz-tag-badge">${product.badge}</span>` : ''}
            </div>
            <button type="button" class="sz-wish-btn ${isWished ? 'active' : ''}" data-wish-btn="${product.id}" onclick="SZWishlist.toggle(${product.id})" aria-label="Toggle wishlist for ${product.name}" aria-pressed="${isWished ? 'true' : 'false'}">
              <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <a href="product-details.html?id=${product.id}">
              <img src="${product.images[0]}" alt="${product.name} - ${product.brand} ${product.category}" loading="lazy">
            </a>
          </div>
          <div class="sz-product-body">
            <div class="sz-product-top">
              <span class="sz-product-brand">${product.brand}</span>
              <span class="sz-stock-pill ${stockClass}">
                <span class="sz-stock-dot"></span>${product.stockStatus}
              </span>
            </div>
            <h3 class="sz-product-title">
              <a href="product-details.html?id=${product.id}">${product.name}</a>
            </h3>
            <div class="sz-rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviewCount} reviews">
              ${renderStars(product.rating)}
              <span>${product.rating} (${product.reviewCount})</span>
            </div>
            <div class="sz-price-row">
              <span class="sz-price">${window.SZ_FORMAT_INR(product.price)}</span>
              ${product.originalPrice > product.price ? `<span class="sz-mrp">${window.SZ_FORMAT_INR(product.originalPrice)}</span>` : ''}
            </div>
            <div class="sz-product-actions">
              <button type="button" class="sz-btn-add" onclick="SZCart.addItem(${product.id}, 1)" ${product.stock <= 0 ? 'disabled' : ''}>
                <i class="fa-solid fa-cart-plus"></i> Add to Cart
              </button>
              <a href="product-details.html?id=${product.id}" class="sz-btn-view" title="View Details" aria-label="View details for ${product.name}">
                <i class="fa-regular fa-eye"></i>
              </a>
            </div>
          </div>
        </article>
      </div>`;
  }

  function renderCategoryCard(cat, colClass = 'col-6 col-md-4 col-lg-3') {
    const count = (window.SZ_PRODUCTS || []).filter((p) => p.categorySlug === cat.slug).length;
    return `
      <div class="${colClass}">
        <a href="shop.html?category=${cat.slug}" class="sz-cat-card">
          <img src="${cat.image}" alt="${cat.name} sports equipment category" loading="lazy">
          <div class="sz-cat-overlay">
            <span class="sz-cat-label">${cat.name}</span>
            <div class="sz-cat-meta">
              <span>${count} ${count === 1 ? 'Product' : 'Products'}</span>
              <span class="sz-cat-arrow"><i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </div>
        </a>
      </div>`;
  }

  function initHomepageSections() {
    const catGrid = document.getElementById('homeCategoriesGrid');
    if (catGrid && window.SZ_CATEGORIES) {
      catGrid.innerHTML = window.SZ_CATEGORIES.map((c) => renderCategoryCard(c, 'col-6 col-md-4 col-lg-3 col-xl-2')).join('');
    }
    const allCatPage = document.getElementById('allCategoriesGrid');
    if (allCatPage && window.SZ_CATEGORIES) {
      allCatPage.innerHTML = window.SZ_CATEGORIES.map((cat) => {
        const count = (window.SZ_PRODUCTS || []).filter((p) => p.categorySlug === cat.slug).length;
        return `
          <div class="col-sm-6 col-lg-4">
            <a href="shop.html?category=${cat.slug}" class="sz-cat-card h-100" style="aspect-ratio:16/10">
              <img src="${cat.image}" alt="${cat.name} gear collection" loading="lazy">
              <div class="sz-cat-overlay">
                <span class="sz-cat-label"><i class="${cat.icon} text-lime me-2 fs-5"></i>${cat.name}</span>
                <p class="small text-white-50 mb-2">${cat.tagline}</p>
                <div class="sz-cat-meta">
                  <span>Explore ${count} ${count === 1 ? 'Item' : 'Items'}</span>
                  <span class="sz-cat-arrow"><i class="fa-solid fa-arrow-right"></i></span>
                </div>
              </div>
            </a>
          </div>`;
      }).join('');
    }
    const trendingGrid = document.getElementById('trendingProductsGrid');
    if (trendingGrid && window.SZ_PRODUCTS) {
      trendingGrid.innerHTML = window.SZ_PRODUCTS.filter((p) => p.trending).slice(0, 4).map((p) => createProductCard(p)).join('');
    }
    const bestGrid = document.getElementById('bestSellersGrid');
    if (bestGrid && window.SZ_PRODUCTS) {
      bestGrid.innerHTML = window.SZ_PRODUCTS.filter((p) => p.bestSeller).slice(0, 4).map((p) => createProductCard(p)).join('');
    }
    const newGrid = document.getElementById('newArrivalsGrid');
    if (newGrid && window.SZ_PRODUCTS) {
      newGrid.innerHTML = window.SZ_PRODUCTS.filter((p) => p.newArrival).slice(0, 4).map((p) => createProductCard(p)).join('');
    }
    const offersGrid = document.getElementById('specialOffersGrid');
    if (offersGrid && window.SZ_PRODUCTS) {
      offersGrid.innerHTML = window.SZ_PRODUCTS
        .slice()
        .sort((a, b) => window.SZ_GET_DISCOUNT(b) - window.SZ_GET_DISCOUNT(a))
        .slice(0, 4)
        .map((p) => createProductCard(p))
        .join('');
    }
  }

  function initProductDetailsPage() {
    const root = document.getElementById('productDetailsRoot');
    if (!root || !window.SZ_PRODUCTS) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id')) || 1;
    const product = window.SZ_PRODUCTS.find((p) => p.id === id) || window.SZ_PRODUCTS[0];
    const discount = window.SZ_GET_DISCOUNT(product);

    document.title = `${product.name} | SPORTS ZONE`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `${product.shortDescription} Compare specs, sizing, and athlete reviews at Sports Zone.`);

    const breadCurrent = document.getElementById('pdBreadcrumbName');
    const breadCat = document.getElementById('pdBreadcrumbCat');
    if (breadCurrent) breadCurrent.textContent = product.name;
    if (breadCat) {
      breadCat.textContent = product.category;
      breadCat.href = `shop.html?category=${product.categorySlug}`;
    }

    let selectedSize = product.sizes[0] || 'Standard';
    let selectedColor = product.colors[0] || 'Default';
    let qty = 1;

    const specsRows = Object.entries(product.specifications || {})
      .map(([k, v]) => `<tr><th class="bg-light-grey w-40">${k}</th><td>${v}</td></tr>`)
      .join('');

    const reviewsHtml = (product.reviews || [])
      .map(
        (r) => `
      <div class="p-3 bg-light-grey rounded-3 mb-3 border">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <strong>${r.author}</strong>
          <span class="small text-muted">${r.date}</span>
        </div>
        <div class="sz-rating mb-2">${renderStars(r.rating)} <span class="small text-success fw-bold">Verified Sample Review</span></div>
        <p class="mb-0 small">${r.comment}</p>
      </div>`
      )
      .join('');

    const faqHtml = (product.faqs || [])
      .map(
        (f, i) => `
      <div class="accordion-item">
        <h3 class="accordion-header">
          <button class="accordion-button ${i === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#pdFaq${i}">
            ${f.q}
          </button>
        </h3>
        <div id="pdFaq${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}">
          <div class="accordion-body small">${f.a}</div>
        </div>
      </div>`
      )
      .join('');

    root.innerHTML = `
      <div class="row g-4 g-lg-5">
        <div class="col-lg-6">
          <div class="sz-gallery-main mb-3">
            <img id="pdMainImage" src="${product.images[0]}" alt="${product.name}">
          </div>
          <div class="d-flex gap-2 flex-wrap">
            ${product.images
              .map(
                (src, idx) => `
              <button type="button" class="sz-thumb ${idx === 0 ? 'active' : ''}" data-thumb-src="${src}" aria-label="View image ${idx + 1}">
                <img src="${src}" alt="${product.name} angle ${idx + 1}" loading="lazy">
              </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="col-lg-6">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span class="badge bg-midnight text-lime text-uppercase px-3 py-2">${product.brand}</span>
            ${product.badge ? `<span class="sz-discount-badge">${product.badge}</span>` : ''}
            <span class="sz-stock-pill ${product.stockStatus === 'In Stock' ? 'in-stock' : 'low-stock'}">
              <span class="sz-stock-dot"></span>${product.stockStatus} (${product.stock} left)
            </span>
          </div>

          <h1 class="display-5 text-uppercase mb-2">${product.name}</h1>

          <div class="d-flex align-items-center gap-3 mb-3">
            <div class="sz-rating mb-0">${renderStars(product.rating)} <span>${product.rating} / 5 (${product.reviewCount} reviews)</span></div>
            <span class="small text-muted">SKU: ${product.sku}</span>
          </div>

          <div class="d-flex align-items-baseline gap-3 mb-3 p-3 bg-light-grey rounded-3 border">
            <span class="font-display display-5 fw-bold text-midnight mb-0">${window.SZ_FORMAT_INR(product.price)}</span>
            <span class="fs-5 text-muted text-decoration-line-through">${window.SZ_FORMAT_INR(product.originalPrice)}</span>
            ${discount ? `<span class="badge bg-danger fs-6">Save ${discount}%</span>` : ''}
          </div>

          <p class="text-muted mb-4">${product.description}</p>

          <div class="mb-3">
            <label class="form-label fw-bold small text-uppercase">Size: <span id="pdSelectedSize" class="text-orange">${selectedSize}</span></label>
            <div class="d-flex flex-wrap gap-2">
              ${product.sizes
                .map(
                  (s, i) => `<button type="button" class="sz-size-chip ${i === 0 ? 'active' : ''}" data-pd-size="${s}">${s}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-bold small text-uppercase">Color: <span id="pdSelectedColor" class="text-orange">${selectedColor}</span></label>
            <div class="d-flex flex-wrap align-items-center gap-2">
              ${product.colors
                .map((c, i) => {
                  const hex = (window.SZ_COLOR_MAP && window.SZ_COLOR_MAP[c]) || '#101820';
                  return `<button type="button" class="sz-color-dot ${i === 0 ? 'active' : ''}" style="background:${hex}" data-pd-color="${c}" title="${c}" aria-label="Select color ${c}"></button>`;
                })
                .join('')}
            </div>
          </div>

          <div class="d-flex flex-wrap align-items-center gap-3 mb-4">
            <div class="sz-qty-stepper">
              <button type="button" id="pdQtyMinus" aria-label="Decrease quantity">-</button>
              <input type="text" id="pdQtyInput" value="1" readonly aria-label="Selected quantity">
              <button type="button" id="pdQtyPlus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn-sz-lime flex-grow-1" id="pdAddToCartBtn">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
            <button type="button" class="btn-sz-orange" id="pdBuyNowBtn">
              <i class="fa-solid fa-bolt"></i> Buy Now
            </button>
            <button type="button" class="sz-icon-btn bg-white text-dark border" data-wish-btn="${product.id}" onclick="SZWishlist.toggle(${product.id})" aria-label="Save to wishlist">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>

          <div class="row g-2 small text-muted border-top pt-3">
            <div class="col-6"><i class="fa-solid fa-truck-fast text-orange me-2"></i>Free shipping above ₹999</div>
            <div class="col-6"><i class="fa-solid fa-rotate-left text-orange me-2"></i>7-day easy demo return policy</div>
            <div class="col-6"><i class="fa-solid fa-shield-halved text-orange me-2"></i>Quality checked athletic gear</div>
            <div class="col-6"><i class="fa-solid fa-circle-info text-orange me-2"></i>Sample frontend product showcase</div>
          </div>
        </div>
      </div>

      <div class="mt-5 pt-3 border-top">
        <ul class="nav nav-tabs sz-nav-tabs mb-4" role="tablist">
          <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tabSpecs" type="button">Specifications</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabReviews" type="button">Reviews (${(product.reviews || []).length})</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabFaqs" type="button">Product FAQs</button></li>
        </ul>
        <div class="tab-content">
          <div class="tab-pane fade show active" id="tabSpecs">
            <div class="table-responsive">
              <table class="table table-bordered align-middle mb-0">${specsRows}</table>
            </div>
          </div>
          <div class="tab-pane fade" id="tabReviews">
            ${reviewsHtml}
            <p class="small text-muted mb-0"><i class="fa-solid fa-circle-info me-1"></i> Displayed reviews are illustrative sample entries for this static frontend demo.</p>
          </div>
          <div class="tab-pane fade" id="tabFaqs">
            <div class="accordion sz-accordion" id="pdFaqAccordion">${faqHtml}</div>
          </div>
        </div>
      </div>`;

    // Bind gallery thumbs
    root.querySelectorAll('[data-thumb-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('pdMainImage').src = btn.getAttribute('data-thumb-src');
        root.querySelectorAll('[data-thumb-src]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Bind sizes
    root.querySelectorAll('[data-pd-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.getAttribute('data-pd-size');
        document.getElementById('pdSelectedSize').textContent = selectedSize;
        root.querySelectorAll('[data-pd-size]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Bind colors
    root.querySelectorAll('[data-pd-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.getAttribute('data-pd-color');
        document.getElementById('pdSelectedColor').textContent = selectedColor;
        root.querySelectorAll('[data-pd-color]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Qty stepper
    document.getElementById('pdQtyMinus').addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      document.getElementById('pdQtyInput').value = qty;
    });
    document.getElementById('pdQtyPlus').addEventListener('click', () => {
      qty = Math.min(20, qty + 1);
      document.getElementById('pdQtyInput').value = qty;
    });

    // Cart / Buy Now
    document.getElementById('pdAddToCartBtn').addEventListener('click', () => {
      window.SZCart.addItem(product.id, qty, selectedSize, selectedColor);
    });
    document.getElementById('pdBuyNowBtn').addEventListener('click', () => {
      window.SZCart.addItem(product.id, qty, selectedSize, selectedColor);
      window.location.href = 'checkout.html';
    });

    if (window.SZWishlist) window.SZWishlist.syncHeartButtons();

    // Related products
    const relatedEl = document.getElementById('relatedProductsGrid');
    if (relatedEl) {
      const sameCat = window.SZ_PRODUCTS.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id);
      const filler = window.SZ_PRODUCTS.filter((p) => p.categorySlug !== product.categorySlug && p.trending);
      const related = [...sameCat, ...filler].slice(0, 4);
      relatedEl.innerHTML = related.map((p) => createProductCard(p)).join('');
    }
  }

  function initHeaderSearch() {
    document.querySelectorAll('.sz-nav-search').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        const q = input ? input.value.trim() : '';
        window.location.href = q ? `shop.html?q=${encodeURIComponent(q)}` : 'shop.html';
      });
    });
  }

  function initActiveNav() {
    const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.sz-navbar .nav-link').forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      link.classList.toggle('active', href === page);
    });
  }

  function initRevealAndBackTop() {
    const backTop = document.getElementById('szBackTop');
    if (backTop) {
      window.addEventListener('scroll', () => {
        backTop.classList.toggle('visible', window.scrollY > 420);
      });
      backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const els = document.querySelectorAll('.sz-reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add('in-view'));
    }
  }

  function initNewsletterForms() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          toast('Please enter a valid email address.', 'orange');
          return;
        }
        emailInput.value = '';
        toast('Thanks for subscribing! (Demo newsletter signup recorded locally.)');
      });
    });
  }

  function loadPrefs() {
    try {
      return JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function applyCompactPreference() {
    const prefs = loadPrefs();
    document.body.classList.toggle('sz-compact-grid', !!prefs.compactGrid);
  }

  function toggleCompactGrid() {
    const prefs = loadPrefs();
    prefs.compactGrid = !prefs.compactGrid;
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    applyCompactPreference();
    toast(prefs.compactGrid ? 'Compact card view enabled.' : 'Standard card view enabled.');
  }

  function initDemoAuthIndicator() {
    try {
      const user = JSON.parse(localStorage.getItem(DEMO_USER_KEY) || 'null');
      const statusBadge = document.getElementById('demoUserNavLabel');
      if (statusBadge && user && user.name) {
        statusBadge.title = `Demo session: ${user.name}`;
      }
    } catch {
      // Ignore parse issues
    }
  }

  function copyCoupon(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    toast(`Coupon "${code}" copied! Apply it in your cart.`);
  }

  window.SZUI = {
    toast,
    renderStars,
    createProductCard,
    renderCategoryCard,
    toggleCompactGrid,
    copyCoupon,
    DEMO_USER_KEY
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyCompactPreference();
    initActiveNav();
    initHeaderSearch();
    initHomepageSections();
    initProductDetailsPage();
    initRevealAndBackTop();
    initNewsletterForms();
    initDemoAuthIndicator();
  });
})();
