// Puente de compatibilidad para el panel #admin (basado en el respaldo de Ari Fashion)
export function initAdminModule(ctx) {
  const {
    getSupabase,
    state,
    el,
    FALLBACK_IMAGE,
    escapeHTML,
    formatUSD,
    showToast,
    normalizeProduct,
    compressImageToBlob,
    serializeProductImages,
    parseProductImages,
    saveDemoData,
    loadStoreData,
    fetchProductsPage,
    renderHeaderRates,
    renderCategories,
    renderCategoryCards,
    renderOffersCarousel,
    renderProducts,
    renderStoreLogo,
    refreshOfflineCatalogBackup,
    initDefaultVariants,
    fetchLiveBCVRate,
    loadAdminOrders,
    updateOrderStatus,
    switchAdminTab,
    getDemoProductsAll
  } = ctx;

  function getClient() {
    return typeof getSupabase === 'function' ? getSupabase() : null;
  }

  async function showAdminView() {
    const supabaseClient = getClient();
    el.storeView.classList.add('hidden');
    el.adminView.classList.remove('hidden');
    window.location.hash = 'admin';

    if (supabaseClient) {
      el.demoBanner.classList.add('hidden');
      try {
        const { data } = await supabaseClient.auth.getSession();
        state.adminUser = data && data.session ? data.session.user : null;
      } catch (e) {
        state.adminUser = null;
      }

      if (state.adminUser) {
        el.adminModeLabel.textContent = `Conectado como ${state.adminUser.email}`;
        el.adminLoginBox.classList.add('hidden');
        el.adminDashboard.classList.remove('hidden');
        el.adminLogoutBtn.classList.remove('hidden');
      } else {
        el.adminModeLabel.textContent = 'Base de datos Supabase';
        el.adminLoginBox.classList.remove('hidden');
        el.adminDashboard.classList.add('hidden');
        el.adminLogoutBtn.classList.add('hidden');
      }
    } else {
      el.adminModeLabel.textContent = 'Modo Demo Local (sin Supabase aún)';
      el.adminLoginBox.classList.add('hidden');
      el.adminDashboard.classList.remove('hidden');
      el.adminLogoutBtn.classList.add('hidden');
      el.demoBanner.classList.remove('hidden');
    }

    if (state.adminUser || !supabaseClient) {
      await loadAdminProducts();
    } else {
      renderAdminProducts();
    }
  }

  function showStoreView() {
    el.adminView.classList.add('hidden');
    el.storeView.classList.remove('hidden');
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    renderHeaderRates();
    renderCategories();
    renderCategoryCards();
    renderOffersCarousel();
    renderProducts();
  }

  async function loadAdminProducts() {
    const supabaseClient = getClient();
    if (state.isLoadingAdminProducts) return;
    state.isLoadingAdminProducts = true;

    if (state.adminProducts.length === 0) {
      el.adminProductsList.innerHTML =
        '<li class="py-6 text-center text-xs text-slate-500">Cargando todos los productos...</li>';
    }

    if (supabaseClient && navigator.onLine) {
      try {
        const allRows = [];
        let from = 0;
        const step = 1000;
        while (true) {
          const { data, error } = await supabaseClient
            .from('productos')
            .select('*')
            .order('id', { ascending: false })
            .range(from, from + step - 1);
          if (error) throw error;
          if (!data || data.length === 0) break;
          allRows.push(...data);
          if (data.length < step) break;
          from += step;
        }
        state.adminProducts = allRows.map(normalizeProduct);
      } catch (err) {
        if (state.adminProducts.length === 0) {
          state.adminProducts = state.offlineProducts.length
            ? [...state.offlineProducts]
            : [...state.products];
        }
        showToast('No se pudieron cargar todos los productos; usando copia local');
      } finally {
        state.isLoadingAdminProducts = false;
      }
    } else {
      state.adminProducts = state.offlineProducts.length
        ? [...state.offlineProducts]
        : getDemoProductsAll();
      state.isLoadingAdminProducts = false;
    }

    renderAdminProducts();
  }

  function renderAdminProducts() {
    const list = state.adminProducts.length > 0 ? state.adminProducts : state.products;
    el.adminProdCount.textContent = list.length;

    const q = (state.adminSearchQuery || '').trim().toLowerCase();
    const filtered = q
      ? list.filter(
          (p) =>
            p.nombre.toLowerCase().includes(q) ||
            p.categoria.toLowerCase().includes(q)
        )
      : list;

    if (filtered.length === 0) {
      const msg = q
        ? 'No se encontraron productos con esa búsqueda.'
        : 'No hay productos registrados todavía.';
      el.adminProductsList.innerHTML = `<li class="py-6 text-center text-xs text-slate-500">${msg}</li>`;
      return;
    }

    el.adminProductsList.innerHTML = filtered
      .map((p) => {
        const isConfirming = state.confirmDeleteId === p.id;
        return `
          <li class="py-3 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <img
                src="${escapeHTML(p.imagen)}"
                alt="${escapeHTML(p.nombre)}"
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
                class="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
              />
              <div class="min-w-0">
                <h4 class="text-sm font-bold text-slate-900 truncate">
                  ${escapeHTML(p.nombre)}
                  ${p.oferta ? '<span class="ml-1 px-1.5 py-0.5 text-[10px] rounded bg-emerald-100 text-emerald-700">Entrega inmediata</span>' : ''}
                </h4>
                <p class="text-xs text-slate-500 truncate">
                  ${escapeHTML(p.categoria)} · <strong class="text-slate-800">${formatUSD(p.precioUSD)}</strong>
                  ${p.tallas.length ? ` · Tallas: ${escapeHTML(p.tallas.join(', '))}` : ''}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-edit-id="${p.id}" class="admin-edit-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition">Editar</button>
              <button type="button" data-delete-id="${p.id}" class="admin-delete-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                isConfirming ? 'bg-rose-600 text-white hover:bg-rose-700' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
              }">${isConfirming ? '¿Confirmar?' : 'Eliminar'}</button>
            </div>
          </li>
        `;
      })
      .join('');
  }

  // Navegación y Auth
  el.openAdminBtn?.addEventListener('click', showAdminView);
  el.backToStoreBtn?.addEventListener('click', showStoreView);
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') showAdminView();
    else showStoreView();
  });

  el.adminLoginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const supabaseClient = getClient();
    if (!supabaseClient) return;
    el.loginError.classList.add('hidden');
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: el.adminEmail.value.trim(),
        password: el.adminPassword.value
      });
      if (error) throw error;
      state.adminUser = data.user;
      await showAdminView();
      showToast('Sesión iniciada');
    } catch (err) {
      el.loginError.textContent = 'Correo o contraseña incorrectos.';
      el.loginError.classList.remove('hidden');
    }
  });

  el.adminLogoutBtn?.addEventListener('click', async () => {
    const supabaseClient = getClient();
    if (supabaseClient) await supabaseClient.auth.signOut();
    state.adminUser = null;
    await showAdminView();
    showToast('Sesión cerrada');
  });

  if (window.location.hash === '#admin') {
    showAdminView();
  }

  return { showAdminView, showStoreView, loadAdminProducts, renderAdminProducts };
}
