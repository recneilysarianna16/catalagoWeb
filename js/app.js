function addToCart(productId, btnElement) {
  const product = state.products.find((p) => p.id === productId) || state.offerProducts.find((p) => p.id === productId);
  if (!product) return;

  const hasMultipleSizes = Array.isArray(product.tallas) && product.tallas.length > 1;
  let variante = state.selectedVariants[productId] || '';
  if (hasMultipleSizes && !variante) {
    openSizePicker(product, btnElement);
    return;
  }
  if (!variante && Array.isArray(product.tallas) && product.tallas.length === 1) {
    variante = product.tallas[0];
  }

  const existing = state.cart.find((item) => item.id === productId && item.variante === variante);

  if (existing) {
    existing.cantidad += 1;
  } else {
    state.cart.push({
      id: product.id,
      nombre: product.nombre,
      precioUSD: Number(product.precioUSD),
      variante,
      tallas: Array.isArray(product.tallas) ? product.tallas : [],
      cantidad: 1,
      imagen: (Array.isArray(product.imagenes) && product.imagenes[state.activeImageIndex[productId] || 0]) || product.imagen
    });
  }

  saveCart();
  renderCart();

  if (btnElement) {
    const originalHTML = btnElement.innerHTML;
    btnElement.innerHTML = '<span>✓ Agregado</span>';
    btnElement.classList.add('bg-emerald-600');
    setTimeout(() => {
      btnElement.innerHTML = originalHTML;
      btnElement.classList.remove('bg-emerald-600');
    }, 850);
  }

  el.floatingCartBtn.classList.remove('animate-pop');
  void el.floatingCartBtn.offsetWidth;
  el.floatingCartBtn.classList.add('animate-pop');

  const labelVariante = variante ? ` (${variante})` : '';
  showToast(`${product.nombre}${labelVariante} agregado`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) state.cart.splice(index, 1);
  saveCart();
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
  showToast('Carrito vaciado');
}

async function sendWhatsAppOrder() {
  if (state.cart.length === 0) return;

  const now = Date.now();
  if (now - state.lastOrderTimestamp < 10000) {
    showToast('Espera unos segundos antes de enviar otro pedido');
    return;
  }

  const missingSizeItem = state.cart.find((item) => Array.isArray(item.tallas) && item.tallas.length > 1 && !item.variante);
  if (missingSizeItem) {
    showToast(`Elige la talla de "${missingSizeItem.nombre}" antes de enviar`);
    return;
  }

  const nombre = el.customerName.value.trim();
  if (!nombre) {
    el.nameError.classList.remove('hidden');
    el.customerName.focus();
    return;
  }
  el.nameError.classList.add('hidden');

  const deliveryEl = document.querySelector('input[name="delivery-method"]:checked');
  const paymentEl = document.querySelector('input[name="payment-method"]:checked');
  const metodoEntrega = deliveryEl ? deliveryEl.value : 'Delivery';
  const metodoPago = paymentEl ? paymentEl.value : 'Pago Móvil';
  const direccion = metodoEntrega === 'Delivery' ? el.customerAddress.value.trim() : '';

  const subtotalUSD = state.cart.reduce((sum, item) => sum + item.precioUSD * item.cantidad, 0);
  const totalBs = Number(state.tasaBCV) > 0 ? Number((subtotalUSD * Number(state.tasaBCV)).toFixed(2)) : 0;
  const showBs = Number(state.tasaBCV) > 0;
  const codigo = await getNextOrderNumber();

  const orderRecord = {
    codigo,
    cliente_nombre: nombre,
    metodo_entrega: metodoEntrega,
    direccion,
    metodo_pago: metodoPago,
    items: state.cart.map((i) => ({
      nombre: i.nombre,
      variante: i.variante || '',
      cantidad: i.cantidad,
      precio_usd: i.precioUSD
    })),
    total_usd: Number(subtotalUSD.toFixed(2)),
    total_bs: totalBs,
    estado: 'Pendiente'
  };

  state.lastOrderTimestamp = now;
  await saveOrderRecord(orderRecord);

  const lineasProductos = state.cart.map((item) => {
    const varianteTexto = item.variante ? ` (${item.variante})` : '';
    const totalLinea = formatUSD(item.precioUSD * item.cantidad);
    return `▪️ ${item.cantidad}x *${item.nombre}*${varianteTexto} — ${totalLinea}`;
  }).join('\n');

  const lineasMensaje = [
    `🛍️ *NUEVO PEDIDO #${codigo} — ${CONFIG_TIENDA.nombreTienda.toUpperCase()}*`,
    ``,
    `👤 *Cliente:* ${nombre}`,
    ``,
    `📦 *Detalle del pedido:*`,
    lineasProductos,
    ``,
    `💵 *Total USD:* ${formatUSD(subtotalUSD)}`
  ];

  if (showBs) {
    lineasMensaje.push(`🇻🇪 *Total Bs. (BCV ${Number(state.tasaBCV).toFixed(2)}):* ${formatBs(subtotalUSD)}`);
  }

  lineasMensaje.push(``, `🚚 *Entrega:* ${metodoEntrega}`);
  if (direccion) {
    lineasMensaje.push(`📍 *Dirección:* ${direccion}`);
  }
  lineasMensaje.push(
    `💳 *Pago:* ${metodoPago}`,
    ``,
    `¡Hola! Quisiera confirmar la disponibilidad de este pedido. 🙏`
  );

  const telefono = String(CONFIG_TIENDA.whatsapp).replace(/\D/g, '');
  const textoCodificado = encodeURIComponent(lineasMensaje.join('\n'));
  const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const url = esMovil
    ? `https://wa.me/${telefono}?text=${textoCodificado}`
    : `https://web.whatsapp.com/send?phone=${telefono}&text=${textoCodificado}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

async function showAdminView() {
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
    loadAdminProducts();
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

async function handleImagesUpload(fileList) {
  const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith('image/'));
  if (files.length === 0) return;

  state.isUploadingImage = true;
  el.uploadStatus.classList.remove('hidden');
  el.uploadLabel.textContent = 'Subiendo...';

  let done = 0;
  const total = files.length;
  const uploadedUrls = [];

  const uploadOne = async (file, idx) => {
    const compressed = await compressImageToBlob(file, 800, 0.78);
    if (supabaseClient && state.adminUser) {
      const filePath = `prod_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}.${compressed.ext}`;
      const { error: uploadErr } = await supabaseClient.storage
        .from('productos')
        .upload(filePath, compressed.blob, { upsert: true, contentType: compressed.blob.type || 'image/webp' });
      if (uploadErr) throw uploadErr;
      const { data: pubData } = supabaseClient.storage.from('productos').getPublicUrl(filePath);
      uploadedUrls.push(pubData.publicUrl);
    } else {
      const dataUrl = await new Promise((res) => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.onerror = () => res('');
        r.readAsDataURL(compressed.blob || file);
      });
      if (dataUrl) uploadedUrls.push(dataUrl);
    }
    done += 1;
    el.uploadStatus.textContent = `Subidas ${done} de ${total} fotos...`;
  };

  try {
    el.uploadStatus.textContent = `Optimizando y subiendo ${total} ${total === 1 ? 'foto' : 'fotos'}...`;
    for (let i = 0; i < files.length; i += 3) {
      const chunk = files.slice(i, i + 3);
      await Promise.all(chunk.map((f, j) => uploadOne(f, i + j)));
    }
    state.formImages = [...state.formImages, ...uploadedUrls];
    renderAdminImagePreviews();
    el.uploadStatus.textContent = `${uploadedUrls.length} ${uploadedUrls.length === 1 ? 'foto subida' : 'fotos subidas'} correctamente.`;
  } catch (err) {
    el.uploadStatus.textContent = `Error al subir: ${err.message}`;
  } finally {
    el.uploadLabel.textContent = 'Subir fotos';
    el.prodImageFile.value = '';
    state.isUploadingImage = false;
  }
}

function setupEventListeners() {
  el.menuToggleBtn.addEventListener('click', () => {
    el.mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.menu-nav-link').forEach((link) => {
    link.addEventListener('click', () => el.mobileMenu.classList.add('hidden'));
  });

  el.heroOffersBtn.addEventListener('click', () => {
    if (state.offerProducts && state.offerProducts.length > 0) {
      state.activeCategory = 'Entrega inmediata';
      renderCategories();
      fetchProductsPage(true);
    }
    const target = el.ofertasSection.classList.contains('hidden')
      ? document.getElementById('catalogo')
      : el.ofertasSection;
    target.scrollIntoView({ behavior: 'smooth' });
  });

  el.categoryCards.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-card-btn');
    if (!btn) return;
    state.activeCategory = btn.dataset.jumpCategory;
    renderCategories();
    fetchProductsPage(true);
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  });

  el.exploreCategorySelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (!val) return;
    state.activeCategory = val;
    renderCategories();
    fetchProductsPage(true);
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
    e.target.value = '';
  });

  el.toggleAllCatsBtn.addEventListener('click', () => {
    state.showAllCategoryCards = !state.showAllCategoryCards;
    renderCategoryCards();
  });

  el.categoryFilters.addEventListener('change', (e) => {
    const sel = e.target.closest('#catalog-category-select');
    if (!sel) return;
    state.activeCategory = sel.value || 'Todos';
    renderCategories();
    fetchProductsPage(true);
  });

  el.offersCarousel.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) addToCart(Number(addBtn.dataset.addId), addBtn);
  });

  let searchTimer = null;
  el.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    el.clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => fetchProductsPage(true), 300);
  });

  el.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.classList.add('hidden');
    fetchProductsPage(true);
  });

  el.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.category-btn');
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategories();
    fetchProductsPage(true);
  });

  el.resetFiltersBtn.addEventListener('click', () => {
    state.searchQuery = '';
    state.activeCategory = 'Todos';
    el.searchInput.value = '';
    el.clearSearchBtn.classList.add('hidden');
    renderCategories();
    fetchProductsPage(true);
  });

  el.paginationControls.addEventListener('click', (e) => {
    const btn = e.target.closest('.pag-btn');
    if (!btn || btn.disabled) return;
    const page = Number(btn.dataset.page);
    if (!page || page === state.currentPage) return;
    fetchProductsPage(page, true);
  });

  el.productsGrid.addEventListener('click', (e) => {
    const variantBtn = e.target.closest('.variant-btn');
    if (variantBtn) {
      const productId = Number(variantBtn.dataset.productId);
      state.selectedVariants[productId] = variantBtn.dataset.variant;
      renderProducts();
      return;
    }
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) addToCart(Number(addBtn.dataset.addId), addBtn);
  });

  el.floatingCartBtn.addEventListener('click', openCart);
  el.headerCartBtn.addEventListener('click', openCart);
  el.closeCartBtn.addEventListener('click', closeCart);
  el.cartBackdrop.addEventListener('click', closeCart);
  el.clearCartBtn.addEventListener('click', clearCart);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !el.cartModal.classList.contains('hidden')) {
      closeCart();
    }
  });

  el.cartItemsList.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('.qty-btn');
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.delta));
      return;
    }
    const removeBtn = e.target.closest('.remove-item-btn');
    if (removeBtn) removeCartItem(Number(removeBtn.dataset.removeIdx));
  });

  el.customerName.addEventListener('input', () => {
    if (el.customerName.value.trim()) el.nameError.classList.add('hidden');
  });

  el.sendWhatsappBtn.addEventListener('click', sendWhatsAppOrder);

  document.querySelectorAll('input[name="delivery-method"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      el.deliveryAddressWrap.classList.toggle('hidden', e.target.value !== 'Delivery');
    });
  });

  el.tabProductsBtn.addEventListener('click', () => switchAdminTab('products'));
  el.tabOrdersBtn.addEventListener('click', () => switchAdminTab('orders'));
  el.refreshOrdersBtn.addEventListener('click', loadAdminOrders);
  el.ordersStatusFilter.addEventListener('change', (e) => {
    state.ordersFilter = e.target.value;
    loadAdminOrders();
  });
  el.adminOrdersList.addEventListener('change', (e) => {
    const sel = e.target.closest('.order-status-select');
    if (sel) updateOrderStatus(sel.dataset.orderId, sel.value);
  });

  el.openAdminBtn.addEventListener('click', showAdminView);
  el.backToStoreBtn.addEventListener('click', showStoreView);
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') showAdminView();
    else showStoreView();
  });

  el.adminLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!supabaseClient) return;
    el.loginError.classList.add('hidden');
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: el.adminEmail.value.trim(),
        password: el.adminPassword.value
      });
      if (error) throw error;
      state.adminUser = data.user;
      showAdminView();
      showToast('Sesión iniciada');
    } catch (err) {
      el.loginError.textContent = 'Correo o contraseña incorrectos.';
      el.loginError.classList.remove('hidden');
    }
  });

  el.adminLogoutBtn.addEventListener('click', async () => {
    if (supabaseClient) await supabaseClient.auth.signOut();
    state.adminUser = null;
    showAdminView();
    showToast('Sesión cerrada');
  });

  el.syncBcvBtn.addEventListener('click', () => fetchLiveBCVRate(true));

  el.bcvForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nuevaTasa = Number(el.adminBcvInput.value);
    if (isNaN(nuevaTasa) || nuevaTasa < 0) return;

    if (supabaseClient && state.adminUser) {
      try {
        const { error } = await supabaseClient.from('configuracion').upsert({ id: 1, tasa_bcv: nuevaTasa });
        if (error) throw error;
        state.tasaBCV = nuevaTasa;
        renderHeaderRates();
        showToast('Tasa BCV actualizada en Supabase');
      } catch (err) {
        showToast(`Error: ${err.message}`);
      }
    } else {
      state.tasaBCV = nuevaTasa;
      saveDemoData();
      renderHeaderRates();
      showToast('Tasa BCV actualizada (Modo Demo)');
    }
  });

  el.adminLogoFile.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const compressed = await compressImageToBlob(file, 400, 0.85);
    if (supabaseClient && state.adminUser) {
      el.uploadLogoLabel.textContent = 'Subiendo...';
      el.uploadLogoStatus.textContent = 'Optimizando y subiendo logo...';
      try {
        const filePath = `logo_tienda_${Date.now()}.${compressed.ext}`;
        const { error: upErr } = await supabaseClient.storage
          .from('productos')
          .upload(filePath, compressed.blob, { upsert: true, contentType: compressed.blob.type || 'image/webp' });
        if (upErr) throw upErr;
        const { data: pubData } = supabaseClient.storage.from('productos').getPublicUrl(filePath);
        el.adminLogoUrl.value = pubData.publicUrl;
        state.logoUrl = pubData.publicUrl;
        renderStoreLogo();
        el.uploadLogoStatus.textContent = 'Logo subido. Pulsa "Guardar logo" para confirmar.';
      } catch (err) {
        el.uploadLogoStatus.textContent = `Error al subir: ${err.message}`;
      } finally {
        el.uploadLogoLabel.textContent = 'Subir logo';
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        el.adminLogoUrl.value = reader.result;
        state.logoUrl = reader.result;
        renderStoreLogo();
        el.uploadLogoStatus.textContent = 'Vista previa cargada. Pulsa "Guardar logo".';
      };
      reader.readAsDataURL(file);
    }
  });

  el.logoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newLogoUrl = el.adminLogoUrl.value.trim();
    if (supabaseClient && state.adminUser) {
      try {
        const { error } = await supabaseClient
          .from('configuracion')
          .upsert({ id: 1, tasa_bcv: state.tasaBCV, logo_url: newLogoUrl });
        if (error) throw error;
        state.logoUrl = newLogoUrl;
        renderStoreLogo();
        showToast('Logo guardado en Supabase');
      } catch (err) {
        showToast(`Error: ${err.message}`);
      }
    } else {
      state.logoUrl = newLogoUrl;
      try {
        localStorage.setItem(STORAGE_DEMO_LOGO_KEY, newLogoUrl);
      } catch (err) {}
      renderStoreLogo();
      showToast('Logo guardado (Modo Demo)');
    }
  });

  el.prodImageFile.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) handleImagesUpload(e.target.files);
  });

  el.prodImagesPreview.addEventListener('click', (e) => {
    const rmBtn = e.target.closest('[data-remove-img]');
    if (rmBtn) {
      const idx = Number(rmBtn.dataset.removeImg);
      state.formImages.splice(idx, 1);
      renderAdminImagePreviews();
      return;
    }
    const coverImg = e.target.closest('[data-make-cover]');
    if (coverImg) {
      const idx = Number(coverImg.dataset.makeCover);
      if (idx > 0 && idx < state.formImages.length) {
        const [picked] = state.formImages.splice(idx, 1);
        state.formImages.unshift(picked);
        renderAdminImagePreviews();
      }
    }
  });

  el.productsGrid.addEventListener('click', (e) => {
    const navBtn = e.target.closest('.card-img-nav-btn');
    if (navBtn) {
      const pid = Number(navBtn.dataset.productId);
      const prod = state.products.find((p) => p.id === pid);
      if (!prod || !prod.imagenes || prod.imagenes.length <= 1) return;
      const cur = state.activeImageIndex[pid] || 0;
      const delta = navBtn.dataset.imgNav === 'next' ? 1 : -1;
      state.activeImageIndex[pid] = (cur + delta + prod.imagenes.length) % prod.imagenes.length;
      renderProducts();
      return;
    }
    const openImg = e.target.closest('[data-open-gallery]');
    if (openImg) {
      openProductGallery(Number(openImg.dataset.openGallery));
    }
  });

  el.galleryCloseBtn.addEventListener('click', closeProductGallery);
  el.galleryModal.addEventListener('click', (e) => {
    if (e.target === el.galleryModal) closeProductGallery();
  });
  el.galleryPrevBtn.addEventListener('click', () => {
    state.galleryIndex -= 1;
    renderGalleryModal();
  });
  el.galleryNextBtn.addEventListener('click', () => {
    state.galleryIndex += 1;
    renderGalleryModal();
  });
  el.galleryThumbs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gallery-idx]');
    if (btn) {
      state.galleryIndex = Number(btn.dataset.galleryIdx);
      renderGalleryModal();
    }
  });

  el.sizePickerClose.addEventListener('click', closeSizePicker);
  el.sizePickerModal.addEventListener('click', (e) => {
    if (e.target === el.sizePickerModal) closeSizePicker();
  });
  el.sizePickerOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick-size]');
    if (!btn || !state.sizePickerProductId) return;
    const pid = state.sizePickerProductId;
    const triggerBtn = state.sizePickerBtn;
    state.selectedVariants[pid] = btn.dataset.pickSize;
    closeSizePicker();
    renderProducts();
    addToCart(pid, triggerBtn);
  });

  el.cartItemsList.addEventListener('change', (e) => {
    const sel = e.target.closest('.cart-size-select');
    if (!sel) return;
    const idx = Number(sel.dataset.cartSizeIdx);
    if (state.cart[idx]) {
      state.cart[idx].variante = sel.value;
      saveCart();
      renderCart();
    }
  });

  el.cancelEditBtn.addEventListener('click', resetProductForm);

  el.adminSearchInput.addEventListener('input', (e) => {
    state.adminSearchQuery = e.target.value;
    renderAdminProducts();
  });

  el.adminRefreshProdsBtn.addEventListener('click', () => {
    loadAdminProducts();
  });

  el.productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.isSavingProduct) return;
    if (state.isUploadingImage) {
      showToast('Espera un segundo a que termine de subir la foto');
      return;
    }
    const editId = el.prodId.value ? Number(el.prodId.value) : null;
    const tallasArr = el.prodSizes.value.split(',').map((t) => t.trim()).filter(Boolean);

    const payload = {
      nombre: el.prodName.value.trim(),
      categoria: el.prodCategory.value.trim(),
      precio_usd: Number(el.prodPrice.value),
      oferta: el.prodOffer.checked,
      descripcion: el.prodDesc.value.trim(),
      tallas: tallasArr,
      imagen_url: serializeProductImages(
        state.formImages.length ? state.formImages : parseProductImages(el.prodImageUrl.value)
      )
    };

    if (supabaseClient && state.adminUser) {
      state.isSavingProduct = true;
      const prevLabel = el.saveProductBtn.textContent;
      el.saveProductBtn.disabled = true;
      el.saveProductBtn.textContent = 'Guardando...';
      try {
        const runSave = async (dataToSave) => {
          if (editId) {
            return supabaseClient.from('productos').update(dataToSave).eq('id', editId).select().single();
          }
          return supabaseClient.from('productos').insert([dataToSave]).select().single();
        };

        let { data: savedRow, error } = await runSave(payload);
        if (error && String(error.message).includes('oferta')) {
          const { oferta, ...payloadSinOferta } = payload;
          ({ data: savedRow, error } = await runSave(payloadSinOferta));
        }
        if (error) throw error;

        const normalized = normalizeProduct(savedRow || { id: editId || Date.now(), ...payload });
        if (editId) {
          const idx = state.products.findIndex((p) => p.id === editId);
          if (idx !== -1) state.products[idx] = normalized;
          const aIdx = state.adminProducts.findIndex((p) => p.id === editId);
          if (aIdx !== -1) state.adminProducts[aIdx] = normalized;
        } else {
          state.products.unshift(normalized);
          state.adminProducts.unshift(normalized);
          state.totalProductsCount = (state.totalProductsCount || 0) + 1;
        }
        if (normalized.categoria && !state.categories.includes(normalized.categoria)) {
          state.categories.push(normalized.categoria);
        }
        state.categoryCounts[normalized.categoria] = (state.categoryCounts[normalized.categoria] || 0) + (editId ? 0 : 1);
        if (normalized.oferta) {
          state.offerProducts = [normalized, ...state.offerProducts.filter((p) => p.id !== normalized.id)].slice(0, 15);
        } else {
          state.offerProducts = state.offerProducts.filter((p) => p.id !== normalized.id);
        }

        state.pageCache = {};
        initDefaultVariants();
        renderCategories();
        renderCategoryCards();
        renderOffersCarousel();
        renderProducts();
        renderAdminProducts();
        refreshOfflineCatalogBackup();

        showToast(editId ? 'Producto actualizado' : 'Producto agregado');
        resetProductForm();
      } catch (err) {
        showToast(`Error al guardar: ${err.message}`);
      } finally {
        state.isSavingProduct = false;
        el.saveProductBtn.disabled = false;
        if (!el.prodId.value) el.saveProductBtn.textContent = 'Guardar producto';
        else el.saveProductBtn.textContent = prevLabel;
      }
    } else {
      if (editId) {
        const idx = state.products.findIndex((p) => p.id === editId);
        if (idx !== -1) state.products[idx] = normalizeProduct({ id: editId, ...payload });
        showToast('Producto actualizado (Demo)');
      } else {
        const nextId = state.products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
        state.products.push(normalizeProduct({ id: nextId, ...payload }));
        showToast('Producto agregado (Demo)');
      }
      saveDemoData();
      resetProductForm();
      initDefaultVariants();
      renderCategories();
      renderCategoryCards();
      renderOffersCarousel();
      renderProducts();
      renderAdminProducts();
    }
  });

  el.adminProductsList.addEventListener('click', async (e) => {
    const editBtn = e.target.closest('.admin-edit-btn');
    if (editBtn) {
      const prod = state.adminProducts.find((p) => p.id === Number(editBtn.dataset.editId))
        || state.products.find((p) => p.id === Number(editBtn.dataset.editId));
      if (prod) fillProductForm(prod);
      return;
    }

    const delBtn = e.target.closest('.admin-delete-btn');
    if (delBtn) {
      const id = Number(delBtn.dataset.deleteId);
      if (state.confirmDeleteId !== id) {
        state.confirmDeleteId = id;
        renderAdminProducts();
        return;
      }
      state.confirmDeleteId = null;

      if (supabaseClient && state.adminUser) {
        try {
          const { error } = await supabaseClient.from('productos').delete().eq('id', id);
          if (error) throw error;
          state.adminProducts = state.adminProducts.filter((p) => p.id !== id);
          state.products = state.products.filter((p) => p.id !== id);
          state.pageCache = {};
          showToast('Producto eliminado');
          renderAdminProducts();
          await loadStoreData();
        } catch (err) {
          showToast(`Error: ${err.message}`);
        }
      } else {
        state.products = state.products.filter((p) => p.id !== id);
        saveDemoData();
        renderCategories();
        renderCategoryCards();
        renderOffersCarousel();
        renderProducts();
        renderAdminProducts();
        showToast('Producto eliminado (Demo)');
      }
    }
  });
}

async function init() {
  applyBrandTheme(CONFIG_TIENDA.colorPrincipal);
  document.title = `${CONFIG_TIENDA.nombreTienda} — Catálogo Online`;
  el.storeName.textContent = CONFIG_TIENDA.nombreTienda;
  el.storeLogoLetter.textContent = (CONFIG_TIENDA.nombreTienda || 'T').charAt(0).toUpperCase();
  el.heroTitle.textContent = CONFIG_TIENDA.heroTitulo || 'Descubre tu estilo único';
  el.storeSlogan.textContent = CONFIG_TIENDA.eslogan;

  renderFaqsAndFooter();
  loadCart();
  setupEventListeners();
  await loadStoreData();

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('online', () => {
    showToast('Conexión restablecida; actualizando catálogo');
    loadStoreData();
  });

  window.addEventListener('offline', () => {
    showToast('Sin conexión: usando catálogo guardado');
    loadOfflineSnapshot();
    renderHeaderRates();
    renderCategories();
    renderCategoryCards();
    renderOffersCarousel();
    fetchProductsPage(true);
  });

  if (window.location.hash === '#admin') {
    showAdminView();
  }
}

init();
