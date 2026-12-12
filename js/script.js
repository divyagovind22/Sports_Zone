/**
 * SPORTS ZONE - Main UI & Page Controller
 * Handles navigation, modals, search & filtering, category switching,
 * product rendering, forms, checkout validation, and scroll animations.
 */

(function (window, document) {
  const USER_KEY = "sz_user_session";

  /* ------------------------------------------------------------------------
     Shared Modals Injection (Quick View, Login/Register, Support Policies)
     ------------------------------------------------------------------------ */
  function injectSharedModals() {
    if (!document.getElementById("quickViewModal")) {
      const qv = document.createElement("div");
      qv.innerHTML = `
        <div class="modal fade" id="quickViewModal" tabindex="-1" aria-labelledby="qvTitle" aria-hidden="true">
          <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div class="modal-header bg-dark-navy text-white border-0">
                <h5 class="modal-title text-white" id="qvTitle">Product Quick View</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-4" id="quickViewBody"></div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(qv.firstElementChild);
    }

    if (!document.getElementById("authModal")) {
      const auth = document.createElement("div");
      auth.innerHTML = `
        <div class="modal fade" id="authModal" tabindex="-1" aria-labelledby="authModalLabel" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div class="modal-header bg-dark-navy text-white border-0">
                <h5 class="modal-title text-white" id="authModalLabel">
                  <i class="fa-solid fa-user-shield text-neon-green me-2"></i>Sports Zone Account
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-4">
                <ul class="nav nav-pills nav-fill mb-3 bg-light-green p-1 rounded-pill" role="tablist">
                  <li class="nav-item" role="presentation">
                    <button class="nav-link active rounded-pill fw-semibold" id="login-tab" data-bs-toggle="pill" data-bs-target="#loginPane" type="button" role="tab">Login</button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button class="nav-link rounded-pill fw-semibold" id="register-tab" data-bs-toggle="pill" data-bs-target="#registerPane" type="button" role="tab">Register</button>
                  </li>
                </ul>
                <div id="authFeedback"></div>
                <div class="tab-content">
                  <div class="tab-pane fade show active" id="loginPane" role="tabpanel">
                    <form id="loginForm" novalidate>
                      <div class="mb-3">
                        <label class="form-label fw-semibold" for="loginEmail">Email Address</label>
                        <input type="email" class="form-control" id="loginEmail" placeholder="athlete@example.com" required>
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold" for="loginPassword">Password</label>
                        <input type="password" class="form-control" id="loginPassword" placeholder="Minimum 6 characters" minlength="6" required>
                      </div>
                      <button type="submit" class="btn btn-sz-primary w-100">Login to Sports Zone</button>
                    </form>
                  </div>
                  <div class="tab-pane fade" id="registerPane" role="tabpanel">
                    <form id="registerForm" novalidate>
                      <div class="mb-3">
                        <label class="form-label fw-semibold" for="regName">Full Name</label>
                        <input type="text" class="form-control" id="regName" placeholder="Your full name" required>
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold" for="regEmail">Email Address</label>
                        <input type="email" class="form-control" id="regEmail" placeholder="athlete@example.com" required>
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold" for="regPassword">Create Password</label>
                        <input type="password" class="form-control" id="regPassword" placeholder="Minimum 6 characters" minlength="6" required>
                      </div>
                      <button type="submit" class="btn btn-sz-primary w-100">Create Account</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(auth.firstElementChild);
    }

    if (!document.getElementById("policyModal")) {
      const pm = document.createElement("div");
      pm.innerHTML = `
        <div class="modal fade" id="policyModal" tabindex="-1" aria-labelledby="policyModalTitle" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div class="modal-header bg-dark-navy text-white border-0">
                <h5 class="modal-title text-white" id="policyModalTitle">Customer Support</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-4" id="policyModalBody"></div>
              <div class="modal-footer border-0">
                <button type="button" class="btn btn-sz-dark btn-sm" data-bs-dismiss="modal">Close</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(pm.firstElementChild);
    }
  }

  /* ------------------------------------------------------------------------
     Navbar, Search Bar, User Session & Back-to-Top
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navbar = document.getElementById("mainNavbar");
    if (navbar) {
      const onScroll = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Active link highlighting
    const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll("#mainNavbar .nav-link[data-page]").forEach((link) => {
      const target = link.getAttribute("data-page").toLowerCase();
      link.classList.toggle("active", target === currentFile);
    });

    // Top navbar search form
    const navSearchForm = document.getElementById("navSearchForm");
    const navSearchInput = document.getElementById("navSearchInput");
    if (navSearchForm && navSearchInput) {
      navSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = navSearchInput.value.trim();
        const shopSearch = document.getElementById("shopSearchInput");
        const homeSearch = document.getElementById("homeSearchInput");

        if (shopSearch) {
          shopSearch.value = query;
          shopSearch.dispatchEvent(new Event("input"));
          shopSearch.scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (homeSearch) {
          homeSearch.value = query;
          homeSearch.dispatchEvent(new Event("input"));
          const fp = document.getElementById("featured-products");
          if (fp) fp.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = `shop.html?q=${encodeURIComponent(query)}`;
        }
      });
    }

    // Back to top button
    let backBtn = document.getElementById("backToTopBtn");
    if (!backBtn) {
      backBtn = document.createElement("button");
      backBtn.id = "backToTopBtn";
      backBtn.className = "sz-back-to-top";
      backBtn.setAttribute("aria-label", "Back to top");
      backBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(backBtn);
    }
    window.addEventListener("scroll", () => {
      backBtn.classList.toggle("show", window.scrollY > 360);
    }, { passive: true });
    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initAuthSystem() {
    const authBtn = document.getElementById("navAuthBtn");
    const updateAuthBtn = () => {
      if (!authBtn) return;
      try {
        const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
        if (user && user.name) {
          authBtn.innerHTML = `<i class="fa-solid fa-user-check me-1"></i> ${user.name.split(" ")[0]} (Logout)`;
          authBtn.setAttribute("data-logged-in", "true");
        } else {
          authBtn.innerHTML = `<i class="fa-regular fa-user me-1"></i> Login / Register`;
          authBtn.removeAttribute("data-logged-in");
        }
      } catch (e) {
        // Ignore storage parse issue
      }
    };

    if (authBtn) {
      updateAuthBtn();
      authBtn.addEventListener("click", () => {
        if (authBtn.getAttribute("data-logged-in") === "true") {
          localStorage.removeItem(USER_KEY);
          updateAuthBtn();
          if (window.SZCart) SZCart.showToast("Signed out successfully.", "info");
        } else if (window.bootstrap) {
          const modal = new bootstrap.Modal(document.getElementById("authModal"));
          modal.show();
        }
      });
    }

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const feedback = document.getElementById("authFeedback");

    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
          feedback.innerHTML = '<div class="alert alert-danger py-2 small">Please enter a valid email and a password of at least 6 characters.</div>';
          return;
        }
        const displayName = email.split("@")[0].replace(/[^a-zA-Z0-9]/g, " ");
        localStorage.setItem(USER_KEY, JSON.stringify({ name: displayName, email }));
        updateAuthBtn();
        feedback.innerHTML = "";
        bootstrap.Modal.getInstance(document.getElementById("authModal")).hide();
        if (window.SZCart) SZCart.showToast(`Welcome back, <strong>${displayName}</strong>!`);
      });
    }

    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value.trim();
        if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
          feedback.innerHTML = '<div class="alert alert-danger py-2 small">Please complete all fields with a valid email and 6+ character password.</div>';
          return;
        }
        localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
        updateAuthBtn();
        feedback.innerHTML = "";
        bootstrap.Modal.getInstance(document.getElementById("authModal")).hide();
        if (window.SZCart) SZCart.showToast(`Account created! Welcome, <strong>${name}</strong>!`);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Support Policy Modal (Footer Links)
     ------------------------------------------------------------------------ */
  function initPolicyLinks() {
    const contentMap = {
      faq: {
        title: "Frequently Asked Questions",
        body: `
          <div class="mb-3"><strong>1. How long does delivery take?</strong><br>Orders are dispatched within 24 hours and delivered across India in 2–5 business days.</div>
          <div class="mb-3"><strong>2. Are all products genuine sports equipment?</strong><br>Yes, every item is quality-checked and backed by manufacturer warranty.</div>
          <div><strong>3. How does Free Shipping work?</strong><br>Enjoy free standard delivery on all orders above ₹999. Orders up to ₹999 carry a flat ₹79 shipping fee.</div>
        `
      },
      shipping: {
        title: "Shipping Policy",
        body: `
          <p><strong>Free Delivery:</strong> Orders above ₹999 qualify for complimentary doorstep shipping across serviceable PIN codes.</p>
          <p><strong>Standard Fee:</strong> A flat ₹79 shipping charge applies to orders of ₹999 or below.</p>
          <p class="mb-0"><strong>Dispatch Time:</strong> In-stock sports gear ships within 1 business day with tracking updates via email and SMS.</p>
        `
      },
      returns: {
        title: "7-Day Easy Return Policy",
        body: `
          <p><strong>Hassle-Free Returns:</strong> Return unused equipment in original packaging within 7 days of delivery.</p>
          <p><strong>Size Exchanges:</strong> Footwear and apparel can be exchanged free of charge for a different size subject to stock availability.</p>
          <p class="mb-0"><strong>Support:</strong> Reach out via our <a href="contact.html">Contact page</a> with your Order ID to initiate a pickup.</p>
        `
      },
      privacy: {
        title: "Privacy Policy",
        body: `
          <p>Sports Zone respects your privacy. Your cart, wishlist, and checkout preferences in this web application are stored locally in your browser via <code>localStorage</code>.</p>
          <p class="mb-0">We never sell or share customer contact information with unauthorized third parties.</p>
        `
      }
    };

    document.querySelectorAll("[data-policy]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const key = link.getAttribute("data-policy");
        const entry = contentMap[key];
        if (!entry) return;
        document.getElementById("policyModalTitle").textContent = entry.title;
        document.getElementById("policyModalBody").innerHTML = entry.body;
        new bootstrap.Modal(document.getElementById("policyModal")).show();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Product Card Renderer & Quick View
     ------------------------------------------------------------------------ */
  function createProductCard(product, colClass = "col-sm-6 col-lg-4 col-xl-3") {
    const discount = getDiscountPercent(product.originalPrice, product.price);
    const wishlisted = window.SZCart && SZCart.isInWishlist(product.id);

    return `
      <div class="${colClass}">
        <div class="sz-product-card h-100">
          <div class="sz-product-img-wrap">
            <a href="product-details.html?id=${product.id}">
              <img src="${product.image}" alt="${product.name} - ${product.category}" loading="lazy">
            </a>
            <div class="sz-product-badges">
              ${discount > 0 ? `<span class="sz-badge-discount">-${discount}% OFF</span>` : ""}
              ${product.isNew ? `<span class="sz-badge-new">NEW</span>` : ""}
            </div>
            <div class="sz-product-actions">
              <button type="button" class="sz-action-circle btn-wishlist-toggle ${wishlisted ? "wishlisted" : ""}" data-id="${product.id}" onclick="SZCart.toggleWishlist(${product.id})" title="Wishlist" aria-label="Toggle wishlist">
                <i class="${wishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
              </button>
              <button type="button" class="sz-action-circle" onclick="SZApp.openQuickView(${product.id})" title="Quick View" aria-label="Quick view ${product.name}">
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
          </div>
          <div class="sz-product-body">
            <div class="sz-product-category">${product.category}</div>
            <h3 class="sz-product-title">
              <a href="product-details.html?id=${product.id}">${product.name}</a>
            </h3>
            <div class="sz-rating" aria-label="Rated ${product.rating} out of 5">
              ${renderStars(product.rating)}
              <span>(${product.rating})</span>
            </div>
            <div class="sz-price-row">
              <span class="sz-price-current">${formatINR(product.price)}</span>
              <span class="sz-price-old">${formatINR(product.originalPrice)}</span>
            </div>
            <div class="d-grid gap-2">
              <button type="button" class="btn btn-sz-primary btn-sm" onclick="SZCart.addToCart(${product.id}, 1)">
                <i class="fa-solid fa-cart-plus me-2"></i>Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const discount = getDiscountPercent(product.originalPrice, product.price);
    const body = document.getElementById("quickViewBody");
    document.getElementById("qvTitle").textContent = product.name;

    body.innerHTML = `
      <div class="row g-4 align-items-center">
        <div class="col-md-5">
          <img src="${product.image}" alt="${product.name}" class="img-fluid rounded-4 bg-light-green w-100" style="aspect-ratio:1/1;object-fit:cover;">
        </div>
        <div class="col-md-7">
          <span class="badge bg-success-subtle text-success mb-2">${product.category}</span>
          ${product.isNew ? '<span class="badge bg-warning text-dark ms-1 mb-2">NEW ARRIVAL</span>' : ""}
          <h3 class="mb-2">${product.name}</h3>
          <div class="sz-rating mb-2">
            ${renderStars(product.rating)}
            <span>(${product.rating} • ${product.reviews} reviews)</span>
          </div>
          <div class="d-flex align-items-baseline gap-2 mb-3">
            <span class="fs-3 fw-bold text-primary-green">${formatINR(product.price)}</span>
            <span class="text-muted text-decoration-line-through">${formatINR(product.originalPrice)}</span>
            ${discount > 0 ? `<span class="badge bg-success">${discount}% OFF</span>` : ""}
          </div>
          <p class="text-muted mb-3">${product.description}</p>
          <ul class="list-unstyled small mb-4">
            ${product.specs.map((s) => `<li class="mb-1"><i class="fa-solid fa-check text-primary-green me-2"></i>${s}</li>`).join("")}
          </ul>
          <div class="d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-sz-primary flex-grow-1" onclick="SZCart.addToCart(${product.id}, 1)">
              <i class="fa-solid fa-cart-plus me-2"></i>Add to Cart
            </button>
            <button type="button" class="btn btn-outline-danger rounded-pill px-3 btn-wishlist-toggle ${SZCart.isInWishlist(product.id) ? "wishlisted" : ""}" data-id="${product.id}" onclick="SZCart.toggleWishlist(${product.id})">
              <i class="${SZCart.isInWishlist(product.id) ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
            <a href="product-details.html?id=${product.id}" class="btn btn-sz-dark">Full Details</a>
          </div>
        </div>
      </div>
    `;

    new bootstrap.Modal(document.getElementById("quickViewModal")).show();
  }

  /* ------------------------------------------------------------------------
     Filtering & Sorting Engine (Shared between index.html & shop.html)
     ------------------------------------------------------------------------ */
  function filterAndSortProducts({ query, category, priceRange, sortBy, offerOnly }) {
    const q = (query || "").trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      if (offerOnly && !p.onOffer) return false;
      if (category && category !== "all" && p.category.toLowerCase() !== category.toLowerCase()) {
        return false;
      }
      if (q) {
        const matchName = p.name.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        const matchDesc = p.shortDesc.toLowerCase().includes(q);
        if (!matchName && !matchCat && !matchDesc) return false;
      }
      if (priceRange && priceRange !== "all") {
        const [minStr, maxStr] = priceRange.split("-");
        const min = Number(minStr) || 0;
        const max = Number(maxStr) || Infinity;
        if (p.price < min || p.price > max) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }

  /* ------------------------------------------------------------------------
     Home Page (index.html) Initialization
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const categoriesGrid = document.getElementById("categoriesGrid");
    const featuredGrid = document.getElementById("featuredProductsGrid");
    const newArrivalsGrid = document.getElementById("newArrivalsGrid");
    const testimonialsGrid = document.getElementById("testimonialsGrid");

    if (!categoriesGrid && !featuredGrid) return;

    const searchInput = document.getElementById("homeSearchInput");
    const categorySelect = document.getElementById("homeCategoryFilter");
    const priceSelect = document.getElementById("homePriceFilter");
    const sortSelect = document.getElementById("homeSortFilter");
    const clearBtn = document.getElementById("homeClearFilters");
    const activeChip = document.getElementById("homeActiveCategoryChip");

    // Populate category dropdown
    if (categorySelect) {
      SPORTS_CATEGORIES.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat.name;
        opt.textContent = cat.name;
        categorySelect.appendChild(opt);
      });
    }

    // Render 8 Sports Categories
    if (categoriesGrid) {
      categoriesGrid.innerHTML = SPORTS_CATEGORIES.map(
        (cat) => `
        <div class="col-6 col-md-4 col-lg-3 reveal revealed">
          <div class="sz-category-card" data-category="${cat.name}" role="button" tabindex="0" aria-label="Explore ${cat.name} equipment">
            <img src="${cat.image}" alt="${cat.name} equipment" loading="lazy">
            <div class="sz-category-overlay">
              <h3>${cat.name}</h3>
              <button type="button" class="sz-category-btn">
                Explore <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      `
      ).join("");

      categoriesGrid.querySelectorAll(".sz-category-card").forEach((card) => {
        const activateCategory = () => {
          const catName = card.getAttribute("data-category");
          if (categorySelect) categorySelect.value = catName;
          categoriesGrid.querySelectorAll(".sz-category-card").forEach((c) => c.classList.remove("active"));
          card.classList.add("active");
          renderHomeProducts(true);
          const targetSection = document.getElementById("featured-products");
          if (targetSection) targetSection.scrollIntoView({ behavior: "smooth" });
        };
        card.addEventListener("click", activateCategory);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activateCategory();
          }
        });
      });
    }

    function renderHomeProducts(isCategoryTriggered = false) {
      if (!featuredGrid) return;
      const query = searchInput ? searchInput.value : "";
      const category = categorySelect ? categorySelect.value : "all";
      const priceRange = priceSelect ? priceSelect.value : "all";
      const sortBy = sortSelect ? sortSelect.value : "popularity";

      const hasActiveFilters = query.trim() !== "" || category !== "all" || priceRange !== "all" || sortBy !== "popularity";

      // If no filters are active, show the 8 core featured products; if filtered, search across full catalog
      let items = filterAndSortProducts({ query, category, priceRange, sortBy, offerOnly: false });
      if (!hasActiveFilters && !isCategoryTriggered) {
        const featuredOnly = items.filter((p) => p.featured);
        if (featuredOnly.length >= 8) items = featuredOnly;
      }

      if (activeChip) {
        if (category !== "all") {
          activeChip.innerHTML = `
            <span class="sz-active-filter-chip">
              <i class="fa-solid fa-filter"></i> Category: <strong>${category}</strong>
              <button type="button" class="btn-close btn-close-sm ms-1" aria-label="Clear category" id="clearCategoryChipBtn"></button>
            </span>
            <a href="shop.html?category=${encodeURIComponent(category)}" class="btn btn-sm btn-outline-success rounded-pill ms-2">
              Open in Shop <i class="fa-solid fa-up-right-from-square ms-1"></i>
            </a>
          `;
          document.getElementById("clearCategoryChipBtn").addEventListener("click", resetHomeFilters);
        } else {
          activeChip.innerHTML = "";
        }
      }

      if (items.length === 0) {
        featuredGrid.innerHTML = `
          <div class="col-12">
            <div class="text-center py-5 bg-light-green rounded-4 border">
              <i class="fa-solid fa-magnifying-glass fa-2x text-primary-green mb-3"></i>
              <h4>No products found</h4>
              <p class="text-muted mb-3">Try adjusting your search keywords, category, or price range.</p>
              <button type="button" class="btn btn-sz-primary btn-sm" id="noResultResetBtn">Clear All Filters</button>
            </div>
          </div>
        `;
        document.getElementById("noResultResetBtn").addEventListener("click", resetHomeFilters);
        return;
      }

      featuredGrid.innerHTML = items.map((p) => createProductCard(p)).join("");
    }

    function resetHomeFilters() {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "all";
      if (priceSelect) priceSelect.value = "all";
      if (sortSelect) sortSelect.value = "popularity";
      if (categoriesGrid) {
        categoriesGrid.querySelectorAll(".sz-category-card").forEach((c) => c.classList.remove("active"));
      }
      renderHomeProducts(false);
    }

    if (searchInput) searchInput.addEventListener("input", () => renderHomeProducts(false));
    if (categorySelect) {
      categorySelect.addEventListener("change", () => {
        if (categoriesGrid) {
          categoriesGrid.querySelectorAll(".sz-category-card").forEach((c) => {
            c.classList.toggle("active", c.getAttribute("data-category") === categorySelect.value);
          });
        }
        renderHomeProducts(categorySelect.value !== "all");
      });
    }
    if (priceSelect) priceSelect.addEventListener("change", () => renderHomeProducts(false));
    if (sortSelect) sortSelect.addEventListener("change", () => renderHomeProducts(false));
    if (clearBtn) clearBtn.addEventListener("click", resetHomeFilters);

    renderHomeProducts(false);

    // Render New Arrivals
    if (newArrivalsGrid) {
      const arrivals = PRODUCTS.filter((p) => p.isNew);
      newArrivalsGrid.innerHTML = arrivals.map((p) => createProductCard(p)).join("");
    }

    // Render Testimonials
    if (testimonialsGrid && typeof TESTIMONIALS !== "undefined") {
      testimonialsGrid.innerHTML = TESTIMONIALS.map(
        (t) => `
        <div class="col-md-4 reveal revealed">
          <div class="sz-testimonial-card d-flex flex-column">
            <div class="d-flex align-items-center gap-3 mb-3">
              <img src="${t.image}" alt="${t.name}" class="sz-testimonial-avatar" loading="lazy">
              <div>
                <h5 class="mb-0">${t.name}</h5>
                <small class="text-muted">${t.role}</small>
              </div>
            </div>
            <div class="sz-rating mb-2">${renderStars(t.rating)}</div>
            <p class="text-muted mb-0 flex-grow-1">"${t.quote}"</p>
          </div>
        </div>
      `
      ).join("");
    }
  }

  /* ------------------------------------------------------------------------
     Shop Page (shop.html) Initialization
     ------------------------------------------------------------------------ */
  function initShopPage() {
    const grid = document.getElementById("shopProductsGrid");
    if (!grid) return;

    const searchInput = document.getElementById("shopSearchInput");
    const categorySelect = document.getElementById("shopCategoryFilter");
    const priceSelect = document.getElementById("shopPriceFilter");
    const sortSelect = document.getElementById("shopSortFilter");
    const offerCheck = document.getElementById("shopOfferOnly");
    const clearBtn = document.getElementById("shopClearFilters");
    const countLabel = document.getElementById("shopResultsCount");

    // Populate category options
    SPORTS_CATEGORIES.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.name;
      opt.textContent = cat.name;
      categorySelect.appendChild(opt);
    });

    // Apply URL query parameters
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) searchInput.value = params.get("q");
    if (params.get("category")) categorySelect.value = params.get("category");
    if (params.get("offer") === "true" && offerCheck) offerCheck.checked = true;

    function renderShop() {
      const items = filterAndSortProducts({
        query: searchInput.value,
        category: categorySelect.value,
        priceRange: priceSelect.value,
        sortBy: sortSelect.value,
        offerOnly: offerCheck ? offerCheck.checked : false
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${items.length} of ${PRODUCTS.length} products`;
      }

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="text-center py-5 bg-light-green rounded-4 border">
              <i class="fa-solid fa-box-open fa-3x text-primary-green mb-3 opacity-75"></i>
              <h3>No Matching Products Found</h3>
              <p class="text-muted mb-4">We couldn't find any sports equipment matching your current filters.</p>
              <button type="button" class="btn btn-sz-primary" id="shopEmptyReset">Clear All Filters</button>
            </div>
          </div>
        `;
        document.getElementById("shopEmptyReset").addEventListener("click", resetShop);
        return;
      }

      grid.innerHTML = items.map((p) => createProductCard(p, "col-sm-6 col-lg-4 col-xl-3")).join("");
    }

    function resetShop() {
      searchInput.value = "";
      categorySelect.value = "all";
      priceSelect.value = "all";
      sortSelect.value = "popularity";
      if (offerCheck) offerCheck.checked = false;
      renderShop();
    }

    searchInput.addEventListener("input", renderShop);
    categorySelect.addEventListener("change", renderShop);
    priceSelect.addEventListener("change", renderShop);
    sortSelect.addEventListener("change", renderShop);
    if (offerCheck) offerCheck.addEventListener("change", renderShop);
    if (clearBtn) clearBtn.addEventListener("click", resetShop);

    renderShop();
  }

  /* ------------------------------------------------------------------------
     Product Details Page (product-details.html)
     ------------------------------------------------------------------------ */
  function initProductDetailsPage() {
    const container = document.getElementById("productDetailContainer");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id")) || 1;
    const product = getProductById(id) || PRODUCTS[0];
    const discount = getDiscountPercent(product.originalPrice, product.price);
    let qty = 1;

    document.title = `${product.name} | SPORTS ZONE`;
    const breadcrumbTitle = document.getElementById("pdBreadcrumbName");
    if (breadcrumbTitle) breadcrumbTitle.textContent = product.name;

    container.innerHTML = `
      <div class="row g-5 align-items-start">
        <div class="col-lg-6">
          <div class="bg-light-green rounded-4 p-3 border position-relative overflow-hidden">
            ${discount > 0 ? `<span class="sz-badge-discount position-absolute top-0 start-0 m-3 fs-6">-${discount}% OFF</span>` : ""}
            <img src="${product.image}" alt="${product.name}" class="img-fluid rounded-3 w-100" style="aspect-ratio:1/1;object-fit:cover;">
          </div>
        </div>
        <div class="col-lg-6">
          <div class="d-flex align-items-center gap-2 mb-2">
            <span class="badge bg-success-subtle text-success px-3 py-2 rounded-pill">${product.category}</span>
            ${product.isNew ? '<span class="badge bg-warning text-dark px-3 py-2 rounded-pill">NEW ARRIVAL</span>' : ""}
            <span class="badge bg-light text-dark border px-3 py-2 rounded-pill"><i class="fa-solid fa-check text-success me-1"></i>In Stock</span>
          </div>
          <h1 class="display-5 mb-2">${product.name}</h1>
          <div class="sz-rating mb-3 fs-6">
            ${renderStars(product.rating)}
            <span>${product.rating} / 5 (${product.reviews} verified reviews)</span>
          </div>
          <div class="d-flex align-items-baseline gap-3 mb-3">
            <span class="display-6 fw-bold text-primary-green">${formatINR(product.price)}</span>
            <span class="fs-5 text-muted text-decoration-line-through">${formatINR(product.originalPrice)}</span>
          </div>
          <p class="text-muted fs-6 mb-4">${product.description}</p>
          <div class="card bg-light-green border-0 rounded-4 p-3 mb-4">
            <h5 class="mb-2">Key Specifications</h5>
            <ul class="list-unstyled mb-0">
              ${product.specs.map((s) => `<li class="mb-1"><i class="fa-solid fa-circle-check text-primary-green me-2"></i>${s}</li>`).join("")}
            </ul>
          </div>
          <div class="d-flex flex-wrap align-items-center gap-3 mb-4">
            <div class="sz-qty-control">
              <button type="button" id="pdQtyMinus" aria-label="Decrease quantity">-</button>
              <span id="pdQtyVal">1</span>
              <button type="button" id="pdQtyPlus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-sz-primary flex-grow-1 py-2" id="pdAddToCartBtn">
              <i class="fa-solid fa-cart-plus me-2"></i>Add to Cart
            </button>
            <button type="button" class="btn btn-outline-danger rounded-pill px-3 py-2 btn-wishlist-toggle ${SZCart.isInWishlist(product.id) ? "wishlisted" : ""}" data-id="${product.id}" onclick="SZCart.toggleWishlist(${product.id})" aria-label="Save to wishlist">
              <i class="${SZCart.isInWishlist(product.id) ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
          </div>
          <div class="row g-2 small text-muted border-top pt-3">
            <div class="col-6"><i class="fa-solid fa-truck text-primary-green me-2"></i>Free shipping above ₹999</div>
            <div class="col-6"><i class="fa-solid fa-rotate-left text-primary-green me-2"></i>7-day easy returns</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("pdQtyMinus").addEventListener("click", () => {
      if (qty > 1) {
        qty--;
        document.getElementById("pdQtyVal").textContent = qty;
      }
    });
    document.getElementById("pdQtyPlus").addEventListener("click", () => {
      qty++;
      document.getElementById("pdQtyVal").textContent = qty;
    });
    document.getElementById("pdAddToCartBtn").addEventListener("click", () => {
      SZCart.addToCart(product.id, qty);
    });

    const relatedGrid = document.getElementById("relatedProductsGrid");
    if (relatedGrid) {
      const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map((p) => createProductCard(p)).join("");
    }
  }

  /* ------------------------------------------------------------------------
     Checkout Page (checkout.html)
     ------------------------------------------------------------------------ */
  function initCheckoutPage() {
    const form = document.getElementById("checkoutForm");
    const summaryBox = document.getElementById("checkoutSummaryContainer");
    const confirmationBox = document.getElementById("orderConfirmationBox");
    const checkoutSection = document.getElementById("checkoutFormWrapper");
    if (!form || !summaryBox) return;

    function renderCheckoutSummary() {
      const cart = SZCart.getCart();
      const valid = cart
        .map((entry) => ({ product: getProductById(entry.id), qty: entry.qty }))
        .filter((e) => e.product !== null);

      if (valid.length === 0) {
        summaryBox.innerHTML = `
          <div class="sz-summary-card text-center py-4">
            <i class="fa-solid fa-cart-shopping fa-2x text-primary-green mb-2"></i>
            <h5>Your cart is empty</h5>
            <p class="small text-muted mb-3">Add sports equipment before completing checkout.</p>
            <a href="shop.html" class="btn btn-sz-primary btn-sm">Browse Shop</a>
          </div>
        `;
        return false;
      }

      const totals = SZCart.getCartTotals();
      summaryBox.innerHTML = `
        <div class="sz-summary-card shadow-sm">
          <h4 class="mb-3">ORDER SUMMARY</h4>
          <div class="mb-3">
            ${valid
              .map(
                ({ product, qty }) => `
              <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                <div class="d-flex align-items-center gap-2">
                  <img src="${product.image}" alt="${product.name}" width="44" height="44" class="rounded-2 object-fit-cover">
                  <div>
                    <div class="fw-semibold small">${product.name}</div>
                    <div class="text-muted" style="font-size:0.78rem;">Qty: ${qty} × ${formatINR(product.price)}</div>
                  </div>
                </div>
                <span class="fw-bold small">${formatINR(product.price * qty)}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="d-flex justify-content-between mb-2 small">
            <span class="text-muted">Subtotal</span>
            <span class="fw-semibold">${formatINR(totals.subtotal)}</span>
          </div>
          <div class="d-flex justify-content-between mb-2 small">
            <span class="text-muted">Shipping Charges</span>
            <span class="fw-semibold ${totals.shipping === 0 ? "text-primary-green" : ""}">
              ${totals.shipping === 0 ? "FREE" : formatINR(totals.shipping)}
            </span>
          </div>
          <hr>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold fs-5">Final Total</span>
            <span class="fw-bold fs-4 text-primary-green">${formatINR(totals.total)}</span>
          </div>
        </div>
      `;
      return true;
    }

    renderCheckoutSummary();

    // Payment method toggle notice
    const paymentNotice = document.getElementById("onlinePaymentNotice");
    const placeOrderBtn = document.getElementById("placeOrderBtn");
    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        document.querySelectorAll(".sz-payment-option").forEach((box) => box.classList.remove("active"));
        radio.closest(".sz-payment-option").classList.add("active");
        const isOnline = radio.value === "online";
        if (paymentNotice) paymentNotice.classList.toggle("d-none", !isOnline);
        if (placeOrderBtn) {
          placeOrderBtn.disabled = isOnline;
          placeOrderBtn.textContent = isOnline
            ? "Online Payment Gateway Not Integrated"
            : "Place Cash on Delivery Order";
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const alertBox = document.getElementById("checkoutAlert");
      alertBox.innerHTML = "";

      const cart = SZCart.getCart();
      if (cart.length === 0) {
        alertBox.innerHTML = '<div class="alert alert-warning">Your cart is empty. Please add items before placing an order.</div>';
        return;
      }

      const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value;
      if (paymentMethod !== "cod") {
        alertBox.innerHTML = '<div class="alert alert-warning">Online payment gateway is not integrated. Please select <strong>Cash on Delivery</strong> to place your order.</div>';
        return;
      }

      const name = document.getElementById("chkName").value.trim();
      const email = document.getElementById("chkEmail").value.trim();
      const phone = document.getElementById("chkPhone").value.trim();
      const address = document.getElementById("chkAddress").value.trim();
      const city = document.getElementById("chkCity").value.trim();
      const state = document.getElementById("chkState").value.trim();
      const pin = document.getElementById("chkPin").value.trim();

      if (name.length < 2) {
        alertBox.innerHTML = '<div class="alert alert-danger">Please enter your full name.</div>';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alertBox.innerHTML = '<div class="alert alert-danger">Please enter a valid email address.</div>';
        return;
      }
      if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
        alertBox.innerHTML = '<div class="alert alert-danger">Please enter a valid 10-digit phone number.</div>';
        return;
      }
      if (address.length < 6 || city.length < 2 || state.length < 2) {
        alertBox.innerHTML = '<div class="alert alert-danger">Please fill in your complete delivery address, city, and state.</div>';
        return;
      }
      if (!/^\d{6}$/.test(pin)) {
        alertBox.innerHTML = '<div class="alert alert-danger">Please enter a valid 6-digit PIN code.</div>';
        return;
      }

      const totals = SZCart.getCartTotals();
      const orderId = "SZ-" + Math.floor(100000 + Math.random() * 900000);
      const order = {
        orderId,
        name,
        email,
        phone,
        address: `${address}, ${city}, ${state} - ${pin}`,
        paymentMethod: "Cash on Delivery",
        total: totals.total,
        createdAt: new Date().toISOString()
      };

      SZCart.saveOrder(order);
      SZCart.clearCart();

      if (checkoutSection) checkoutSection.classList.add("d-none");
      if (confirmationBox) {
        confirmationBox.classList.remove("d-none");
        confirmationBox.innerHTML = `
          <div class="card border-success rounded-4 shadow-sm p-4 p-md-5 text-center mx-auto" style="max-width:680px;">
            <div class="mb-3">
              <span class="d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success" style="width:76px;height:76px;">
                <i class="fa-solid fa-circle-check fa-3x"></i>
              </span>
            </div>
            <h2 class="mb-2">ORDER CONFIRMED!</h2>
            <p class="text-muted mb-4">Thank you, <strong>${order.name}</strong>! Your Cash on Delivery order has been placed successfully.</p>
            <div class="bg-light-green rounded-3 p-3 text-start mb-4">
              <div class="row g-2 small">
                <div class="col-sm-6"><strong>Order Reference:</strong> ${order.orderId}</div>
                <div class="col-sm-6"><strong>Payment Method:</strong> Cash on Delivery</div>
                <div class="col-sm-6"><strong>Amount Payable on Delivery:</strong> ${formatINR(order.total)}</div>
                <div class="col-sm-6"><strong>Confirmation Email:</strong> ${order.email}</div>
                <div class="col-12"><strong>Delivery Address:</strong> ${order.address}</div>
              </div>
            </div>
            <div class="d-flex flex-wrap justify-content-center gap-2">
              <a href="shop.html" class="btn btn-sz-primary">Continue Shopping</a>
              <a href="index.html" class="btn btn-sz-dark">Back to Home</a>
            </div>
          </div>
        `;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Newsletter & Contact Form Validation
     ------------------------------------------------------------------------ */
  function initForms() {
    document.querySelectorAll(".sz-newsletter-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const feedback = form.parentElement.querySelector(".newsletter-feedback");
        const email = input ? input.value.trim() : "";

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (feedback) {
            feedback.innerHTML = '<div class="text-warning small mt-2 fw-semibold">Please enter a valid email address.</div>';
          }
          return;
        }
        if (feedback) {
          feedback.innerHTML = '<div class="text-neon-green small mt-2 fw-semibold"><i class="fa-solid fa-circle-check me-1"></i>Subscribed! Check your inbox for exclusive Sports Zone drops.</div>';
        }
        form.reset();
      });
    });

    document.querySelectorAll(".sz-contact-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const feedback = form.querySelector(".contact-feedback");
        const name = form.querySelector('[name="fullName"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const phone = form.querySelector('[name="phone"]').value.trim();
        const subject = form.querySelector('[name="subject"]').value.trim();
        const message = form.querySelector('[name="message"]').value.trim();

        if (name.length < 2) {
          feedback.innerHTML = '<div class="alert alert-danger py-2 small">Please enter your full name.</div>';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          feedback.innerHTML = '<div class="alert alert-danger py-2 small">Please provide a valid email address.</div>';
          return;
        }
        if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
          feedback.innerHTML = '<div class="alert alert-danger py-2 small">Please enter a valid 10-digit phone number.</div>';
          return;
        }
        if (subject.length < 3 || message.length < 10) {
          feedback.innerHTML = '<div class="alert alert-danger py-2 small">Please include a subject and a message (at least 10 characters).</div>';
          return;
        }

        feedback.innerHTML = '<div class="alert alert-success py-2 small"><i class="fa-solid fa-circle-check me-2"></i>Thank you for contacting Sports Zone! Our team will respond within 24 hours.</div>';
        form.reset();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  window.SZApp = {
    openQuickView,
    createProductCard
  };

  document.addEventListener("DOMContentLoaded", () => {
    injectSharedModals();
    initNavigation();
    initAuthSystem();
    initPolicyLinks();
    initHomePage();
    initShopPage();
    initProductDetailsPage();
    initCheckoutPage();
    initForms();
    initScrollReveal();
    if (window.SZCart) SZCart.updateBadges();
  });
})(window, document);
