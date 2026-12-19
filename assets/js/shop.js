/* =====================================================================
   SPORTS ZONE — Shop Filter, Search & Sort Engine
   ===================================================================== */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('shopProductsGrid');
    if (!grid || !window.SZ_PRODUCTS) return;

    const state = {
      q: '',
      category: 'all',
      brand: 'all',
      maxPrice: 10000,
      size: 'all',
      color: 'all',
      badge: 'all',
      sort: 'popularity'
    };

    // Hydrate from URL query params
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) state.q = params.get('q');
    if (params.get('category')) state.category = params.get('category');
    if (params.get('brand')) state.brand = params.get('brand');
    if (params.get('filter') === 'offers') state.badge = 'Special Offer';
    if (params.get('filter') === 'new') state.badge = 'New Arrival';
    if (params.get('filter') === 'trending') state.badge = 'Trending';
    if (params.get('filter') === 'bestsellers') state.badge = 'Best Seller';

    const searchInput = document.getElementById('shopSearchInput');
    const categoryList = document.getElementById('filterCategoryList');
    const brandList = document.getElementById('filterBrandList');
    const sizeContainer = document.getElementById('filterSizeChips');
    const colorContainer = document.getElementById('filterColorDots');
    const priceRange = document.getElementById('filterPriceRange');
    const priceValue = document.getElementById('filterPriceValue');
    const sortSelect = document.getElementById('shopSortSelect');
    const resultsCount = document.getElementById('shopResultsCount');
    const activeChips = document.getElementById('activeFilterChips');
    const clearBtn = document.getElementById('clearFiltersBtn');

    // Populate Category radio list
    if (categoryList && window.SZ_CATEGORIES) {
      const catOptions = [{ slug: 'all', name: 'All Categories' }, ...window.SZ_CATEGORIES];
      categoryList.innerHTML = catOptions
        .map(
          (c) => `
        <div class="form-check mb-1">
          <input class="form-check-input" type="radio" name="filterCat" id="cat_${c.slug}" value="${c.slug}" ${state.category === c.slug ? 'checked' : ''}>
          <label class="form-check-label small" for="cat_${c.slug}">${c.name}</label>
        </div>`
        )
        .join('');
    }

    // Populate Brand radio list
    if (brandList) {
      const brands = ['all', ...new Set(window.SZ_PRODUCTS.map((p) => p.brand))];
      brandList.innerHTML = brands
        .map(
          (b) => `
        <div class="form-check mb-1">
          <input class="form-check-input" type="radio" name="filterBrand" id="brand_${b.replace(/\s+/g, '')}" value="${b}" ${state.brand === b ? 'checked' : ''}>
          <label class="form-check-label small" for="brand_${b.replace(/\s+/g, '')}">${b === 'all' ? 'All Brands' : b}</label>
        </div>`
        )
        .join('');
    }

    // Populate Size chips
    if (sizeContainer) {
      const sizes = ['S', 'M', 'L', 'XL', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'SH', 'Size 5', 'Size 7', '10 kg'];
      sizeContainer.innerHTML = sizes
        .map((s) => `<button type="button" class="sz-size-chip" data-filter-size="${s}">${s}</button>`)
        .join('');
    }

    // Populate Color swatches
    if (colorContainer && window.SZ_COLOR_MAP) {
      colorContainer.innerHTML = Object.entries(window.SZ_COLOR_MAP)
        .map(
          ([name, hex]) => `<button type="button" class="sz-color-dot" style="background:${hex}" data-filter-color="${name}" title="${name}" aria-label="Filter by ${name}"></button>`
        )
        .join('');
    }

    if (searchInput) searchInput.value = state.q;
    if (priceRange) priceRange.value = state.maxPrice;
    if (priceValue) priceValue.textContent = window.SZ_FORMAT_INR(state.maxPrice);

    function applyFilters() {
      const qLower = state.q.trim().toLowerCase();
      let list = window.SZ_PRODUCTS.filter((p) => {
        if (state.category !== 'all' && p.categorySlug !== state.category) return false;
        if (state.brand !== 'all' && p.brand !== state.brand) return false;
        if (p.price > state.maxPrice) return false;
        if (state.size !== 'all' && !p.sizes.includes(state.size)) return false;
        if (state.color !== 'all' && !p.colors.includes(state.color)) return false;
        if (state.badge !== 'all' && p.badge !== state.badge) return false;
        if (qLower) {
          const hay = `${p.name} ${p.brand} ${p.category} ${p.shortDescription}`.toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });

      switch (state.sort) {
        case 'price-asc':
          list.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          list.sort((a, b) => b.price - a.price);
          break;
        case 'latest':
          list.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
          break;
        case 'discount':
          list.sort((a, b) => window.SZ_GET_DISCOUNT(b) - window.SZ_GET_DISCOUNT(a));
          break;
        case 'popularity':
        default:
          list.sort((a, b) => b.popularity - a.popularity);
      }

      if (resultsCount) {
        resultsCount.textContent = `Showing ${list.length} of ${window.SZ_PRODUCTS.length} products`;
      }

      renderActiveChips();

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="sz-empty-state">
              <i class="fa-solid fa-magnifying-glass"></i>
              <h2 class="h4 text-uppercase mb-2">No Gear Matches Those Filters</h2>
              <p class="text-muted mb-3">Try broadening your price range, clearing a size filter, or searching a different sport.</p>
              <button type="button" class="btn-sz-lime" id="emptyResetBtn">Reset All Filters</button>
            </div>
          </div>`;
        const resetBtn = document.getElementById('emptyResetBtn');
        if (resetBtn) resetBtn.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = list.map((p) => window.SZUI.createProductCard(p, 'col-sm-6 col-xl-4')).join('');
      if (window.SZWishlist) window.SZWishlist.syncHeartButtons();
    }

    function renderActiveChips() {
      if (!activeChips) return;
      const chips = [];
      if (state.q) chips.push({ key: 'q', label: `Search: "${state.q}"` });
      if (state.category !== 'all') chips.push({ key: 'category', label: state.category });
      if (state.brand !== 'all') chips.push({ key: 'brand', label: state.brand });
      if (state.maxPrice < 10000) chips.push({ key: 'maxPrice', label: `Up to ${window.SZ_FORMAT_INR(state.maxPrice)}` });
      if (state.size !== 'all') chips.push({ key: 'size', label: `Size: ${state.size}` });
      if (state.color !== 'all') chips.push({ key: 'color', label: state.color });
      if (state.badge !== 'all') chips.push({ key: 'badge', label: state.badge });

      activeChips.innerHTML = chips
        .map(
          (c) => `<span class="sz-active-chip">${c.label} <button type="button" data-clear-chip="${c.key}" aria-label="Remove filter ${c.label}">&times;</button></span>`
        )
        .join('');

      activeChips.querySelectorAll('[data-clear-chip]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.getAttribute('data-clear-chip');
          if (k === 'q') {
            state.q = '';
            if (searchInput) searchInput.value = '';
          } else if (k === 'maxPrice') {
            state.maxPrice = 10000;
            if (priceRange) priceRange.value = 10000;
            if (priceValue) priceValue.textContent = window.SZ_FORMAT_INR(10000);
          } else {
            state[k] = 'all';
            if (k === 'category') {
              const r = document.getElementById('cat_all');
              if (r) r.checked = true;
            }
            if (k === 'brand') {
              const r = document.getElementById('brand_all');
              if (r) r.checked = true;
            }
            if (k === 'size') document.querySelectorAll('[data-filter-size]').forEach((b) => b.classList.remove('active'));
            if (k === 'color') document.querySelectorAll('[data-filter-color]').forEach((b) => b.classList.remove('active'));
          }
          applyFilters();
        });
      });
    }

    function resetAll() {
      state.q = '';
      state.category = 'all';
      state.brand = 'all';
      state.maxPrice = 10000;
      state.size = 'all';
      state.color = 'all';
      state.badge = 'all';
      state.sort = 'popularity';
      if (searchInput) searchInput.value = '';
      if (priceRange) priceRange.value = 10000;
      if (priceValue) priceValue.textContent = window.SZ_FORMAT_INR(10000);
      if (sortSelect) sortSelect.value = 'popularity';
      const catAll = document.getElementById('cat_all');
      if (catAll) catAll.checked = true;
      const brandAll = document.getElementById('brand_all');
      if (brandAll) brandAll.checked = true;
      document.querySelectorAll('[data-filter-size],[data-filter-color]').forEach((b) => b.classList.remove('active'));
      applyFilters();
    }

    // Event bindings
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.q = searchInput.value;
        applyFilters();
      });
    }
    if (categoryList) {
      categoryList.addEventListener('change', (e) => {
        if (e.target.name === 'filterCat') {
          state.category = e.target.value;
          applyFilters();
        }
      });
    }
    if (brandList) {
      brandList.addEventListener('change', (e) => {
        if (e.target.name === 'filterBrand') {
          state.brand = e.target.value;
          applyFilters();
        }
      });
    }
    if (priceRange) {
      priceRange.addEventListener('input', () => {
        state.maxPrice = Number(priceRange.value);
        if (priceValue) priceValue.textContent = window.SZ_FORMAT_INR(state.maxPrice);
        applyFilters();
      });
    }
    if (sizeContainer) {
      sizeContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter-size]');
        if (!btn) return;
        const val = btn.getAttribute('data-filter-size');
        if (state.size === val) {
          state.size = 'all';
          btn.classList.remove('active');
        } else {
          state.size = val;
          sizeContainer.querySelectorAll('[data-filter-size]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
        }
        applyFilters();
      });
    }
    if (colorContainer) {
      colorContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter-color]');
        if (!btn) return;
        const val = btn.getAttribute('data-filter-color');
        if (state.color === val) {
          state.color = 'all';
          btn.classList.remove('active');
        } else {
          state.color = val;
          colorContainer.querySelectorAll('[data-filter-color]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
        }
        applyFilters();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        applyFilters();
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', resetAll);

    applyFilters();
  });
})();
