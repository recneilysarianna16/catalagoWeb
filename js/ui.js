const el = {
  storeView: document.getElementById('store-view'),
  adminView: document.getElementById('admin-view'),
  storeLogoImg: document.getElementById('store-logo-img'),
  storeLogoLetter: document.getElementById('store-logo-letter'),
  storeName: document.getElementById('store-name'),
  heroTitle: document.getElementById('hero-title'),
  storeSlogan: document.getElementById('store-slogan'),
  bcvBadge: document.getElementById('bcv-badge'),
  bcvRateText: document.getElementById('bcv-rate-text'),
  headerCartBtn: document.getElementById('header-cart-btn'),
  headerCartBadge: document.getElementById('header-cart-badge'),
  menuToggleBtn: document.getElementById('menu-toggle-btn'),
  mobileMenu: document.getElementById('mobile-menu'),
  menuInstagramLink: document.getElementById('menu-instagram-link'),
  menuWhatsappLink: document.getElementById('menu-whatsapp-link'),
  heroOffersBtn: document.getElementById('hero-offers-btn'),
  categoryCards: document.getElementById('category-cards'),
  exploreCategorySelect: document.getElementById('explore-category-select'),
  toggleAllCatsWrap: document.getElementById('toggle-all-cats-wrap'),
  toggleAllCatsBtn: document.getElementById('toggle-all-cats-btn'),
  ofertasSection: document.getElementById('ofertas'),
  offersCarousel: document.getElementById('offers-carousel'),
  dbStatusPill: document.getElementById('db-status-pill'),
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  categoryFilters: document.getElementById('category-filters'),
  resultsCount: document.getElementById('results-count'),
  productsGrid: document.getElementById('products-grid'),
  paginationWrap: document.getElementById('pagination-wrap'),
  paginationControls: document.getElementById('pagination-controls'),
  paginationSummary: document.getElementById('pagination-summary'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  faqList: document.getElementById('faq-list'),
  footerAboutTitle: document.getElementById('footer-about-title'),
  footerAboutText: document.getElementById('footer-about-text'),
  footerBadges: document.getElementById('footer-badges'),
  footerLocations: document.getElementById('footer-locations'),
  footerInstagramBtn: document.getElementById('footer-instagram-btn'),
  footerInstagramHandle: document.getElementById('footer-instagram-handle'),
  footerWhatsappBtn: document.getElementById('footer-whatsapp-btn'),
  footerWhatsappText: document.getElementById('footer-whatsapp-text'),
  footerSchedule: document.getElementById('footer-schedule'),
  footerCopyright: document.getElementById('footer-copyright'),
  footerDeveloperWrap: document.getElementById('footer-developer-wrap'),
  footerDeveloper: document.getElementById('footer-developer'),
  footerAdminWrap: document.getElementById('footer-admin-wrap'),
  openAdminBtn: document.getElementById('open-admin-btn'),
  floatingCartBtn: document.getElementById('floating-cart-btn'),
  cartCountBadge: document.getElementById('cart-count-badge'),
  floatingCartTotal: document.getElementById('floating-cart-total'),
  cartModal: document.getElementById('cart-modal'),
  cartBackdrop: document.getElementById('cart-backdrop'),
  closeCartBtn: document.getElementById('close-cart-btn'),
  clearCartBtn: document.getElementById('clear-cart-btn'),
  drawerCount: document.getElementById('drawer-count'),
  cartEmptyMsg: document.getElementById('cart-empty-msg'),
  cartItemsList: document.getElementById('cart-items-list'),
  checkoutForm: document.getElementById('checkout-form'),
  customerName: document.getElementById('customer-name'),
  deliveryAddressWrap: document.getElementById('delivery-address-wrap'),
  customerAddress: document.getElementById('customer-address'),
  nameError: document.getElementById('name-error'),
  cartFooter: document.getElementById('cart-footer'),
  cartSubtotalUsd: document.getElementById('cart-subtotal-usd'),
  cartSubtotalBsRow: document.getElementById('cart-subtotal-bs-row'),
  cartSubtotalBs: document.getElementById('cart-subtotal-bs'),
  sendWhatsappBtn: document.getElementById('send-whatsapp-btn'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toast-message'),
  backToStoreBtn: document.getElementById('back-to-store-btn'),
  adminLogoutBtn: document.getElementById('admin-logout-btn'),
  adminModeLabel: document.getElementById('admin-mode-label'),
  adminLoginBox: document.getElementById('admin-login-box'),
  adminLoginForm: document.getElementById('admin-login-form'),
  adminEmail: document.getElementById('admin-email'),
  adminPassword: document.getElementById('admin-password'),
  loginError: document.getElementById('login-error'),
  adminDashboard: document.getElementById('admin-dashboard'),
  demoBanner: document.getElementById('demo-banner'),
  bcvForm: document.getElementById('bcv-form'),
  adminBcvInput: document.getElementById('admin-bcv-input'),
  syncBcvBtn: document.getElementById('sync-bcv-btn'),
  logoForm: document.getElementById('logo-form'),
  adminLogoPreview: document.getElementById('admin-logo-preview'),
  adminLogoLetter: document.getElementById('admin-logo-letter'),
  adminLogoUrl: document.getElementById('admin-logo-url'),
  adminLogoFile: document.getElementById('admin-logo-file'),
  uploadLogoLabel: document.getElementById('upload-logo-label'),
  uploadLogoStatus: document.getElementById('upload-logo-status'),
  productFormTitle: document.getElementById('product-form-title'),
  cancelEditBtn: document.getElementById('cancel-edit-btn'),
  productForm: document.getElementById('product-form'),
  prodId: document.getElementById('prod-id'),
  prodName: document.getElementById('prod-name'),
  prodCategory: document.getElementById('prod-category'),
  categorySuggestions: document.getElementById('category-suggestions'),
  prodPrice: document.getElementById('prod-price'),
  prodSizes: document.getElementById('prod-sizes'),
  prodDesc: document.getElementById('prod-desc'),
  prodOffer: document.getElementById('prod-offer'),
  prodImageUrl: document.getElementById('prod-image-url'),
  prodImageFile: document.getElementById('prod-image-file'),
  uploadLabel: document.getElementById('upload-label'),
  uploadStatus: document.getElementById('upload-status'),
  prodImagesPreview: document.getElementById('prod-images-preview'),
  galleryModal: document.getElementById('gallery-modal'),
  galleryTitle: document.getElementById('gallery-title'),
  galleryCounter: document.getElementById('gallery-counter'),
  galleryMainImg: document.getElementById('gallery-main-img'),
  galleryPrevBtn: document.getElementById('gallery-prev-btn'),
  galleryNextBtn: document.getElementById('gallery-next-btn'),
  galleryThumbs: document.getElementById('gallery-thumbs'),
  galleryCloseBtn: document.getElementById('gallery-close-btn'),
  sizePickerModal: document.getElementById('size-picker-modal'),
  sizePickerImg: document.getElementById('size-picker-img'),
  sizePickerTitle: document.getElementById('size-picker-title'),
  sizePickerPrice: document.getElementById('size-picker-price'),
  sizePickerOptions: document.getElementById('size-picker-options'),
  sizePickerClose: document.getElementById('size-picker-close'),
  saveProductBtn: document.getElementById('save-product-btn'),
  adminProdCount: document.getElementById('admin-prod-count'),
  adminProductsList: document.getElementById('admin-products-list'),
  adminSearchInput: document.getElementById('admin-search-input'),
  adminRefreshProdsBtn: document.getElementById('admin-refresh-prods-btn'),
  tabProductsBtn: document.getElementById('tab-products-btn'),
  tabOrdersBtn: document.getElementById('tab-orders-btn'),
  adminTabProducts: document.getElementById('admin-tab-products'),
  adminTabOrders: document.getElementById('admin-tab-orders'),
  adminOrdersCount: document.getElementById('admin-orders-count'),
  ordersStatusFilter: document.getElementById('orders-status-filter'),
  refreshOrdersBtn: document.getElementById('refresh-orders-btn'),
  adminOrdersList: document.getElementById('admin-orders-list')
};

let toastTimer = null;

function applyBrandTheme(hexColor) {
  const root = document.documentElement;
  const cleanHex = /^#[0-9A-Fa-f]{6}$/.test(hexColor) ? hexColor : '#3F0820';
  const r = parseInt(cleanHex.slice(1, 3), 16);
  const g = parseInt(cleanHex.slice(3, 5), 16);
  const b = parseInt(cleanHex.slice(5, 7), 16);
  const darken = (val) => Math.max(0, Math.round(val * 0.85));

  root.style.setProperty('--brand-color', cleanHex);
  root.style.setProperty('--brand-hover', `rgb(${darken(r)}, ${darken(g)}, ${darken(b)})`);
  root.style.setProperty('--brand-soft', `rgba(${r}, ${g}, ${b}, 0.12)`);
  root.style.setProperty('--brand-border', `rgba(${r}, ${g}, ${b}, 0.35)`);
}

function formatUSD(amount) {
  return '$' + Number(amount).toFixed(2);
}

function formatBs(amountUSD) {
  const totalBs = Number(amountUSD) * Number(state.tasaBCV || 0);
  return 'Bs. ' + totalBs.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  el.toastMessage.textContent = msg;
  el.toast.classList.remove('opacity-0', '-translate-y-2');
  el.toast.classList.add('opacity-100', 'translate-y-0');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.remove('opacity-100', 'translate-y-0');
    el.toast.classList.add('opacity-0', '-translate-y-2');
  }, 2200);
}

function initDefaultVariants() {
  state.products.forEach((p) => {
    if (!state.selectedVariants[p.id]) {
      state.selectedVariants[p.id] = (Array.isArray(p.tallas) && p.tallas.length === 1) ? p.tallas[0] : '';
    }
  });
}

function renderStoreLogo() {
  const initial = (CONFIG_TIENDA.nombreTienda || 'T').charAt(0).toUpperCase();
  el.storeLogoLetter.textContent = initial;
  el.adminLogoLetter.textContent = initial;
  const url = (state.logoUrl || '').trim();
  el.adminLogoUrl.value = url;

  if (url) {
    el.storeLogoImg.src = url;
    el.storeLogoImg.alt = CONFIG_TIENDA.nombreTienda;
    el.storeLogoImg.classList.remove('hidden');
    el.storeLogoLetter.classList.add('hidden');
    el.storeLogoImg.onerror = () => {
      el.storeLogoImg.classList.add('hidden');
      el.storeLogoLetter.classList.remove('hidden');
    };

    el.adminLogoPreview.src = url;
    el.adminLogoPreview.classList.remove('hidden');
    el.adminLogoLetter.classList.add('hidden');
  } else {
    el.storeLogoImg.classList.add('hidden');
    el.storeLogoLetter.classList.remove('hidden');
    el.adminLogoPreview.classList.add('hidden');
    el.adminLogoLetter.classList.remove('hidden');
  }
}

function renderHeaderRates() {
  renderStoreLogo();
  if (Number(state.tasaBCV) > 0) {
    el.bcvBadge.classList.remove('hidden');
    el.bcvRateText.textContent = `Bs. ${Number(state.tasaBCV).toLocaleString('es-VE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  } else {
    el.bcvBadge.classList.add('hidden');
  }
  el.adminBcvInput.value = state.tasaBCV;
}

function getSortedCategories() {
  const base = state.categories.length ? [...state.categories] : [...new Set(state.products.map((p) => p.categoria))];
  return base.sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
}

function renderCategoryCards() {
  const cats = getSortedCategories();

  el.exploreCategorySelect.innerHTML = `<option value="">Explorar categoría (${cats.length})...</option>` +
    cats.map((cat) => {
      const count = state.categoryCounts[cat] ?? state.products.filter((p) => p.categoria === cat).length;
      return `<option value="${escapeHTML(cat)}">${escapeHTML(cat)} (${count})</option>`;
    }).join('');

  const limit = 6;
  const visibleCats = state.showAllCategoryCards ? cats : cats.slice(0, limit);

  el.categoryCards.innerHTML = visibleCats.map((cat) => {
    const count = state.categoryCounts[cat] ?? state.products.filter((p) => p.categoria === cat).length;
    return `
      <button
        type="button"
        data-jump-category="${escapeHTML(cat)}"
        class="cat-card-btn bg-white rounded-2xl border border-[#C9BBD8] p-4 text-center shadow-xs hover:shadow-md hover:border-brand transition group"
      >
        <div class="w-9 h-9 mx-auto mb-2 rounded-xl bg-brand-soft text-brand flex items-center justify-center group-hover:scale-105 transition">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </div>
        <h3 class="text-xs sm:text-sm font-bold text-[#3F0820] truncate">${escapeHTML(cat)}</h3>
        <p class="text-[11px] text-[#675274] mt-0.5">${count} ${count === 1 ? 'producto' : 'productos'}</p>
      </button>
    `;
  }).join('');

  if (cats.length > limit) {
    el.toggleAllCatsWrap.classList.remove('hidden');
    el.toggleAllCatsBtn.textContent = state.showAllCategoryCards
      ? 'Ocultar categorías ▲'
      : `Ver todas las categorías (${cats.length}) ▾`;
  } else {
    el.toggleAllCatsWrap.classList.add('hidden');
  }
}

function renderOffersCarousel() {
  const offers = state.offerProducts;
  if (offers.length === 0) {
    el.ofertasSection.classList.add('hidden');
    return;
  }

  el.ofertasSection.classList.remove('hidden');
  const phone = String(CONFIG_TIENDA.whatsapp).replace(/\D/g, '');

  el.offersCarousel.innerHTML = offers.map((p) => {
    const msgPromo = encodeURIComponent(`¡Hola! Quisiera consultar disponibilidad para entrega inmediata de: *${p.nombre}* (${formatUSD(p.precioUSD)})`);
    return `
      <article class="snap-start shrink-0 w-72 bg-white rounded-2xl border border-[#C9BBD8] shadow-xs overflow-hidden flex flex-col">
        <div class="relative aspect-[4/3] bg-[#dfd6e8] overflow-hidden">
          <img
            src="${escapeHTML(p.imagen)}"
            alt="${escapeHTML(p.nombre)}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            class="w-full h-full object-cover"
          />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#52AE4C] text-white text-[10px] font-extrabold tracking-wide uppercase shadow">
            Entrega inmediata
          </span>
        </div>
        <div class="p-4 flex-1 flex flex-col">
          <h3 class="text-sm font-bold text-[#3F0820] truncate">${escapeHTML(p.nombre)}</h3>
          <p class="mt-1 text-xs text-[#675274] line-clamp-2 flex-1">${escapeHTML(p.descripcion)}</p>
          <div class="mt-3 flex items-baseline justify-between">
            <span class="text-lg font-extrabold text-[#3F0820]">${formatUSD(p.precioUSD)}</span>
            ${Number(state.tasaBCV) > 0 ? `<span class="text-xs text-[#675274]">${formatBs(p.precioUSD)}</span>` : ''}
          </div>
          <div class="mt-3 flex gap-2">
            <a
              href="https://wa.me/${phone}?text=${msgPromo}"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 py-2 px-3 rounded-xl border border-[#52AE4C] text-[#3f8a3b] hover:bg-[#52AE4C]/10 text-xs font-bold text-center transition"
            >
              Consultar disponibilidad
            </a>
            <button
              type="button"
              data-add-id="${p.id}"
              class="add-to-cart-btn py-2 px-3 rounded-xl bg-brand text-white text-xs font-bold transition"
            >
              + Carrito
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderCategories() {
  const baseCats = getSortedCategories();
  const hasImmediate = state.offerProducts && state.offerProducts.length > 0;
  const uniqueCategories = hasImmediate ? ['Todos', 'Entrega inmediata', ...baseCats] : ['Todos', ...baseCats];
  if (!uniqueCategories.includes(state.activeCategory)) {
    state.activeCategory = 'Todos';
  }

  const quickPills = hasImmediate ? ['Todos', 'Entrega inmediata'] : ['Todos'];
  const pillsHtml = quickPills.map((cat) => {
    const isActive = state.activeCategory === cat;
    const classes = isActive
      ? 'bg-brand text-white border-brand shadow-sm'
      : 'bg-[#dfd6e8]/65 text-[#3F0820] border-transparent hover:bg-[#C9BBD8]/70';
    return `
      <button
        type="button"
        data-category="${escapeHTML(cat)}"
        class="category-btn shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition whitespace-nowrap ${classes}"
      >
        ${escapeHTML(cat)}
      </button>
    `;
  }).join('');

  const isDropdownSelected = !quickPills.includes(state.activeCategory);
  const selectCls = isDropdownSelected
    ? 'border-brand bg-brand-soft text-brand font-bold'
    : 'border-[#C9BBD8] bg-[#dfd6e8]/45 text-[#3F0820] font-semibold';

  const selectHtml = `
    <select
      id="catalog-category-select"
      aria-label="Filtrar por categoría"
      class="shrink-0 min-w-[180px] max-w-full px-3 py-2 rounded-xl border text-xs sm:text-sm transition ring-brand ${selectCls}"
    >
      <option value="Todos" ${state.activeCategory === 'Todos' ? 'selected' : ''}>Todas las categorías (${baseCats.length})</option>
      ${baseCats.map((cat) => {
        const count = state.categoryCounts[cat] ?? state.products.filter((p) => p.categoria === cat).length;
        return `<option value="${escapeHTML(cat)}" ${state.activeCategory === cat ? 'selected' : ''}>${escapeHTML(cat)} (${count})</option>`;
      }).join('')}
    </select>
  `;

  el.categoryFilters.innerHTML = pillsHtml + selectHtml;

  el.categorySuggestions.innerHTML = baseCats
    .map((c) => `<option value="${escapeHTML(c)}"></option>`)
    .join('');
}

function renderPagination(totalItems, totalPages) {
  if (totalPages <= 1) {
    el.paginationWrap.classList.add('hidden');
    return;
  }
  el.paginationWrap.classList.remove('hidden');

  const cur = Math.min(Math.max(1, state.currentPage), totalPages);
  const maxButtons = 5;
  let startPage = Math.max(1, cur - Math.floor(maxButtons / 2));
  let endPage = Math.min(totalPages, startPage + maxButtons - 1);
  if (endPage - startPage + 1 < maxButtons) {
    startPage = Math.max(1, endPage - maxButtons + 1);
  }

  const prevDisabled = cur <= 1;
  const nextDisabled = cur >= totalPages;

  let html = `
    <button
      type="button"
      data-page="${cur - 1}"
      ${prevDisabled ? 'disabled' : ''}
      class="pag-btn px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${prevDisabled ? 'text-slate-300 cursor-not-allowed bg-slate-50/50' : 'text-brand hover:bg-[#dfd6e8]/50'}"
    >
      Anterior
    </button>
  `;

  for (let p = startPage; p <= endPage; p += 1) {
    const active = p === cur;
    html += `
      <button
        type="button"
        data-page="${p}"
        aria-current="${active ? 'page' : 'false'}"
        class="pag-btn min-w-[38px] px-3 py-2 text-xs sm:text-sm font-bold transition ${active ? 'bg-brand text-white' : 'text-brand hover:bg-[#dfd6e8]/50'}"
      >
        ${p}
      </button>
    `;
  }

  html += `
    <button
      type="button"
      data-page="${cur + 1}"
      ${nextDisabled ? 'disabled' : ''}
      class="pag-btn px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${nextDisabled ? 'text-slate-300 cursor-not-allowed bg-slate-50/50' : 'text-brand hover:bg-[#dfd6e8]/50'}"
    >
      Siguiente
    </button>
  `;

  el.paginationControls.innerHTML = html;
  el.paginationSummary.textContent = `Página ${cur} de ${totalPages} · Total: ${totalItems}`;
}

function renderProducts() {
  const filtered = state.products;
  const total = state.totalProductsCount || filtered.length;
  const showBs = Number(state.tasaBCV) > 0;

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const startNum = total === 0 ? 0 : (state.currentPage - 1) * PAGE_SIZE + 1;
  const endNum = Math.min(total, startNum + filtered.length - 1);
  el.resultsCount.textContent = total === 1
    ? '1 producto disponible'
    : `Mostrando ${startNum}-${endNum} de ${total} productos`;

  renderPagination(total, totalPages);

  if (filtered.length === 0) {
    el.productsGrid.classList.add('hidden');
    el.emptyState.classList.remove('hidden');
    return;
  }

  el.emptyState.classList.add('hidden');
  el.productsGrid.classList.remove('hidden');

  el.productsGrid.innerHTML = filtered.map((product) => {
    const hasVariants = Array.isArray(product.tallas) && product.tallas.length > 0;
    const activeVariant = state.selectedVariants[product.id] || '';

    const variantButtons = hasVariants ? `
      <div class="mt-3">
        <span class="block text-[11px] font-semibold uppercase tracking-wider text-[#675274] mb-1.5">${product.tallas.length > 1 && !activeVariant ? 'Elige tu talla *' : 'Talla / Opción'}</span>
        <div class="flex flex-wrap gap-1.5">
          ${product.tallas.map((talla) => {
            const selected = activeVariant === talla;
            const cls = selected
              ? 'border-brand bg-brand-soft text-brand font-bold'
              : 'border-[#C9BBD8] bg-white text-[#3F0820] hover:border-brand';
            return `
              <button
                type="button"
                data-product-id="${product.id}"
                data-variant="${escapeHTML(talla)}"
                class="variant-btn px-2.5 py-1 text-xs rounded-lg border transition ${cls}"
              >
                ${escapeHTML(talla)}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const imgs = Array.isArray(product.imagenes) && product.imagenes.length ? product.imagenes : [product.imagen];
    const idx = Math.min(state.activeImageIndex[product.id] || 0, imgs.length - 1);
    const currentImg = imgs[idx] || product.imagen;
    const multiControls = imgs.length > 1 ? `
      <button type="button" data-img-nav="prev" data-product-id="${product.id}" aria-label="Foto anterior" class="card-img-nav-btn absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 text-[#3F0820] shadow flex items-center justify-center text-base font-bold hover:bg-white">‹</button>
      <button type="button" data-img-nav="next" data-product-id="${product.id}" aria-label="Foto siguiente" class="card-img-nav-btn absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 text-[#3F0820] shadow flex items-center justify-center text-base font-bold hover:bg-white">›</button>
      <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#3F0820]/80 text-white text-[10px] font-bold">${idx + 1}/${imgs.length}</span>
    ` : '';

    return `
      <article class="bg-white rounded-2xl border border-[#C9BBD8] shadow-xs overflow-hidden flex flex-col transition hover:shadow-md">
        <div class="relative aspect-[4/3] bg-[#dfd6e8] overflow-hidden group">
          <img
            src="${escapeHTML(currentImg)}"
            alt="${escapeHTML(product.nombre)}"
            data-open-gallery="${product.id}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            class="w-full h-full object-cover cursor-zoom-in"
          />
          ${multiControls}
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#3F0820] shadow-xs">
            ${escapeHTML(product.categoria)}
          </span>
          ${product.oferta ? '<span class="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#52AE4C] text-white text-[10px] font-bold uppercase shadow">Entrega inmediata</span>' : ''}
        </div>

        <div class="p-4 flex-1 flex flex-col">
          <div class="flex-1">
            <h3 class="text-base font-bold text-[#3F0820] leading-snug">${escapeHTML(product.nombre)}</h3>
            <p class="mt-1 text-xs sm:text-sm text-[#675274] line-clamp-2">${escapeHTML(product.descripcion)}</p>
            ${variantButtons}
          </div>

          <div class="mt-4 pt-3 border-t border-[#C9BBD8]/40 flex items-end justify-between gap-3">
            <div>
              <span class="block text-lg font-extrabold text-[#3F0820] leading-none">${formatUSD(product.precioUSD)}</span>
              ${showBs ? `<span class="block mt-1 text-xs font-medium text-[#675274]">${formatBs(product.precioUSD)}</span>` : ''}
            </div>

            <button
              type="button"
              data-add-id="${product.id}"
              class="add-to-cart-btn shrink-0 px-4 py-2.5 rounded-xl bg-brand text-white text-xs sm:text-sm font-bold shadow-xs transition active:scale-95 flex items-center gap-1.5"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Agregar</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderFaqsAndFooter() {
  el.faqList.innerHTML = (CONFIG_TIENDA.faqs || []).map((f) => `
    <details class="bg-white rounded-2xl border border-[#C9BBD8] p-4 group">
      <summary class="cursor-pointer list-none flex items-center justify-between gap-3 text-sm font-bold text-[#3F0820]">
        <span>${escapeHTML(f.pregunta)}</span>
        <span class="text-[#675274] group-open:rotate-180 transition">▼</span>
      </summary>
      <p class="mt-2.5 text-xs sm:text-sm text-[#675274] leading-relaxed">${escapeHTML(f.respuesta)}</p>
    </details>
  `).join('');

  el.footerAboutTitle.textContent = `Acerca de ${CONFIG_TIENDA.nombreTienda}`;
  el.footerAboutText.textContent = CONFIG_TIENDA.eslogan;
  el.footerBadges.innerHTML = (CONFIG_TIENDA.etiquetasValor || []).map((tag) => `
    <span class="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white">
      ✓ ${escapeHTML(tag)}
    </span>
  `).join('');

  el.footerLocations.innerHTML = (CONFIG_TIENDA.ubicaciones || []).map((loc) => `
    <li class="flex items-start gap-2">
      <span class="text-[#C9BBD8] mt-0.5">📍</span>
      <span>${escapeHTML(loc)}</span>
    </li>
  `).join('');

  const igRaw = String(CONFIG_TIENDA.instagram || '').trim();
  let igUrl = '#';
  let igHandle = '';
  if (/^https?:\/\//i.test(igRaw)) {
    igUrl = igRaw;
    const m = igRaw.match(/instagram\.com\/([^/?#]+)/i);
    igHandle = m ? m[1] : '';
  } else if (igRaw) {
    igHandle = igRaw.replace(/^@/, '');
    igUrl = `https://www.instagram.com/${igHandle}/`;
  }
  el.footerInstagramHandle.textContent = igHandle ? `@${igHandle}` : '@tienda';
  el.footerInstagramBtn.href = igUrl;
  el.menuInstagramLink.href = igUrl;

  const phone = String(CONFIG_TIENDA.whatsapp).replace(/\D/g, '');
  const waUrl = `https://wa.me/${phone}`;
  el.footerWhatsappBtn.href = waUrl;
  el.menuWhatsappLink.href = waUrl;
  el.footerWhatsappText.textContent = `+${phone}`;
  el.footerSchedule.textContent = CONFIG_TIENDA.horario ? `🕒 ${CONFIG_TIENDA.horario}` : '';

  el.footerCopyright.textContent = `© ${new Date().getFullYear()} ${CONFIG_TIENDA.nombreTienda}. Todos los derechos reservados.`;

  if (CONFIG_TIENDA.desarrolladoPor) {
    el.footerDeveloperWrap.classList.remove('hidden');
    el.footerDeveloper.textContent = CONFIG_TIENDA.desarrolladoPor;
  }

  if (CONFIG_TIENDA.mostrarAccesoAdminEnFooter) {
    el.footerAdminWrap.classList.remove('hidden');
  } else {
    el.footerAdminWrap.classList.add('hidden');
  }
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.cantidad, 0);
  const subtotalUSD = state.cart.reduce((sum, item) => sum + item.precioUSD * item.cantidad, 0);
  const showBs = Number(state.tasaBCV) > 0;

  el.cartCountBadge.textContent = totalItems;
  el.drawerCount.textContent = totalItems;
  el.headerCartBadge.textContent = totalItems;
  el.headerCartBadge.classList.toggle('hidden', totalItems === 0);
  el.floatingCartTotal.textContent = formatUSD(subtotalUSD);
  el.cartSubtotalUsd.textContent = formatUSD(subtotalUSD);

  if (showBs) {
    el.cartSubtotalBsRow.classList.remove('hidden');
    el.cartSubtotalBs.textContent = formatBs(subtotalUSD);
  } else {
    el.cartSubtotalBsRow.classList.add('hidden');
  }

  if (state.cart.length === 0) {
    el.cartEmptyMsg.classList.remove('hidden');
    el.cartItemsList.innerHTML = '';
    el.checkoutForm.classList.add('hidden');
    el.cartFooter.classList.add('hidden');
    el.clearCartBtn.classList.add('hidden');
    return;
  }

  el.cartEmptyMsg.classList.add('hidden');
  el.checkoutForm.classList.remove('hidden');
  el.cartFooter.classList.remove('hidden');
  el.clearCartBtn.classList.remove('hidden');

  el.cartItemsList.innerHTML = state.cart.map((item, idx) => {
    const lineTotal = item.precioUSD * item.cantidad;
    const prodObj = state.products.find((p) => p.id === item.id) || state.offerProducts.find((p) => p.id === item.id);
    const tallas = (Array.isArray(item.tallas) && item.tallas.length ? item.tallas : (prodObj && Array.isArray(prodObj.tallas) ? prodObj.tallas : []));
    const tallaHtml = tallas.length > 1
      ? `
        <div class="mt-1 flex items-center gap-1.5">
          <span class="text-xs text-[#675274]">Talla:</span>
          <select data-cart-size-idx="${idx}" aria-label="Cambiar talla" class="cart-size-select text-xs font-bold text-[#3F0820] bg-[#dfd6e8] border border-[#C9BBD8] rounded-lg px-2 py-0.5">
            ${!item.variante ? '<option value="">Elegir...</option>' : ''}
            ${tallas.map((t) => `<option value="${escapeHTML(t)}" ${item.variante === t ? 'selected' : ''}>${escapeHTML(t)}</option>`).join('')}
          </select>
        </div>
      `
      : (item.variante ? `<p class="text-xs text-[#675274]">Talla / Opción: <span class="font-semibold text-[#3F0820]">${escapeHTML(item.variante)}</span></p>` : '');

    return `
      <li class="py-3.5 flex items-start gap-3">
        <img
          src="${escapeHTML(item.imagen)}"
          alt="${escapeHTML(item.nombre)}"
          onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          class="w-14 h-14 rounded-xl object-cover bg-[#dfd6e8] border border-[#C9BBD8] shrink-0"
        />
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="text-sm font-bold text-[#3F0820] truncate">${escapeHTML(item.nombre)}</h4>
            <button
              type="button"
              data-remove-idx="${idx}"
              aria-label="Eliminar ${escapeHTML(item.nombre)}"
              class="remove-item-btn text-[#675274] hover:text-rose-600 p-1 -mt-1 -mr-1 transition"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
          ${tallaHtml}
          <div class="mt-2 flex items-center justify-between">
            <div class="inline-flex items-center rounded-lg border border-[#C9BBD8] bg-[#dfd6e8]/45">
              <button
                type="button"
                data-qty-idx="${idx}"
                data-delta="-1"
                aria-label="Disminuir cantidad"
                class="qty-btn w-7 h-7 flex items-center justify-center text-[#3F0820] hover:bg-[#C9BBD8]/60 rounded-l-lg font-bold transition"
              >−</button>
              <span class="px-2.5 text-xs font-bold text-[#3F0820]">${item.cantidad}</span>
              <button
                type="button"
                data-qty-idx="${idx}"
                data-delta="1"
                aria-label="Aumentar cantidad"
                class="qty-btn w-7 h-7 flex items-center justify-center text-[#3F0820] hover:bg-[#C9BBD8]/60 rounded-r-lg font-bold transition"
              >+</button>
            </div>
            <span class="text-sm font-bold text-[#3F0820]">${formatUSD(lineTotal)}</span>
          </div>
        </div>
      </li>
    `;
  }).join('');
}

function renderAdminProducts() {
  const list = state.adminProducts.length > 0 ? state.adminProducts : state.products;
  el.adminProdCount.textContent = list.length;

  const q = (state.adminSearchQuery || '').trim().toLowerCase();
  const filtered = q
    ? list.filter((p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q)
      )
    : list;

  if (filtered.length === 0) {
    const msg = q
      ? 'No se encontraron productos con esa búsqueda.'
      : 'No hay productos registrados todavía.';
    el.adminProductsList.innerHTML = `<li class="py-6 text-center text-xs text-[#675274]">${msg}</li>`;
    return;
  }

  el.adminProductsList.innerHTML = filtered.map((p) => {
    const isConfirming = state.confirmDeleteId === p.id;
    return `
      <li class="py-3 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <img
            src="${escapeHTML(p.imagen)}"
            alt="${escapeHTML(p.nombre)}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            class="w-12 h-12 rounded-xl object-cover bg-[#dfd6e8] border border-[#C9BBD8] shrink-0"
          />
          <div class="min-w-0">
            <h4 class="text-sm font-bold text-[#3F0820] truncate">
              ${escapeHTML(p.nombre)}
              ${p.oferta ? '<span class="ml-1 px-1.5 py-0.5 text-[10px] rounded bg-[#52AE4C]/15 text-[#3f8a3b]">Entrega inmediata</span>' : ''}
            </h4>
            <p class="text-xs text-[#675274] truncate">
              ${escapeHTML(p.categoria)} · <strong class="text-[#3F0820]">${formatUSD(p.precioUSD)}</strong>
              ${p.tallas.length ? ` · Tallas: ${escapeHTML(p.tallas.join(', '))}` : ''}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-edit-id="${p.id}"
            class="admin-edit-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#dfd6e8] text-[#3F0820] hover:bg-[#C9BBD8] transition"
          >
            Editar
          </button>
          <button
            type="button"
            data-delete-id="${p.id}"
            class="admin-delete-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              isConfirming
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
            }"
          >
            ${isConfirming ? '¿Confirmar?' : 'Eliminar'}
          </button>
        </div>
      </li>
    `;
  }).join('');
}

function renderAdminOrders() {
  el.adminOrdersCount.textContent = state.orders.length;
  if (state.orders.length === 0) {
    el.adminOrdersList.innerHTML = '<li class="bg-white rounded-2xl border border-[#C9BBD8] p-8 text-center text-xs text-[#675274]">Aún no hay pedidos registrados.</li>';
    return;
  }

  const badgeMap = {
    'Pendiente': 'bg-amber-100 text-amber-800',
    'Pagado': 'bg-blue-100 text-blue-800',
    'Entregado': 'bg-[#52AE4C]/15 text-[#3f8a3b]',
    'Cancelado': 'bg-rose-100 text-rose-800'
  };

  el.adminOrdersList.innerHTML = state.orders.map((ord) => {
    const fecha = ord.created_at ? new Date(ord.created_at).toLocaleString('es-VE', { dateStyle: 'short', timeStyle: 'short' }) : '';
    const itemsHtml = (Array.isArray(ord.items) ? ord.items : []).map((it) => {
      const v = it.variante ? ` (${escapeHTML(it.variante)})` : '';
      return `<li>${it.cantidad}x ${escapeHTML(it.nombre)}${v} — ${formatUSD(it.precio_usd * it.cantidad)}</li>`;
    }).join('');
    const badgeCls = badgeMap[ord.estado] || 'bg-[#dfd6e8] text-[#3F0820]';

    return `
      <li class="bg-white rounded-2xl border border-[#C9BBD8] p-4 shadow-xs space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-sm font-extrabold text-[#3F0820]">#${escapeHTML(ord.codigo || ord.id)}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${badgeCls}">${escapeHTML(ord.estado || 'Pendiente')}</span>
            </div>
            <p class="text-xs text-[#675274] mt-0.5">${escapeHTML(ord.cliente_nombre)} · ${escapeHTML(fecha)}</p>
          </div>
          <div class="text-right">
            <span class="block text-sm font-extrabold text-[#3F0820]">${formatUSD(ord.total_usd)}</span>
            ${Number(ord.total_bs) > 0 ? `<span class="block text-[11px] text-[#675274]">Bs. ${Number(ord.total_bs).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>` : ''}
          </div>
        </div>

        <ul class="text-xs text-[#3F0820] bg-[#dfd6e8]/45 rounded-xl p-2.5 space-y-1">
          ${itemsHtml}
        </ul>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div class="text-[#675274]">
            <span><strong>${escapeHTML(ord.metodo_entrega)}</strong>${ord.direccion ? ` (${escapeHTML(ord.direccion)})` : ''}</span>
            <span> · ${escapeHTML(ord.metodo_pago)}</span>
          </div>
          <select
            data-order-id="${ord.id}"
            aria-label="Cambiar estado del pedido"
            class="order-status-select px-2.5 py-1 rounded-lg border border-[#C9BBD8] bg-white text-xs font-semibold text-[#3F0820]"
          >
            <option value="Pendiente" ${ord.estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
            <option value="Pagado" ${ord.estado === 'Pagado' ? 'selected' : ''}>Pagado</option>
            <option value="Entregado" ${ord.estado === 'Entregado' ? 'selected' : ''}>Entregado</option>
            <option value="Cancelado" ${ord.estado === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
          </select>
        </div>
      </li>
    `;
  }).join('');
}

function renderAdminImagePreviews() {
  const imgs = state.formImages.filter((u) => u && u !== FALLBACK_IMAGE);
  el.prodImageUrl.value = imgs.length === 1 ? imgs[0] : (imgs.length > 1 ? JSON.stringify(imgs) : '');
  if (imgs.length === 0) {
    el.prodImagesPreview.innerHTML = '';
    el.prodImagesPreview.classList.add('hidden');
    return;
  }
  el.prodImagesPreview.classList.remove('hidden');
  el.prodImagesPreview.innerHTML = imgs.map((url, idx) => `
    <div class="relative w-16 h-16 rounded-xl overflow-hidden border ${idx === 0 ? 'border-brand ring-2 ring-[#C9BBD8]' : 'border-[#C9BBD8]'} bg-[#dfd6e8] shrink-0 group">
      <img src="${escapeHTML(url)}" alt="Foto ${idx + 1}" data-make-cover="${idx}" title="Tocar para poner de portada" class="w-full h-full object-cover cursor-pointer" />
      ${idx === 0 ? '<span class="absolute bottom-0 inset-x-0 bg-brand text-white text-[9px] font-bold text-center py-0.5">Principal</span>' : ''}
      <button type="button" data-remove-img="${idx}" aria-label="Quitar foto" class="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-[#3F0820]/80 text-white text-xs leading-none flex items-center justify-center hover:bg-rose-600">×</button>
    </div>
  `).join('');
}

function openProductGallery(productId) {
  const product = state.products.find((p) => p.id === productId) || state.offerProducts.find((p) => p.id === productId);
  if (!product) return;
  state.galleryProduct = product;
  state.galleryIndex = state.activeImageIndex[product.id] || 0;
  renderGalleryModal();
  el.galleryModal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeProductGallery() {
  el.galleryModal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
  state.galleryProduct = null;
}

function renderGalleryModal() {
  const p = state.galleryProduct;
  if (!p) return;
  const imgs = Array.isArray(p.imagenes) && p.imagenes.length ? p.imagenes : [p.imagen];
  const idx = ((state.galleryIndex % imgs.length) + imgs.length) % imgs.length;
  state.galleryIndex = idx;
  el.galleryTitle.textContent = p.nombre;
  el.galleryCounter.textContent = `Foto ${idx + 1} de ${imgs.length}`;
  el.galleryMainImg.src = imgs[idx];
  el.galleryPrevBtn.classList.toggle('hidden', imgs.length <= 1);
  el.galleryNextBtn.classList.toggle('hidden', imgs.length <= 1);
  el.galleryThumbs.innerHTML = imgs.length > 1 ? imgs.map((u, i) => `
    <button type="button" data-gallery-idx="${i}" class="w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 ${i === idx ? 'border-brand' : 'border-transparent opacity-70 hover:opacity-100'}">
      <img src="${escapeHTML(u)}" alt="Miniatura ${i + 1}" class="w-full h-full object-cover" />
    </button>
  `).join('') : '';
  el.galleryThumbs.classList.toggle('hidden', imgs.length <= 1);
}

function openSizePicker(product, btnElement) {
  state.sizePickerProductId = product.id;
  state.sizePickerBtn = btnElement || null;
  const activeImg = (Array.isArray(product.imagenes) && product.imagenes[state.activeImageIndex[product.id] || 0]) || product.imagen;
  el.sizePickerImg.src = activeImg;
  el.sizePickerTitle.textContent = product.nombre;
  el.sizePickerPrice.textContent = formatUSD(product.precioUSD);
  el.sizePickerOptions.innerHTML = product.tallas.map((t) => `
    <button
      type="button"
      data-pick-size="${escapeHTML(t)}"
      class="px-4 py-2.5 rounded-xl border border-[#C9BBD8] bg-white hover:border-brand hover:bg-brand-soft hover:text-brand text-sm font-bold text-[#3F0820] transition"
    >
      ${escapeHTML(t)}
    </button>
  `).join('');
  el.sizePickerModal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeSizePicker() {
  el.sizePickerModal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
  state.sizePickerProductId = null;
  state.sizePickerBtn = null;
}

function openCart() {
  el.cartModal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeCart() {
  el.cartModal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

function resetProductForm() {
  el.prodId.value = '';
  el.productForm.reset();
  state.formImages = [];
  renderAdminImagePreviews();
  el.productFormTitle.textContent = 'Agregar nuevo producto';
  el.saveProductBtn.textContent = 'Guardar producto';
  el.cancelEditBtn.classList.add('hidden');
  el.uploadStatus.classList.add('hidden');
}

function fillProductForm(product) {
  el.prodId.value = product.id;
  el.prodName.value = product.nombre;
  el.prodCategory.value = product.categoria;
  el.prodPrice.value = product.precioUSD;
  el.prodSizes.value = product.tallas.join(', ');
  el.prodDesc.value = product.descripcion;
  el.prodOffer.checked = Boolean(product.oferta);
  state.formImages = (Array.isArray(product.imagenes) ? product.imagenes : [product.imagen]).filter((u) => u && u !== FALLBACK_IMAGE);
  renderAdminImagePreviews();
  el.productFormTitle.textContent = `Editando: ${product.nombre}`;
  el.saveProductBtn.textContent = 'Actualizar producto';
  el.cancelEditBtn.classList.remove('hidden');
  el.productForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function switchAdminTab(tabName) {
  state.activeAdminTab = tabName;
  const isProducts = tabName === 'products';
  el.adminTabProducts.classList.toggle('hidden', !isProducts);
  el.adminTabOrders.classList.toggle('hidden', isProducts);

  el.tabProductsBtn.className = isProducts
    ? 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold bg-brand text-white transition'
    : 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold text-[#3F0820] hover:bg-[#dfd6e8]/60 transition';
  el.tabOrdersBtn.className = !isProducts
    ? 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold bg-brand text-white transition flex items-center justify-center gap-1.5'
    : 'flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold text-[#3F0820] hover:bg-[#dfd6e8]/60 transition flex items-center justify-center gap-1.5';

  if (isProducts && state.adminProducts.length === 0) loadAdminProducts();
  if (!isProducts) loadAdminOrders();
}
