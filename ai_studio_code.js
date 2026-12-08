const PRODUCTS = [
  // COMIDA Y SNACKS
  {
    id: 1,
    name: "Croquetas Naturales Salmón & Arroz (3 kg)",
    pet: "perros",
    petLabel: "Perros",
    category: "comida",
    categoryLabel: "Comida y Snacks",
    price: 26.5,
    emoji: "🍖",
    badge: "Más vendido",
    shortDesc: "Alimento completo rico en Omega 3 para pelaje brillante y digestión sana.",
    details: "Fórmula balanceada para perros adultos de todas las razas. Sin colorantes artificiales, con prebióticos naturales y glucosamina para articulaciones."
  },
  {
    id: 2,
    name: "Alimento Húmedo Gourmet Pollo & Atún (Pack x6)",
    pet: "gatos",
    petLabel: "Gatos",
    category: "comida",
    categoryLabel: "Comida y Snacks",
    price: 12.9,
    emoji: "🐟",
    badge: "Sin cereales",
    shortDesc: "Latas suaves con alto contenido de hidratación y proteína animal.",
    details: "Ideal para complementar la dieta seca diaria de tu gato y favorecer su salud urinaria. Libre de azúcares añadidos."
  },
  {
    id: 3,
    name: "Snacks Dentales Menta y Clorofila",
    pet: "perros",
    petLabel: "Perros",
    category: "comida",
    categoryLabel: "Comida y Snacks",
    price: 7.5,
    emoji: "🦴",
    badge: "Cuidado oral",
    shortDesc: "Premios masticables que ayudan a reducir el sarro y refrescar el aliento.",
    details: "Textura estriada diseñada para limpiar suavemente entre los dientes mientras tu perro disfruta un premio saludable."
  },
  {
    id: 4,
    name: "Mezcla Premium Semillas & Frutas Tropicales",
    pet: "aves",
    petLabel: "Aves",
    category: "comida",
    categoryLabel: "Comida y Snacks",
    price: 9.8,
    emoji: "🌾",
    badge: "Vitaminado",
    shortDesc: "Nutrición diaria para periquitos, agapornis, ninfas y loros pequeños.",
    details: "Incluye mijo seleccionado, avena pelada, girasol rayado y trocitos de papaya deshidratada."
  },
  {
    id: 5,
    name: "Escamas Color & Vitalidad (100 g)",
    pet: "peces",
    petLabel: "Peces",
    category: "comida",
    categoryLabel: "Comida y Snacks",
    price: 6.4,
    emoji: "🍤",
    badge: "Agua limpia",
    shortDesc: "Alimento flotante de alta digestibilidad para peces tropicales de agua dulce.",
    details: "No enturbia el agua y aporta espirulina natural para realzar los colores de guppys, tetras y peces ángel."
  },
  {
    id: 6,
    name: "Heno Timothy Orgánico + Mix Herbal (1.5 kg)",
    pet: "roedores",
    petLabel: "Pequeñas mascotas",
    category: "comida",
    categoryLabel: "Comida y Snacks",
    price: 11.2,
    emoji: "🌿",
    badge: "Alta fibra",
    shortDesc: "Base alimenticia esencial para conejos, cobayos y chinchillas.",
    details: "Cosecha fresca rica en fibra cruda que favorece el desgaste dental natural y el tránsito intestinal."
  },

  // JUGUETES
  {
    id: 7,
    name: "Pelota Dispensadora de Premios Indestructible",
    pet: "perros",
    petLabel: "Perros",
    category: "juguetes",
    categoryLabel: "Juguetes",
    price: 14.0,
    emoji: "🎾",
    badge: "Interactivo",
    shortDesc: "Caucho natural resistente ideal para entretener y reducir la ansiedad.",
    details: "Rellénala con croquetas o mantequilla de maní apta para perros. Rebote irregular para juegos dinámicos."
  },
  {
    id: 8,
    name: "Caña con Plumas Naturales & Cascabel",
    pet: "gatos",
    petLabel: "Gatos",
    category: "juguetes",
    categoryLabel: "Juguetes",
    price: 8.5,
    emoji: "🪶",
    badge: "Instinto cazador",
    shortDesc: "Varita flexible con repuesto intercambiable para sesiones activas de juego.",
    details: "Ayuda a mantener en forma a gatos de interior estimulando saltos, persecución y coordinación."
  },
  {
    id: 9,
    name: "Columpio de Madera Natural y Campana",
    pet: "aves",
    petLabel: "Aves",
    category: "juguetes",
    categoryLabel: "Juguetes",
    price: 10.5,
    emoji: "🔔",
    badge: "Madera segura",
    shortDesc: "Accesorio colgante para ejercitar patas y pico dentro de la jaula.",
    details: "Fabricado con madera sin barnices tóxicos, cuerdas de algodón y gancho metálico de fácil instalación."
  },
  {
    id: 10,
    name: "Rueda Silenciosa & Túneles de Exploración",
    pet: "roedores",
    petLabel: "Pequeñas mascotas",
    category: "juguetes",
    categoryLabel: "Juguetes",
    price: 18.0,
    emoji: "🎡",
    badge: "Ultra silenciosa",
    shortDesc: "Ejercicio nocturno sin ruidos molestos para hámsters y jerbos.",
    details: "Superficie continua segura para las patitas, con rodamiento suave y túnel modular acoplable."
  },

  // CAMAS Y HÁBITATS
  {
    id: 11,
    name: "Cama Ortopédica Lavable Nube Suave",
    pet: "perros",
    petLabel: "Perros",
    category: "descanso",
    categoryLabel: "Camas y Hábitats",
    price: 38.9,
    emoji: "🛏️",
    badge: "Memoria viscoelástica",
    shortDesc: "Bordes acolchados y funda con cierre desmontable lavable a máquina.",
    details: "Base antideslizante y relleno de espuma ortopédica que alivia la presión en caderas y codos."
  },
  {
    id: 12,
    name: "Torre Rascadora 3 Niveles con Cueva",
    pet: "gatos",
    petLabel: "Gatos",
    category: "descanso",
    categoryLabel: "Camas y Hábitats",
    price: 49.0,
    emoji: "🏰",
    badge: "Protege muebles",
    shortDesc: "Postes recubiertos de sisal natural, hamaca superior y refugio acogedor.",
    details: "Altura de 110 cm con base estable. Ideal para uno o varios gatos que aman observar desde lo alto."
  },
  {
    id: 13,
    name: "Kit Acuario Cristal 40L con Filtro y Luz LED",
    pet: "peces",
    petLabel: "Peces",
    category: "descanso",
    categoryLabel: "Camas y Hábitats",
    price: 68.0,
    emoji: "🐠",
    badge: "Kit completo",
    shortDesc: "Todo lo necesario para iniciar un acuario de agua dulce en casa.",
    details: "Incluye urna panorámica, filtro cascada silencioso, iluminación LED día/noche y termómetro adhesivo."
  },

  // ACCESORIOS Y PASEO
  {
    id: 14,
    name: "Arnés Ergonómico Antitirones + Correa 1.5 m",
    pet: "perros",
    petLabel: "Perros",
    category: "accesorios",
    categoryLabel: "Accesorios y Paseo",
    price: 22.5,
    emoji: "🐕‍🦺",
    badge: "Reflectante",
    shortDesc: "Ajustable en pecho y cuello, acolchado transpirable para paseos cómodos.",
    details: "Costuras reflectantes nocturnas y argolla frontal antitirones en acero inoxidable."
  },
  {
    id: 15,
    name: "Fuente Bebedero Automática con Filtro Carbón",
    pet: "gatos",
    petLabel: "Gatos",
    category: "accesorios",
    categoryLabel: "Accesorios y Paseo",
    price: 29.0,
    emoji: "⛲",
    badge: "2 Litros",
    shortDesc: "Mantiene el agua en movimiento constante para incentivar la hidratación.",
    details: "Bomba de bajo consumo ultrasilenciosa y triple sistema de filtración contra pelos e impurezas."
  },

  // SALUD E HIGIENE
  {
    id: 16,
    name: "Arena Aglomerante Control Olor Carbón Activado",
    pet: "gatos",
    petLabel: "Gatos",
    category: "higiene",
    categoryLabel: "Salud e Higiene",
    price: 15.5,
    emoji: "🧼",
    badge: "99% sin polvo",
    shortDesc: "Forma terrones firmes al instante para una limpieza fácil y sin malos olores.",
    details: "Bentonita natural de grano medio que no se pega a las patas ni levanta polvo."
  },
  {
    id: 17,
    name: "Shampoo Avena & Aloe Vera Piel Sensible",
    pet: "perros",
    petLabel: "Perros",
    category: "higiene",
    categoryLabel: "Salud e Higiene",
    price: 11.9,
    emoji: "🧴",
    badge: "pH neutro",
    shortDesc: "Limpia e hidrata suavemente evitando irritaciones y resequedad.",
    details: "Libre de parabenos y sulfatos agresivos. Aroma suave natural y fácil enjuague."
  },
  {
    id: 18,
    name: "Acondicionador de Agua + Bacterias Benéficas",
    pet: "peces",
    petLabel: "Peces",
    category: "higiene",
    categoryLabel: "Salud e Higiene",
    price: 9.2,
    emoji: "💧",
    badge: "Esencial",
    shortDesc: "Neutraliza el cloro del grifo al instante y estabiliza el ciclo biológico.",
    details: "Protege las branquias y mucosa de tus peces en cada cambio parcial de agua."
  }
];

const state = {
  pet: "todas",
  category: "todas",
  search: "",
  sort: "destacados",
  cart: loadCart()
};

// Elementos DOM
const productsGrid = document.getElementById("productsGrid");
const resultsInfo = document.getElementById("resultsInfo");
const searchInput = document.getElementById("searchInput");
const petFilter = document.getElementById("petFilter");
const sortFilter = document.getElementById("sortFilter");
const petQuickFilters = document.getElementById("petQuickFilters");
const categoryTabs = document.getElementById("categoryTabs");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartShipping = document.getElementById("cartShipping");
const cartTotal = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const productModal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const toast = document.getElementById("toast");

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("huellitas_cart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("huellitas_cart", JSON.stringify(state.cart));
}

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  let filtered = PRODUCTS.filter((item) => {
    const matchPet = state.pet === "todas" || item.pet === state.pet;
    const matchCategory = state.category === "todas" || item.category === state.category;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.shortDesc.toLowerCase().includes(query) ||
      item.petLabel.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);

    return matchPet && matchCategory && matchSearch;
  });

  if (state.sort === "precio-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (state.sort === "precio-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (state.sort === "nombre") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  return filtered;
}

function renderProducts() {
  const items = getFilteredProducts();
  resultsInfo.textContent = `Mostrando ${items.length} producto${items.length === 1 ? "" : "s"}`;

  if (items.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No encontramos productos con esos filtros 🐾</h3>
        <p>Prueba cambiando el tipo de mascota, categoría o limpiando el buscador.</p>
        <button class="btn btn-primary" style="margin-top: 1rem;" onclick="resetAllFilters()">Ver todo el catálogo</button>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <div class="product-visual">
          <span class="product-tag">${item.badge}</span>
          <span>${item.emoji}</span>
        </div>
        <div class="product-body">
          <span class="product-meta">${item.petLabel} • ${item.categoryLabel}</span>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-desc">${item.shortDesc}</p>
          <div class="product-footer">
            <span class="price">${formatMoney(item.price)}</span>
            <div class="product-actions">
              <button class="btn btn-ghost btn-sm" onclick="openProductModal(${item.id})">Detalles</button>
              <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">+ Agregar</button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

window.resetAllFilters = function () {
  state.pet = "todas";
  state.category = "todas";
  state.search = "";
  state.sort = "destacados";

  searchInput.value = "";
  petFilter.value = "todas";
  sortFilter.value = "destacados";
  syncActiveButtons();
  renderProducts();
};

function syncActiveButtons() {
  petQuickFilters.querySelectorAll(".pet-card").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.pet === state.pet);
  });

  categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === state.category);
  });
}

window.addToCart = function (productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  renderCart();
  showToast(`"${product.name}" agregado al carrito`);
};

window.updateCartQty = function (productId, delta) {
  const target = state.cart.find((item) => item.id === productId);
  if (!target) return;

  target.qty += delta;
  if (target.qty <= 0) {
    state.cart = state.cart.filter((item) => item.id !== productId);
  }

  saveCart();
  renderCart();
};

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  if (state.cart.length === 0) {
    cartItems.innerHTML = `<p style="text-align:center; color:#5f6672; padding:2rem 0;">Tu carrito está vacío. ¡Explora comida, juguetes y más para tu mascota!</p>`;
    cartSubtotal.textContent = "$0.00";
    cartShipping.textContent = "$0.00";
    cartTotal.textContent = "$0.00";
    return;
  }

  let subtotal = 0;

  cartItems.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;

      return `
        <div class="cart-item">
          <span style="font-size:1.6rem;">${product.emoji}</span>
          <div class="cart-item-info">
            <strong>${product.name}</strong>
            <small>${formatMoney(product.price)} c/u • Subtotal: ${formatMoney(lineTotal)}</small>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateCartQty(${product.id}, -1)">-</button>
            <span>${entry.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  const shipping = subtotal >= 40 ? 0 : 4.5;
  const total = subtotal + shipping;

  cartSubtotal.textContent = formatMoney(subtotal);
  cartShipping.textContent = shipping === 0 ? "Gratis 🎉" : formatMoney(shipping);
  cartTotal.textContent = formatMoney(total);
}

window.openProductModal = function (productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  modalBody.innerHTML = `
    <div class="modal-icon">${product.emoji}</div>
    <h2 style="text-align:center;">${product.name}</h2>
    <div class="modal-tags" style="justify-content:center;">
      <span class="modal-tag">${product.petLabel}</span>
      <span class="modal-tag">${product.categoryLabel}</span>
      <span class="modal-tag">${product.badge}</span>
    </div>
    <p style="color:#5f6672; margin-bottom:1rem;">${product.details}</p>
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; padding-top:0.8rem; border-top:1px solid #e6e4de;">
      <strong class="price" style="font-size:1.4rem;">${formatMoney(product.price)}</strong>
      <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">Agregar al carrito</button>
    </div>
  `;

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
};

function closeModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

// Eventos
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();

  petQuickFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".pet-card");
    if (!btn) return;
    state.pet = btn.dataset.pet;
    petFilter.value = state.pet;
    syncActiveButtons();
    renderProducts();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  });

  categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.category = btn.dataset.category;
    syncActiveButtons();
    renderProducts();
  });

  petFilter.addEventListener("change", (e) => {
    state.pet = e.target.value;
    syncActiveButtons();
    renderProducts();
  });

  sortFilter.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast("Carrito vaciado");
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Agrega al menos un producto primero");
      return;
    }
    state.cart = [];
    saveCart();
    renderCart();
    closeCart();
    showToast("¡Pedido simulado con éxito! Gracias por tu compra 🐾");
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) closeModal();
  });

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });

  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    document.getElementById("formFeedback").textContent =
      `¡Gracias, ${name}! Recibimos tu consulta (formulario demostrativo sin servidor).`;
    e.target.reset();
  });
});