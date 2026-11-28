(() => {
  const CART_STORAGE_KEY = "montech_cart_v2";
  const THEME_STORAGE_KEY = "montech_theme_v1";

  let activeCategory = "all";
  let searchQuery = "";
  let sortMode = "featured";
  let calcMode = "ups";
  let cart = loadCart();
  let currentModalProductId = null;

  // Elementos del DOM
  const productsGrid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const filterBar = document.getElementById("filterBar");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  const calcDevicesEl = document.getElementById("calcDevices");
  const calcModeEl = document.getElementById("calcMode");
  const calcResultEl = document.getElementById("calcResult");

  const cartCount = document.getElementById("cartCount");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartDrawerBackdrop = document.getElementById("cartDrawerBackdrop");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartFooterEl = document.getElementById("cartFooter");
  const cartClientName = document.getElementById("cartClientName");
  const cartClientCity = document.getElementById("cartClientCity");
  const checkoutWaBtn = document.getElementById("checkoutWaBtn");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");

  const productModal = document.getElementById("productModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalImage = document.getElementById("modalImage");
  const modalCategory = document.getElementById("modalCategory");
  const modalStock = document.getElementById("modalStock");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalOldPrice = document.getElementById("modalOldPrice");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalAddBtn = document.getElementById("modalAddBtn");
  const modalWaBtn = document.getElementById("modalWaBtn");

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const contactForm = document.getElementById("contactForm");
  const toastEl = document.getElementById("toast");

  function formatPrice(amount) {
    if (!STORE_CONFIG.showPrices) return "Consultar precio";
    return `${STORE_CONFIG.currencySymbol}${Number(amount).toLocaleString("es-PE")}`;
  }

  function buildWhatsAppUrl(message) {
    const cleanPhone = STORE_CONFIG.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  let toastTimer = null;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  // ---------------- Tema Claro / Oscuro ----------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignorar
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
    } catch {
      saved = "dark";
    }
    applyTheme(saved);
  }

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // ---------------- Datos de la tienda ----------------
  function hydrateStoreInfo() {
    document.getElementById("currentYear").textContent = new Date().getFullYear();
    document.getElementById("contactPhone").textContent = STORE_CONFIG.phoneDisplay;
    document.getElementById("contactEmail").textContent = STORE_CONFIG.email;
    document.getElementById("contactHours").textContent = STORE_CONFIG.hours;
    document.getElementById("contactAddress").textContent = STORE_CONFIG.address;

    const generalMsg = `Hola ${STORE_CONFIG.brandName}, quiero información y precios en Soles sobre Starlink / Forza.`;
    const waUrl = buildWhatsAppUrl(generalMsg);

    document.getElementById("waFloatBtn").href = waUrl;
    const heroBtn = document.getElementById("heroWhatsappBtn");
    heroBtn.href = waUrl;
    heroBtn.target = "_blank";
    heroBtn.rel = "noopener noreferrer";

    const phoneLink = document.getElementById("contactPhoneLink");
    if (phoneLink) phoneLink.href = waUrl;

    const emailLink = document.getElementById("contactEmailLink");
    if (emailLink) emailLink.href = `mailto:${STORE_CONFIG.email}`;

    const addressLink = document.getElementById("contactAddressLink");
    if (addressLink) {
      addressLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_CONFIG.address + ", Perú")}`;
    }
  }

  // ---------------- Catálogo, filtros y ordenamiento ----------------
  function getFilteredProducts() {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === "all" || product.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${product.name} ${product.brand} ${product.categoryLabel} ${product.shortDesc} ${product.specs.join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });

    if (sortMode === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => (a.featuredOrder || 99) - (b.featuredOrder || 99));
  }

  function renderProducts() {
    const items = getFilteredProducts();
    productsGrid.innerHTML = "";

    if (items.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    const fragment = document.createDocumentFragment();
    items.forEach((product) => {
      const isForza = product.brand.toLowerCase().includes("forza") || product.category === "combos";
      const tagClass = isForza ? "tag--amber" : "tag--cyan";
      const stockClass = product.stockStatus === "on_order" ? "stock-pill stock-pill--order" : "stock-pill";
      const hasOldPrice = STORE_CONFIG.showPrices && product.oldPrice && product.oldPrice > product.price;

      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-card__media" data-view-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ""}
        </div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span class="tag ${tagClass}">${product.brand}</span>
            <span class="${stockClass}">${product.stockLabel || "En stock"}</span>
          </div>
          <h3 class="product-card__title" data-view-id="${product.id}">${product.name}</h3>
          <p class="product-card__desc">${product.shortDesc}</p>
          <div class="product-card__foot">
            <div class="price-stack">
              ${hasOldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ""}
              <span class="product-card__price ${STORE_CONFIG.showPrices ? "" : "product-card__price--consult"}">
                ${formatPrice(product.price)}
              </span>
            </div>
            <div class="product-card__btns">
              <button class="btn btn--ghost btn--sm" type="button" data-view-id="${product.id}">Ver</button>
              <button class="btn btn--primary btn--sm" type="button" data-add-id="${product.id}">+ Agregar</button>
            </div>
          </div>
        </div>
      `;
      fragment.appendChild(card);
    });

    productsGrid.appendChild(fragment);
  }

  // ---------------- Calculadora / Asistente Forza ----------------
  function updateCalculator() {
    const checked = Array.from(calcDevicesEl.querySelectorAll("input:checked"));
    const totalWatts = checked.reduce((sum, input) => sum + Number(input.value), 0);
    const deviceNames = checked.map((input) => input.dataset.label);

    if (totalWatts === 0) {
      calcResultEl.innerHTML = `
        <div class="cart-empty">
          <p>Selecciona al menos un equipo a la izquierda para ver nuestra recomendación Forza.</p>
        </div>
      `;
      return;
    }

    // Margen de seguridad del 25% y factor de potencia ~0.6
    const recommendedVA = Math.ceil((totalWatts * 1.25) / 0.6 / 50) * 50;

    let recommendedId = "forza-nt-751";
    let reason = "";

    if (calcMode === "ups") {
      if (totalWatts <= 260) {
        recommendedId = "forza-nt-751";
        reason = "Ideal para tu consumo: ofrece regulación AVR y respaldo de batería suficiente para que no se corte tu conexión ante apagones.";
      } else {
        recommendedId = "forza-sl-1002";
        reason = "Por la carga seleccionada te recomendamos el UPS de 1000VA con pantalla LCD, mayor potencia (600W) y monitoreo en tiempo real.";
      }
    } else {
      if (totalWatts <= 420) {
        recommendedId = "forza-fvr-1202";
        reason = "El FVR-1202 (1200VA / 600W) estabiliza picos y bajas de voltaje con amplio margen para tus equipos conectados.";
      } else {
        recommendedId = "forza-fvr-2202";
        reason = "Por tu potencia combinada, el FVR-2202 (2200VA / 1100W) brinda máxima holgura y protección contra sobretensiones.";
      }
    }

    const product = PRODUCTS.find((p) => p.id === recommendedId) || PRODUCTS[0];
    const waMsg = `Hola ${STORE_CONFIG.brandName}, usé el asistente Forza para proteger: ${deviceNames.join(", ")} (~${totalWatts}W). Me recomendó: ${product.name}. ¿Tienen stock disponible?`;

    calcResultEl.innerHTML = `
      <div>
        <span class="tag tag--amber" style="margin-bottom: 0.75rem;">Recomendación Montech</span>
        <div class="calc-result__metrics">
          <div class="calc-metric">
            <span>Consumo estimado</span>
            <strong>${totalWatts} W</strong>
          </div>
          <div class="calc-metric">
            <span>Capacidad sugerida</span>
            <strong>${recommendedVA} VA+</strong>
          </div>
        </div>
      </div>

      <div class="calc-rec">
        <img src="${product.image}" alt="${product.name}" />
        <div>
          <h4>${product.name}</h4>
          <div class="calc-rec__price">${formatPrice(product.price)}</div>
        </div>
      </div>

      <p class="calc-rec__reason">${reason}</p>

      <div class="calc-result__actions">
        <button type="button" class="btn btn--primary btn--sm" data-calc-add="${product.id}">
          + Agregar a cotización
        </button>
        <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">
          Consultar por WhatsApp
        </a>
      </div>
    `;
  }

  calcDevicesEl.addEventListener("change", updateCalculator);
  calcModeEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    calcMode = btn.dataset.mode;
    calcModeEl.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
    });
    updateCalculator();
  });

  calcResultEl.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-calc-add]");
    if (!addBtn) return;
    addToCart(addBtn.dataset.calcAdd);
    openCart();
  });

  // ---------------- Carrito ----------------
  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveCart();
    renderCart();
    showToast(`Agregado: ${product.name}`);
  }

  function updateQty(productId, delta) {
    const existing = cart.find((item) => item.id === productId);
    if (!existing) return;

    existing.qty += delta;
    if (existing.qty <= 0) {
      cart = cart.filter((item) => item.id !== productId);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
    renderCart();
  }

  function buildQuoteText() {
    const clientName = cartClientName.value.trim();
    const clientCity = cartClientCity.value.trim();

    const lines = [`Hola ${STORE_CONFIG.brandName}, me gustaría cotizar los siguientes productos:`];
    if (clientName) lines.push(`Cliente: ${clientName}`);
    if (clientCity) lines.push(`Ciudad / Distrito: ${clientCity}`);
    lines.push("");

    let total = 0;

    cart.forEach((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return;
      const lineTotal = product.price * entry.qty;
      total += lineTotal;
      if (STORE_CONFIG.showPrices) {
        lines.push(`• ${entry.qty}x ${product.name} (${formatPrice(lineTotal)})`);
      } else {
        lines.push(`• ${entry.qty}x ${product.name}`);
      }
    });

    if (STORE_CONFIG.showPrices) {
      lines.push(`\nTotal estimado: ${formatPrice(total)}`);
    }
    lines.push("¿Tienen stock disponible y costo de envío?");
    return lines.join("\n");
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Aún no has agregado productos a tu cotización.</p>
        </div>
      `;
      cartFooterEl.classList.add("hidden");
      return;
    }

    cartFooterEl.classList.remove("hidden");
    cartItemsEl.innerHTML = "";

    let grandTotal = 0;

    cart.forEach((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return;
      grandTotal += product.price * entry.qty;

      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <div class="cart-item__info">
          <span class="cart-item__title">${product.name}</span>
          <span class="cart-item__price">${formatPrice(product.price * entry.qty)}</span>
          <div class="cart-item__controls">
            <div class="qty-box">
              <button type="button" data-qty-dec="${product.id}" aria-label="Disminuir cantidad">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-qty-inc="${product.id}" aria-label="Aumentar cantidad">+</button>
            </div>
            <button type="button" class="remove-btn" data-remove-id="${product.id}">Quitar</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });

    cartTotalEl.textContent = STORE_CONFIG.showPrices ? formatPrice(grandTotal) : "A cotizar";
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    cartDrawerBackdrop.classList.remove("hidden");
    cartDrawerBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartDrawerBackdrop.classList.add("hidden");
    cartDrawerBackdrop.setAttribute("aria-hidden", "true");
  }

  // ---------------- Modal de producto ----------------
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    currentModalProductId = productId;

    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalCategory.textContent = product.categoryLabel;
    modalCategory.className = `tag ${product.brand.toLowerCase().includes("forza") ? "tag--amber" : "tag--cyan"}`;
    modalStock.textContent = product.stockLabel || "En stock";
    modalStock.className = product.stockStatus === "on_order" ? "stock-pill stock-pill--order" : "stock-pill";
    modalTitle.textContent = product.name;
    modalPrice.textContent = formatPrice(product.price);

    if (STORE_CONFIG.showPrices && product.oldPrice && product.oldPrice > product.price) {
      modalOldPrice.textContent = formatPrice(product.oldPrice);
      modalOldPrice.classList.remove("hidden");
    } else {
      modalOldPrice.classList.add("hidden");
    }

    modalDesc.textContent = product.shortDesc;

    modalSpecs.innerHTML = "";
    product.specs.forEach((spec) => {
      const li = document.createElement("li");
      li.textContent = spec;
      modalSpecs.appendChild(li);
    });

    const singleMsg = `Hola ${STORE_CONFIG.brandName}, me interesa el producto: ${product.name} (${formatPrice(product.price)}). ¿Me brindan disponibilidad y detalles de entrega?`;
    modalWaBtn.href = buildWhatsAppUrl(singleMsg);

    productModal.classList.remove("hidden");
  }

  function closeProductModal() {
    productModal.classList.add("hidden");
    currentModalProductId = null;
  }

  function setActiveCategory(category) {
    activeCategory = category;
    filterBar.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.category === category);
    });
    renderProducts();
  }

  // ---------------- Scroll Reveal & Nav Active Spy ----------------
  function initScrollEffects() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = document.querySelectorAll("section[id]");
      const navAnchors = Array.from(navLinks.querySelectorAll("a"));
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            const match = navAnchors.find((a) => a.getAttribute("href") === `#${id}`);
            if (match) {
              navAnchors.forEach((a) => a.classList.remove("is-current"));
              match.classList.add("is-current");
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // ---------------- Eventos ----------------
  filterBar.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    setActiveCategory(chip.dataset.category);
  });

  document.querySelectorAll("[data-filter-jump]").forEach((card) => {
    card.addEventListener("click", () => {
      setActiveCategory(card.dataset.filterJump);
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(btn.dataset.quickAdd);
      openCart();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  sortSelect.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderProducts();
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    sortMode = "featured";
    sortSelect.value = "featured";
    setActiveCategory("all");
  });

  productsGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
      return;
    }
    const viewTrigger = e.target.closest("[data-view-id]");
    if (viewTrigger) {
      openProductModal(viewTrigger.dataset.viewId);
    }
  });

  cartItemsEl.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-qty-dec]");
    if (dec) return updateQty(dec.dataset.qtyDec, -1);

    const inc = e.target.closest("[data-qty-inc]");
    if (inc) return updateQty(inc.dataset.qtyInc, 1);

    const rem = e.target.closest("[data-remove-id]");
    if (rem) return removeFromCart(rem.dataset.removeId);
  });

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartDrawerBackdrop.addEventListener("click", closeCart);

  checkoutWaBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    window.open(buildWhatsAppUrl(buildQuoteText()), "_blank", "noopener,noreferrer");
  });

  copyQuoteBtn.addEventListener("click", async () => {
    if (cart.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildQuoteText());
      showToast("Cotización copiada al portapapeles");
    } catch {
      showToast("No se pudo copiar automáticamente");
    }
  });

  clearCartBtn.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
    showToast("Cotización vaciada");
  });

  closeModalBtn.addEventListener("click", closeProductModal);
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) closeProductModal();
  });

  modalAddBtn.addEventListener("click", () => {
    if (!currentModalProductId) return;
    addToCart(currentModalProductId);
    closeProductModal();
    openCart();
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const city = document.getElementById("clientCity").value.trim();
    const interest = document.getElementById("clientInterest").value;
    const message = document.getElementById("clientMessage").value.trim();

    const text = `Hola ${STORE_CONFIG.brandName}, soy ${name}.\nCiudad / Distrito: ${city}\nInterés: ${interest}\nConsulta: ${message}`;
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
    contactForm.reset();
    showToast("Abriendo WhatsApp...");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeCart();
    }
  });

  // Inicialización
  initTheme();
  hydrateStoreInfo();
  renderProducts();
  updateCalculator();
  renderCart();
  initScrollEffects();
})();
