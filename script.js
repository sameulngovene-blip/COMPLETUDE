
/* =========================================
   COMPLETUDE — CONFIGURAÇÕES
========================================= */

let WHATSAPP_NUMBER = "258879895077";
let STORE_NAME = "COMPLETUDE";
let DELIVERY_MESSAGE = "Entrega grátis em Maputo e Matola";
let PAYMENT_MESSAGE = "Pagamento na entrega";

/* Tabela onde ficam guardadas as encomendas (ver o ficheiro supabase-tabelas.sql).
   Se a tua tabela usar outros nomes de colunas, muda só a coluna à direita. */
const ORDERS_TABLE = "orders";
const SETTINGS_TABLE = "settings";

const ORDER_COLUMNS = {
  customer_name: "customer_name",
  customer_phone: "customer_phone",
  product_id: "product_id",
  product_name: "product_name",
  color: "color",
  size: "size",
  quantity: "quantity",
  unit_price: "unit_price",
  total: "total",
  city: "city",
  neighborhood: "neighborhood",
  address: "address",
  delivery_date: "delivery_date",
  status: "status"
};

const DEFAULT_CATEGORIES = [
  { id: "calcados", name: "Calçados" },
  { id: "eletronicos", name: "Eletrónicos" },
  { id: "acessorios", name: "Acessórios" }
];

if (!Array.isArray(window.CATEGORIES)) window.CATEGORIES = DEFAULT_CATEGORIES;
if (!Array.isArray(window.PRODUCTS)) window.PRODUCTS = [];

const productDetail = document.getElementById("productDetail");
const welcome = document.getElementById("welcome");
const categoriesSection = document.getElementById("categorias");
const catalogSection = document.getElementById("catalogo");
const benefitsSection = document.querySelector(".benefits");

const categoryList = document.getElementById("categoryList");
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const catalogTitle = document.getElementById("catalogTitle");
const allCategoriesButton = document.getElementById("allCategoriesButton");
const relatedSection = document.getElementById("relatedSection");
const relatedList = document.getElementById("relatedList");
const emptyMessage = document.getElementById("emptyMessage");

const backButton = document.getElementById("backButton");
const menuButton = document.getElementById("menuButton");
const favoritesButton = document.getElementById("favoritesButton");
const whatsappButton = document.getElementById("whatsappButton");
const detailFavorite = document.getElementById("detailFavorite");

const detailGallery = document.getElementById("detailGallery");
const detailName = document.getElementById("detailName");
const detailPrice = document.getElementById("detailPrice");
const detailDescription = document.getElementById("detailDescription");
const detailColors = document.getElementById("detailColors");
const detailSizes = document.getElementById("detailSizes");
const detailQuantity = document.getElementById("detailQuantity");
const detailOrderButton = document.getElementById("detailOrderButton");
const detailAddCartButton = document.getElementById("detailAddCartButton");
const cartButton = document.getElementById("cartButton");
const cartCountElement = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartBackdrop = document.getElementById("cartBackdrop");
const closeCartButton = document.getElementById("closeCart");
const cartItemsElement = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");
const cartCheckoutButton = document.getElementById("cartCheckoutButton");

const orderSection = document.getElementById("pedido");
const orderBackdrop = document.getElementById("orderBackdrop");
const closeOrderModal = document.getElementById("closeOrderModal");
const selectedProductElement = document.getElementById("selectedProduct");
const orderForm = document.getElementById("orderForm");

const deliveryCity = document.getElementById("deliveryCity");
const deliveryNeighborhood = document.getElementById("deliveryNeighborhood");

const detailOrderButtonDefaultText = detailOrderButton.textContent.trim();

let selectedProduct = null;
let selectedColor = "";
let selectedSize = "";
let selectedQuantity = 1;
let isCartCheckout = false;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("completude_cart") || "[]");
    return Array.isArray(saved) ? saved.filter(item => item && item.productId && Number(item.quantity) > 0) : [];
  } catch (error) { return []; }
}

let cart = loadCart();
let activeCategory = "todos";
let showOnlyFavorites = false;

whatsappButton.href = `https://wa.me/${WHATSAPP_NUMBER}`;


/* =========================================
   FAVORITOS (guardados no telemóvel)
========================================= */

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem("completude_favorites") || "[]");
  } catch (error) {
    return [];
  }
}

function saveFavorites(list) {
  try {
    localStorage.setItem("completude_favorites", JSON.stringify(list));
  } catch (error) {}
}

let favorites = loadFavorites();

function isFavorite(id) {
  return favorites.includes(id);
}

function toggleFavorite(id) {
  favorites = isFavorite(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id];

  saveFavorites(favorites);
}


/* =========================================
   BAIRROS — CIDADE DE MAPUTO E MATOLA
========================================= */

const neighborhoods = {
  "Cidade de Maputo": {
    "Distrito Municipal KaMpfumu": [
      "Alto Maé A",
      "Alto Maé B",
      "Central A",
      "Central B",
      "Central C",
      "Coop",
      "Malhangalene A",
      "Malhangalene B",
      "Polana-Cimento A",
      "Polana-Cimento B",
      "Sommerschield"
    ],

    "Distrito Municipal Nlhamankulu": [
      "Aeroporto A",
      "Aeroporto B",
      "Chamanculo A",
      "Chamanculo B",
      "Chamanculo C",
      "Chamanculo D",
      "Malanga",
      "Minkadjuine",
      "Munhuana",
      "Unidade 7",
      "Xipamanine"
    ],

    "Distrito Municipal KaMaxakeni": [
      "Mafalala",
      "Maxaquene A",
      "Maxaquene B",
      "Maxaquene C",
      "Maxaquene D",
      "Polana-Caniço A",
      "Polana-Caniço B",
      "Urbanização"
    ],

    "Distrito Municipal KaMavota": [
      "3 de Fevereiro",
      "Albazine",
      "Costa do Sol",
      "F.P.L.M.",
      "Ferroviário",
      "Hulene A",
      "Hulene B",
      "Laulane",
      "Mahotas",
      "Mavalane A",
      "Mavalane B"
    ],

    "Distrito Municipal KaMubukwana": [
      "25 de Junho A",
      "25 de Junho B",
      "Bagamoyo",
      "George Dimitrov",
      "Inhagóia A",
      "Inhagóia B",
      "Jardim",
      "Luís Cabral",
      "Magoanine A",
      "Magoanine B",
      "Magoanine C",
      "Malhazine",
      "Nsalene",
      "Zimpeto"
    ],

    "Distrito Municipal KaTembe": [
      "Inguide",
      "Incassane",
      "Guachene",
      "Chali",
      "Chamissava"
    ],

    "Distrito Municipal KaNyaka": [
      "Ribzwene",
      "Inguane",
      "Nhaquene"
    ]
  },

  "Cidade da Matola": {
    "Posto Administrativo de Infulene": [
      "Zona Verde",
      "Ndlavela",
      "Infulene D",
      "T-3",
      "Acordos de Lusaka",
      "Vale do Infulene",
      "Khongolote",
      "Intaca",
      "Muhalaze",
      "1.º de Maio",
      "Boquisso A",
      "Boquisso B",
      "Mali",
      "Mucatine",
      "Ngolhoza"
    ],

    "Posto Administrativo da Machava": [
      "Infulene",
      "Unidade A",
      "Trevo",
      "Patrice Lumumba",
      "Machava Sede",
      "São Damaso",
      "Bunhica",
      "Tsalala",
      "Km-15",
      "Mathlemele",
      "Cobe",
      "Matola Gare",
      "Singathela e Siduava"
    ],

    "Posto Administrativo da Matola Sede": [
      "Matola A",
      "Matola B",
      "Matola C",
      "Matola D",
      "Matola F",
      "Matola G",
      "Matola H",
      "Matola J",
      "Fomento",
      "Liberdade",
      "Mussumbuluco",
      "Mahlampsene",
      "Sikwama"
    ]
  }
};



/* =========================================
   FORMATAÇÃO E SEGURANÇA
========================================= */

const ICON_CART_PLUS =
  '<svg viewBox="0 0 24 24"><path d="M2.500 3.500h3l2.200 11h10.500l2-8" /><circle cx="9" cy="19.500" r="1.200" /><circle cx="17" cy="19.500" r="1.200" /><path d="M13 3.500v5M10.500 6h5" /></svg>';

function formatNumber(value) {
  return Number(value).toLocaleString("pt-PT");
}

function formatPrice(price) {
  return formatNumber(price) + " MT";
}

function hasPromotion(product) {
  const normalPrice = Number(product.price);
  const promoPrice = Number(product.promotional_price);

  return (
    Number.isFinite(promoPrice) &&
    promoPrice > 0 &&
    promoPrice < normalPrice
  );
}

function getEffectivePrice(product) {
  return hasPromotion(product)
    ? Number(product.promotional_price)
    : Number(product.price);
}

function getDiscount(product) {
  const normalPrice = Number(product.price);
  const promoPrice = Number(product.promotional_price);

  return Math.round(((normalPrice - promoPrice) / normalPrice) * 100);
}

/* Preço no estilo Shein: número grande + unidade pequena */
function getPromotionHTML(product) {
  const effective = getEffectivePrice(product);

  if (!hasPromotion(product)) {
    return `
      <div class="price-block">
        <div class="price-line">
          <span class="price-now">
            <span class="price-int">${formatNumber(effective)}</span><span class="price-unit">MT</span>
          </span>
        </div>
      </div>
    `;
  }

  return `
    <div class="price-block">
      <div class="price-line">
        <span class="price-now is-promo">
          <span class="price-int">${formatNumber(effective)}</span><span class="price-unit">MT</span>
        </span>
        <span class="discount-chip">-${getDiscount(product)}%</span>
      </div>
      <span class="old-price">${formatPrice(product.price)}</span>
    </div>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}


/* =========================================
   CATEGORIAS (fichas com miniatura)
========================================= */

function getCategoryThumb(categoryId) {
  const product = window.PRODUCTS.find(
    item => item.category === categoryId && item.images && item.images[0]
  );

  return product ? product.images[0] : "";
}

function renderCategories() {
  if (!Array.isArray(window.CATEGORIES)) return;

  const allThumb = window.PRODUCTS.find(item => item.images && item.images[0]);

  const chips = [
    { id: "todos", name: "Todos", thumb: allThumb ? allThumb.images[0] : "" },
    ...window.CATEGORIES.map(category => ({
      id: category.id,
      name: category.name,
      thumb: getCategoryThumb(category.id)
    }))
  ];

  categoryList.innerHTML = chips.map(chip => `
    <button
      type="button"
      class="category-button ${chip.id === activeCategory ? "active" : ""}"
      data-category="${escapeHTML(chip.id)}"
    >
      ${chip.thumb
        ? `<img src="${escapeHTML(chip.thumb)}" alt="" loading="lazy">`
        : `<span class="category-thumb">${escapeHTML(chip.name.charAt(0))}</span>`}
      <span>${escapeHTML(chip.name)}</span>
    </button>
  `).join("");

  categoryList.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      setActiveCategory(button.dataset.category);
    });
  });
}


/* =========================================
   CARTÃO DE PRODUTO (usado na grelha, nas linhas e nos relacionados)
========================================= */

function productCardHTML(product) {
  const isAvailable = product.available !== false;
  const colorCount = product.colors.length;

  return `
    <article class="product-card">
      <a class="product-link" href="./?produto=${encodeURIComponent(product.id)}">

        <div class="product-image-container">
          <img
            class="product-image"
            src="${escapeHTML(product.images?.[0] || "")}"
            alt="${escapeHTML(product.name)}"
            loading="lazy"
          >

          ${hasPromotion(product) ? `
            <span class="product-promo-label">EM PROMOÇÃO</span>
          ` : ""}

          ${colorCount > 1 ? `
            <span class="color-count">${colorCount}</span>
          ` : ""}
        </div>

        <div class="product-info">
          <h3>${escapeHTML(product.name)}</h3>

          <p class="product-tag">${escapeHTML(DELIVERY_MESSAGE)}</p>

          <span class="product-status ${isAvailable ? "available" : "unavailable"}">
            ${isAvailable ? "Disponível" : "Esgotado"}
          </span>

          <div class="price-row">
            ${getPromotionHTML(product)}
            <span class="cart-btn" aria-hidden="true">${ICON_CART_PLUS}</span>
          </div>
        </div>

      </a>
    </article>
  `;
}


/* =========================================
   PRODUTOS: LINHAS HORIZONTAIS POR CATEGORIA
   (ou grelha, ao escolher uma categoria / "Ver todos")
========================================= */

function getFilteredProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  return window.PRODUCTS.filter(product => {
    const matchesSearch =
      (product.name || "").toLowerCase().includes(searchTerm) ||
      (product.description || "").toLowerCase().includes(searchTerm);

    const matchesFavorite = !showOnlyFavorites || isFavorite(product.id);

    return matchesSearch && matchesFavorite;
  });
}

function getCategoryName(categoryId) {
  const category = window.CATEGORIES.find(item => item.id === categoryId);
  return category ? category.name : "Outros produtos";
}

function setActiveCategory(categoryId) {
  activeCategory = categoryId;

  categoryList.querySelectorAll(".category-button").forEach(item => {
    item.classList.toggle("active", item.dataset.category === categoryId);
  });

  renderProducts();

  catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderProducts() {
  if (!Array.isArray(window.PRODUCTS)) return;

  const products = getFilteredProducts();
  const searching = searchInput.value.trim() !== "";

  allCategoriesButton.hidden = activeCategory === "todos";

  /* --- Vista em grelha: uma categoria escolhida --- */
  if (activeCategory !== "todos") {
    const inCategory = products.filter(
      product => product.category === activeCategory
    );

    catalogTitle.textContent = getCategoryName(activeCategory);
    emptyMessage.hidden = inCategory.length > 0;

    productList.className = "product-grid";
    productList.innerHTML = inCategory.map(productCardHTML).join("");
    return;
  }

  /* --- Vista principal: uma linha horizontal por categoria --- */
  catalogTitle.textContent = showOnlyFavorites
    ? "Os meus favoritos"
    : searching
      ? "Resultados da pesquisa"
      : "Todos os produtos";

  emptyMessage.hidden = products.length > 0;

  const knownIds = window.CATEGORIES.map(category => category.id);

  const groups = window.CATEGORIES.map(category => ({
    id: category.id,
    name: category.name,
    items: products.filter(product => product.category === category.id)
  }));

  const others = products.filter(
    product => !knownIds.includes(product.category)
  );

  if (others.length) {
    groups.push({ id: "outros", name: "Outros produtos", items: others });
  }

  productList.className = "category-sections";

  productList.innerHTML = groups
    .filter(group => group.items.length > 0)
    .map(group => `
      <section class="category-section" id="secao-${escapeHTML(group.id)}">

        <div class="category-section-head">
          <h2>${escapeHTML(group.name)}</h2>

          ${group.id !== "outros" ? `
            <button
              type="button"
              class="see-all"
              data-see-all="${escapeHTML(group.id)}"
            >Ver todos</button>
          ` : ""}
        </div>

        <div class="product-row">
          ${group.items.map(productCardHTML).join("")}
        </div>

      </section>
    `).join("");

  productList.querySelectorAll("[data-see-all]").forEach(button => {
    button.addEventListener("click", () => {
      setActiveCategory(button.dataset.seeAll);
    });
  });
}

allCategoriesButton.addEventListener("click", () => {
  setActiveCategory("todos");
});


/* =========================================
   PRODUTOS RELACIONADOS (mínimo de 3, quando existirem)
========================================= */

function getRelatedProducts(product, minimum = 6) {
  const others = window.PRODUCTS.filter(item => item.id !== product.id);

  const sameCategory = others.filter(
    item => item.category === product.category
  );

  const rest = others.filter(
    item => item.category !== product.category
  );

  return [...sameCategory, ...rest].slice(0, minimum);
}

function renderRelatedProducts(product) {
  const related = getRelatedProducts(product);

  relatedSection.hidden = related.length === 0;
  relatedList.innerHTML = related.map(productCardHTML).join("");
}


searchInput.addEventListener("input", () => {
  if (!productDetail.hidden) goToCatalog();
  renderProducts();
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  searchInput.blur();
  if (!productDetail.hidden) goToCatalog();
  renderProducts();
});


/* =========================================
   BARRA SUPERIOR: VOLTAR, MENU E FAVORITOS
========================================= */

function goToCatalog() {
  window.location.href = "./";
}

backButton.addEventListener("click", () => {
  if (window.history.length > 1 && document.referrer) {
    window.history.back();
  } else {
    goToCatalog();
  }
});

menuButton.addEventListener("click", () => {
  if (!productDetail.hidden) {
    goToCatalog();
    return;
  }

  categoriesSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

favoritesButton.addEventListener("click", () => {
  if (!productDetail.hidden) {
    goToCatalog();
    return;
  }

  showOnlyFavorites = !showOnlyFavorites;
  favoritesButton.setAttribute("aria-pressed", String(showOnlyFavorites));
  renderProducts();
});


/* =========================================
   OPÇÕES DOS PRODUTOS — TAMANHOS E CORES
========================================= */

function getColorSwatch(value) {
  const raw = String(value || "").trim();
  const normalized = raw.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");

  const colorMap = {
    "preto": "#171717", "black": "#171717",
    "branco": "#ffffff", "white": "#ffffff",
    "azul": "#2563eb", "azul claro": "#60a5fa",
    "azul escuro": "#1e3a8a", "azul marinho": "#172554",
    "navy": "#172554", "blue": "#2563eb",
    "vermelho": "#dc2626", "red": "#dc2626",
    "verde": "#16a34a", "verde escuro": "#166534",
    "green": "#16a34a",
    "amarelo": "#facc15", "yellow": "#facc15",
    "laranja": "#f97316", "orange": "#f97316",
    "rosa": "#ec4899", "pink": "#ec4899",
    "roxo": "#9333ea", "purple": "#9333ea",
    "lilas": "#c4b5fd", "lilás": "#c4b5fd",
    "castanho": "#8b5e3c", "marrom": "#8b5e3c",
    "brown": "#8b5e3c", "bege": "#d6c3a5", "beige": "#d6c3a5",
    "cinzento": "#9ca3af", "cinza": "#9ca3af", "gray": "#9ca3af",
    "prateado": "#c0c0c0", "silver": "#c0c0c0",
    "dourado": "#d4af37", "gold": "#d4af37",
    "creme": "#f5f0df", "nude": "#d8b69a",
    "vinho": "#722f37", "bordo": "#800020",
    "turquesa": "#40e0d0", "multicolor": "conic-gradient(#ef4444,#eab308,#22c55e,#3b82f6,#a855f7,#ef4444)"
  };

  if (/^#[0-9a-f]{3,8}$/i.test(raw) ||
      /^(rgb|hsl)a?\(/i.test(raw) ||
      /^var\(--[a-z0-9-]+\)$/i.test(raw)) return raw;

  return colorMap[normalized] || raw;
}

function createProductOptions(containerId, labelText, options, onSelect) {
  const container = document.getElementById(containerId);

  if (!Array.isArray(options) || options.length === 0) {
    container.innerHTML = "";
    container.hidden = true;
    return;
  }

  const isColor = containerId === "detailColors";
  container.hidden = false;
  container.classList.toggle("color-options", isColor);
  container.classList.toggle("size-options", !isColor);

  container.innerHTML = `
    <div class="option-title">
      ${labelText}: <span class="option-current">Seleccione</span>
    </div>
    <div class="option-chips ${isColor ? "color-chips" : "size-chips"}">
      ${options.map(option => {
        const value = String(option);
        const safeValue = escapeHTML(value);
        if (isColor) {
          return `
            <button type="button" class="option-chip color-chip"
              data-value="${safeValue}" aria-label="Cor ${safeValue}"
              title="${safeValue}">
              <span class="color-swatch" style="--swatch-color:${escapeHTML(getColorSwatch(value))}"></span>
              <span class="color-name">${safeValue}</span>
            </button>
          `;
        }
        return `
          <button type="button" class="option-chip size-chip"
            data-value="${safeValue}">${safeValue}</button>
        `;
      }).join("")}
    </div>
  `;

  const current = container.querySelector(".option-current");

  container.querySelectorAll(".option-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      container.querySelectorAll(".option-chip").forEach(item => {
        item.classList.toggle("selected", item === chip);
        item.setAttribute("aria-pressed", String(item === chip));
      });
      current.textContent = chip.dataset.value;
      onSelect(chip.dataset.value);
    });
  });
}

function syncFavoriteButtons() {
  if (!selectedProduct) return;

  const active = isFavorite(selectedProduct.id);
  detailFavorite.setAttribute("aria-pressed", String(active));
}

detailFavorite.addEventListener("click", () => {
  if (!selectedProduct) return;

  toggleFavorite(selectedProduct.id);
  syncFavoriteButtons();
});

document.getElementById("quantityMinus").addEventListener("click", () => {
  detailQuantity.value = Math.max(1, Number(detailQuantity.value || 1) - 1);
});

document.getElementById("quantityPlus").addEventListener("click", () => {
  detailQuantity.value = Number(detailQuantity.value || 1) + 1;
});


/* =========================================
   CARRINHO DE COMPRAS
========================================= */

function saveCart() {
  try { localStorage.setItem("completude_cart", JSON.stringify(cart)); } catch (error) {}
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 0), 0);
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  if (cartCountElement) {
    cartCountElement.textContent = count > 99 ? "99+" : String(count);
    cartCountElement.hidden = count === 0;
  }
}

function renderCart() {
  if (!cartItemsElement) return;
  if (!cart.length) {
    cartItemsElement.innerHTML = '<div class="cart-empty"><span>🛒</span><strong>O teu carrinho está vazio</strong><p>Explora a loja e adiciona os produtos de que gostas.</p></div>';
  } else {
    cartItemsElement.innerHTML = cart.map((item, index) => `
      <article class="cart-item" data-cart-index="${index}">
        <img src="${escapeHTML(item.image || "")}" alt="${escapeHTML(item.name)}" onerror="this.style.visibility='hidden'">
        <div class="cart-item-info">
          <strong>${escapeHTML(item.name)}</strong>
          <small>${item.color ? "Cor: " + escapeHTML(item.color) : ""}${item.color && item.size ? " · " : ""}${item.size ? "Tamanho: " + escapeHTML(item.size) : ""}</small>
          <b>${formatPrice(item.unitPrice)}</b>
          <div class="cart-item-actions">
            <div class="cart-qty"><button type="button" data-cart-action="minus" aria-label="Diminuir">−</button><span>${item.quantity}</span><button type="button" data-cart-action="plus" aria-label="Aumentar">+</button></div>
            <button type="button" class="cart-remove" data-cart-action="remove">Remover</button>
          </div>
        </div>
      </article>
    `).join("");
  }
  if (cartTotalElement) cartTotalElement.textContent = formatPrice(cartTotal());
  if (cartCheckoutButton) cartCheckoutButton.disabled = cart.length === 0;
  const subtitle = document.getElementById("cartSubtitle");
  if (subtitle) subtitle.textContent = `${cart.reduce((n, item) => n + Number(item.quantity || 0), 0)} produto(s) no carrinho`;
  updateCartCount();
}

function openCart() {
  renderCart();
  cartOverlay.hidden = false;
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartOverlay.hidden = true;
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function addSelectedProductToCart() {
  if (!selectedProduct || selectedProduct.available === false) return;
  const quantity = Number(detailQuantity.value || 1);
  if (!Number.isInteger(quantity) || quantity < 1) {
    alert("Introduza uma quantidade válida.");
    detailQuantity.focus();
    return;
  }
  if (selectedProduct.colors.length && !selectedColor) {
    alert("Por favor, seleccione a cor.");
    detailColors.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (selectedProduct.sizes.length && !selectedSize) {
    alert("Por favor, seleccione o tamanho.");
    detailSizes.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const unitPrice = getEffectivePrice(selectedProduct);
  const key = `${selectedProduct.id}::${selectedColor}::${selectedSize}`;
  const existing = cart.find(item => item.key === key);
  if (existing) existing.quantity += quantity;
  else cart.push({
    key,
    productId: selectedProduct.id,
    name: selectedProduct.name,
    color: selectedColor || "",
    size: selectedSize || "",
    quantity,
    unitPrice,
    image: (selectedProduct.images || [])[0] || ""
  });
  saveCart();
  renderCart();
  const original = detailAddCartButton.textContent;
  detailAddCartButton.textContent = "Adicionado ✓";
  setTimeout(() => { if (detailAddCartButton) detailAddCartButton.textContent = original; }, 1400);
}

cartButton?.addEventListener("click", openCart);
closeCartButton?.addEventListener("click", closeCart);
cartBackdrop?.addEventListener("click", closeCart);
cartItemsElement?.addEventListener("click", event => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const row = button.closest("[data-cart-index]");
  const index = Number(row?.dataset.cartIndex);
  if (!Number.isInteger(index) || !cart[index]) return;
  const action = button.dataset.cartAction;
  if (action === "plus") cart[index].quantity += 1;
  if (action === "minus") cart[index].quantity = Math.max(1, cart[index].quantity - 1);
  if (action === "remove") cart.splice(index, 1);
  saveCart();
  renderCart();
});

detailAddCartButton?.addEventListener("click", addSelectedProductToCart);
updateCartCount();

/* =========================================
   DETALHES DO PRODUTO
========================================= */

function renderProductDetail(product) {
  selectedProduct = product;
  selectedColor = "";
  selectedSize = "";

  welcome.hidden = true;
  categoriesSection.hidden = true;
  catalogSection.hidden = true;
  benefitsSection.hidden = true;

  productDetail.hidden = false;
  document.body.classList.add("detail-open");
  window.scrollTo(0, 0);

  document.title = `${product.name} | COMPLETUDE`;

  detailName.textContent = product.name;
  detailPrice.innerHTML = getPromotionHTML(product);
  detailDescription.textContent = product.description || "Sem descrição.";

  const images = Array.isArray(product.images)
    ? product.images.filter(image => image)
    : [];

  let currentImage = 0;

  detailGallery.innerHTML = `
    <div class="product-gallery">

      <div class="gallery-main">

        <img
          class="gallery-main-image"
          src="${escapeHTML(images[0] || "")}"
          alt="${escapeHTML(product.name)}"
        >

        ${images.length > 1 ? `
          <button type="button" class="gallery-arrow gallery-prev">&#10094;</button>
          <button type="button" class="gallery-arrow gallery-next">&#10095;</button>
        ` : ""}

        <span class="gallery-counter">
          ${images.length ? "1/" + images.length : "Sem fotografia"}
        </span>

      </div>

    </div>
  `;

  const mainImage = detailGallery.querySelector(".gallery-main-image");
  const counter = detailGallery.querySelector(".gallery-counter");
  const prevButton = detailGallery.querySelector(".gallery-prev");
  const nextButton = detailGallery.querySelector(".gallery-next");

  function updateGallery() {
    if (!images.length) return;

    mainImage.src = images[currentImage];
    counter.textContent = `${currentImage + 1}/${images.length}`;
  }

  function previousImage() {
    if (images.length <= 1) return;

    currentImage = (currentImage - 1 + images.length) % images.length;
    updateGallery();
  }

  function nextImage() {
    if (images.length <= 1) return;

    currentImage = (currentImage + 1) % images.length;
    updateGallery();
  }

  prevButton?.addEventListener("click", previousImage);
  nextButton?.addEventListener("click", nextImage);

  function enableSwipe(element, onLeft, onRight) {
    let startX = 0;

    element.addEventListener("touchstart", function (event) {
      startX = event.changedTouches[0].screenX;
    }, { passive: true });

    element.addEventListener("touchend", function (event) {
      const distance = event.changedTouches[0].screenX - startX;

      if (Math.abs(distance) < 45) return;

      if (distance < 0) {
        onLeft();
      } else {
        onRight();
      }
    }, { passive: true });
  }

  enableSwipe(detailGallery, nextImage, previousImage);

  function openFullscreen() {
    if (!images.length) return;

    const fullscreen = document.createElement("div");
    fullscreen.className = "gallery-fullscreen";

    fullscreen.innerHTML = `
      <button type="button" class="fullscreen-close">&times;</button>
      <button type="button" class="fullscreen-prev">&#10094;</button>
      <img class="fullscreen-image" src="${escapeHTML(images[currentImage])}" alt="${escapeHTML(product.name)}">
      <button type="button" class="fullscreen-next">&#10095;</button>
      <span class="fullscreen-counter">${currentImage + 1}/${images.length}</span>
    `;

    document.body.appendChild(fullscreen);

    const fullImage = fullscreen.querySelector(".fullscreen-image");
    const fullCounter = fullscreen.querySelector(".fullscreen-counter");

    function updateFullscreen() {
      fullImage.src = images[currentImage];
      fullCounter.textContent = `${currentImage + 1}/${images.length}`;
      updateGallery();
    }

    function closeFullscreen() {
      document.removeEventListener("keydown", keyboardNavigation);
      fullscreen.remove();
    }

    function keyboardNavigation(event) {
      if (event.key === "Escape") closeFullscreen();
      if (event.key === "ArrowRight") { nextImage(); updateFullscreen(); }
      if (event.key === "ArrowLeft") { previousImage(); updateFullscreen(); }
    }

    fullscreen.querySelector(".fullscreen-close").addEventListener("click", closeFullscreen);

    fullscreen.querySelector(".fullscreen-prev").addEventListener("click", () => {
      previousImage();
      updateFullscreen();
    });

    fullscreen.querySelector(".fullscreen-next").addEventListener("click", () => {
      nextImage();
      updateFullscreen();
    });

    fullscreen.addEventListener("click", event => {
      if (event.target === fullscreen) closeFullscreen();
    });

    enableSwipe(
      fullscreen,
      () => { nextImage(); updateFullscreen(); },
      () => { previousImage(); updateFullscreen(); }
    );

    document.addEventListener("keydown", keyboardNavigation);
  }

  mainImage?.addEventListener("click", openFullscreen);

  createProductOptions("detailColors", "Cor", product.colors, value => {
    selectedColor = value;
  });

  createProductOptions("detailSizes", "Tamanho", product.sizes, value => {
    selectedSize = value;
  });

  detailQuantity.value = 1;

  syncFavoriteButtons();
  renderRelatedProducts(product);

  const isAvailable = product.available !== false;

  detailOrderButton.disabled = !isAvailable;

  detailOrderButton.textContent = isAvailable
    ? detailOrderButtonDefaultText
    : "Produto esgotado";

  detailOrderButton.onclick = isAvailable
    ? openOrderModal
    : null;

  if (detailAddCartButton) {
    detailAddCartButton.disabled = !isAvailable;
    detailAddCartButton.textContent = isAvailable ? "Adicionar ao carrinho" : "Produto esgotado";
  }
}


/* =========================================
   DATA MÍNIMA DE ENTREGA
========================================= */

function setMinimumDeliveryDate() {
  const dateInput = document.getElementById("deliveryDate");
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  dateInput.min = `${year}-${month}-${day}`;
}


/* =========================================
   SELECÇÃO DE CIDADE E BAIRRO
========================================= */

function resetNeighborhoodSelect() {
  deliveryNeighborhood.innerHTML =
    '<option value="">Primeiro seleccione a cidade</option>';

  deliveryNeighborhood.disabled = true;
}

deliveryCity.addEventListener("change", function () {
  const city = this.value;
  const districts = neighborhoods[city];

  deliveryNeighborhood.innerHTML =
    '<option value="">Seleccione o bairro</option>';

  if (!districts) {
    resetNeighborhoodSelect();
    return;
  }

  Object.entries(districts).forEach(([district, areas]) => {
    const group = document.createElement("optgroup");

    group.label = district;

    areas.forEach(neighborhood => {
      const option = document.createElement("option");

      option.value = neighborhood;
      option.textContent = neighborhood;

      group.appendChild(option);
    });

    deliveryNeighborhood.appendChild(group);
  });

  deliveryNeighborhood.disabled = false;
});

// Estado inicial do campo de bairro
resetNeighborhoodSelect();


/* =========================================
   ABRIR FORMULÁRIO DE ENCOMENDA
========================================= */

function openOrderModal() {
  isCartCheckout = false;
  if (!selectedProduct) return;

  if (selectedProduct.available === false) {
    alert("Este produto está esgotado neste momento.");
    return;
  }

  selectedQuantity = Number(detailQuantity.value);

  if (selectedProduct.colors.length && !selectedColor) {
    alert("Por favor, seleccione a cor.");
    detailColors.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (selectedProduct.sizes.length && !selectedSize) {
    alert("Por favor, seleccione o tamanho.");
    detailSizes.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (!Number.isInteger(selectedQuantity) || selectedQuantity < 1) {
    alert("Introduza uma quantidade válida.");
    detailQuantity.focus();
    return;
  }

  const unitPrice = getEffectivePrice(selectedProduct);
  const total = unitPrice * selectedQuantity;

  selectedProductElement.innerHTML = `
    <strong>${escapeHTML(selectedProduct.name)}</strong>

    <p>Cor: ${escapeHTML(selectedColor || "Não aplicável")}</p>

    <p>Tamanho: ${escapeHTML(selectedSize || "Não aplicável")}</p>

    <p>Quantidade: ${selectedQuantity}</p>

    <p>Preço unitário: ${formatPrice(unitPrice)}</p>

    <strong>Total: ${formatPrice(total)}</strong>
  `;

  orderForm.reset();

  // Reiniciar a selecção de cidade e bairro
  resetNeighborhoodSelect();

  orderSection.hidden = false;
  orderSection.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  setMinimumDeliveryDate();

  document.getElementById("name").focus();
}


function openCartOrderModal() {
  if (!cart.length) return;
  isCartCheckout = true;
  const lines = cart.map(item => `
    <div class="order-cart-line">
      <strong>${escapeHTML(item.name)}</strong>
      <span>${item.color ? "Cor: " + escapeHTML(item.color) : ""}${item.color && item.size ? " · " : ""}${item.size ? "Tamanho: " + escapeHTML(item.size) : ""}</span>
      <span>${item.quantity} × ${formatPrice(item.unitPrice)} = <b>${formatPrice(item.quantity * item.unitPrice)}</b></span>
    </div>
  `).join("");
  selectedProductElement.innerHTML = `
    <strong>Resumo da encomenda (${cart.length} artigo(s))</strong>
    <div class="order-cart-lines">${lines}</div>
    <strong class="order-cart-total">Total: ${formatPrice(cartTotal())}</strong>
  `;
  orderForm.reset();
  resetNeighborhoodSelect();
  closeCart();
  orderSection.hidden = false;
  orderSection.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setMinimumDeliveryDate();
  document.getElementById("name").focus();
}

cartCheckoutButton?.addEventListener("click", openCartOrderModal);

/* =========================================
   FECHAR FORMULÁRIO DE ENCOMENDA
========================================= */

function closeOrderWindow() {
  orderSection.hidden = true;
  isCartCheckout = false;

  orderSection.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");
}

closeOrderModal.addEventListener("click", closeOrderWindow);

orderBackdrop.addEventListener("click", closeOrderWindow);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !orderSection.hidden) closeOrderWindow();
  if (event.key === "Escape" && cartOverlay && !cartOverlay.hidden) closeCart();
});


/* =========================================
   ENVIAR ENCOMENDA PARA WHATSAPP
========================================= */

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (isCartCheckout && !cart.length) {
    alert("O carrinho está vazio.");
    closeOrderWindow();
    return;
  }
  if (!isCartCheckout && !selectedProduct) return;
  if (!isCartCheckout && selectedProduct.available === false) {
    alert("Este produto está esgotado. Não é possível efectuar a encomenda.");
    closeOrderWindow();
    return;
  }

  const customerName = document.getElementById("name").value.trim();
  const customerPhone = document.getElementById("phone").value.trim();
  const deliveryDate = document.getElementById("deliveryDate").value;
  const city = deliveryCity.value;
  const neighborhood = deliveryNeighborhood.value;
  const location = document.getElementById("location").value.trim();

  if (!customerName || !customerPhone || !deliveryDate || !city || !neighborhood || !location) {
    alert("Por favor, preencha todos os campos da encomenda.");
    return;
  }

  const items = isCartCheckout
    ? cart.map(item => ({ ...item }))
    : [{
        productId: selectedProduct.id,
        name: selectedProduct.name,
        color: selectedColor || "",
        size: selectedSize || "",
        quantity: selectedQuantity,
        unitPrice: getEffectivePrice(selectedProduct),
        image: (selectedProduct.images || [])[0] || ""
      }];

  const total = items.reduce((sum, item) => sum + Number(item.unitPrice) * Number(item.quantity), 0);
  const totalQuantity = items.reduce((sum, item) => sum + Number(item.quantity), 0);
  const itemLines = items.map((item, index) =>
    `${index + 1}. ${item.name}\n   Cor: ${item.color || "Não aplicável"}\n   Tamanho: ${item.size || "Não aplicável"}\n   Quantidade: ${item.quantity}\n   Preço unitário: ${formatPrice(item.unitPrice)}\n   Subtotal: ${formatPrice(item.unitPrice * item.quantity)}`
  ).join("\n\n");

  const message = `
*NOVA ENCOMENDA - ${STORE_NAME}*

*PRODUTOS (${items.length} artigo(s))*
${itemLines}

*TOTAL DA ENCOMENDA:* ${formatPrice(total)}

*DADOS DO CLIENTE*
*Nome:* ${customerName}
*Telefone:* ${customerPhone}

*DADOS DE ENTREGA*
*Cidade:* ${city}
*Bairro:* ${neighborhood}
*Rua e referência:* ${location}
*Dia preferido:* ${deliveryDate}

*Entrega:* ${DELIVERY_MESSAGE}
*Pagamento:* ${PAYMENT_MESSAGE}

Encomenda enviada através da loja online ${STORE_NAME}.
  `.trim();

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const first = items[0];
  const combinedName = items.length === 1
    ? first.name
    : `Carrinho (${items.length} artigos): ${items.map(item => `${item.name} x${item.quantity}`).join("; ")}`;

  saveOrderToDatabase({
    customerName,
    customerPhone,
    productId: first.productId,
    productName: combinedName,
    color: items.length === 1 ? (first.color || null) : "Vários",
    size: items.length === 1 ? (first.size || null) : "Vários",
    quantity: totalQuantity,
    unitPrice: total / Math.max(1, totalQuantity),
    total,
    city,
    neighborhood,
    address: location,
    deliveryDate
  });

  if (isCartCheckout) {
    cart = [];
    saveCart();
    renderCart();
  }
  window.open(whatsappURL, "_blank");
});


/* =========================================
   DEFINIÇÕES DA LOJA (editadas no painel admin)
========================================= */

function renderStoreBanners(banners) {
  const carousel = document.querySelector(".hero-carousel");
  if (!carousel) return;
  const validBanners = banners
    .filter(item => item && item.active !== false && typeof item.url === "string" && item.url.trim())
    .sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0));
  if (!validBanners.length) {
    carousel.hidden = true;
    return;
  }
  carousel.hidden = false;

  const slides = carousel.querySelector(".hero-slides");
  const dots = carousel.querySelector(".hero-dots");
  if (!slides || !dots) return;

  slides.innerHTML = validBanners.map((banner, index) => `
    <div class="hero-slide ${index === 0 ? "active" : ""}">
      <img src="${escapeHTML(banner.url)}" alt="${escapeHTML(banner.alt || ("Banner " + (index + 1)))}">
    </div>
  `).join("");
  dots.innerHTML = validBanners.map((_, index) => `
    <button class="hero-dot ${index === 0 ? "active" : ""}" data-slide="${index}" aria-label="Banner ${index + 1}"></button>
  `).join("");

  const newSlides = carousel.querySelectorAll(".hero-slide");
  const newDots = carousel.querySelectorAll(".hero-dot");
  const previous = document.getElementById("heroPrev");
  const next = document.getElementById("heroNext");
  let active = 0;
  let timer;
  const show = index => {
    active = (index + newSlides.length) % newSlides.length;
    newSlides.forEach((slide, i) => slide.classList.toggle("active", i === active));
    newDots.forEach((dot, i) => dot.classList.toggle("active", i === active));
  };
  const restart = () => {
    clearInterval(timer);
    if (newSlides.length > 1) timer = setInterval(() => show(active + 1), 5000);
  };
  previous.onclick = () => { show(active - 1); restart(); };
  next.onclick = () => { show(active + 1); restart(); };
  newDots.forEach((dot, index) => dot.addEventListener("click", () => { show(index); restart(); }));
  previous.hidden = newSlides.length < 2;
  next.hidden = newSlides.length < 2;
  dots.hidden = newSlides.length < 2;
  show(0);
  restart();
}

async function loadStoreSettings() {
  try {
    const { data, error } = await window.supabaseClient
      .from(SETTINGS_TABLE)
      .select("key, value");

    if (error || !Array.isArray(data)) return;

    const settings = {};
    data.forEach(row => { if (row.value) settings[row.key] = row.value; });

    if (settings.whatsapp_number) WHATSAPP_NUMBER = settings.whatsapp_number.replace(/\D/g, "");
    if (settings.store_name) STORE_NAME = settings.store_name;
    if (settings.delivery_message) DELIVERY_MESSAGE = settings.delivery_message;
    if (settings.payment_message) PAYMENT_MESSAGE = settings.payment_message;

    whatsappButton.href = `https://wa.me/${WHATSAPP_NUMBER}`;

    const strip = document.querySelectorAll(".welcome-strip span");
    if (strip[0]) strip[0].textContent = DELIVERY_MESSAGE;
    if (strip[1]) strip[1].textContent = PAYMENT_MESSAGE;

    const highlight = document.querySelector(".highlight-bar span");
    if (highlight) highlight.textContent = DELIVERY_MESSAGE;

    // Identidade visual configurada no painel administrativo
    const logoHeader = document.getElementById("storeLogoHeader");
    const logoFooter = document.getElementById("storeLogoFooter");
    if (settings.logo_url) {
      if (logoHeader) logoHeader.src = settings.logo_url;
      if (logoFooter) logoFooter.src = settings.logo_url;
    }
    const brandName = document.getElementById("storeBrandName");
    if (brandName) brandName.textContent = (STORE_NAME || "COMPLETUDE").toUpperCase();

    if (/^#[0-9a-f]{6}$/i.test(settings.order_button_color || "")) {
      document.documentElement.style.setProperty("--order-button-color", settings.order_button_color);
    }
    if (/^#[0-9a-f]{6}$/i.test(settings.accent_color || "")) {
      document.documentElement.style.setProperty("--accent-color", settings.accent_color);
    }

    if (settings.banners_json) {
      try {
        const banners = JSON.parse(settings.banners_json);
        if (Array.isArray(banners) && banners.length) renderStoreBanners(banners);
      } catch (bannerError) {
        console.warn("Lista de banners inválida:", bannerError);
      }
    }

  } catch (error) {
    console.warn("Definições da loja não carregadas:", error);
  }
}


/* =========================================
   GUARDAR A ENCOMENDA NO PAINEL ADMIN
========================================= */

async function saveOrderToDatabase(order) {
  try {
    const C = ORDER_COLUMNS;

    const { error } = await window.supabaseClient
      .from(ORDERS_TABLE)
      .insert({
        [C.customer_name]: order.customerName,
        [C.customer_phone]: order.customerPhone,
        [C.product_id]: order.productId,
        [C.product_name]: order.productName,
        [C.color]: order.color,
        [C.size]: order.size,
        [C.quantity]: order.quantity,
        [C.unit_price]: order.unitPrice,
        [C.total]: order.total,
        [C.city]: order.city,
        [C.neighborhood]: order.neighborhood,
        [C.address]: order.address,
        [C.delivery_date]: order.deliveryDate,
        [C.status]: "pending"
      });

    if (error) throw error;

  } catch (error) {
    /* Não bloqueia o cliente: o pedido segue sempre pelo WhatsApp */
    console.warn("Encomenda não guardada na base de dados:", error);
  }
}


/* =========================================
   INICIALIZAÇÃO DA LOJA COM SUPABASE
========================================= */

async function initializeStore() {
  await loadStoreSettings();

  try {
    const { data, error } = await window.supabaseClient
      .from("products")
      .select("*")
      .eq("available", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    window.PRODUCTS = data.map(product => ({
      ...product,
      id: product.slug,
      description: product.description || "",
      images: product.images || [],
      colors: product.colors || [],
      sizes: product.sizes || []
    }));

  } catch (error) {
    console.error("Erro ao carregar produtos do Supabase:", error);
    console.warn("A utilizar os produtos locais como alternativa.");

    window.PRODUCTS = (window.PRODUCTS || []).map(product => ({
      ...product,
      description: product.description || "",
      images: product.images || [],
      colors: product.colors || [],
      sizes: product.sizes || []
    }));
  }

  renderCategories();
  renderProducts();

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("produto");

  if (productId) {
    const product = window.PRODUCTS.find(
      item => item.id === productId
    );

    if (product) {
      renderProductDetail(product);
    }
  }
}

initializeStore();


/* =========================================
   CARROSSEL DINÂMICO COMPLETUDE
========================================= */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");

const heroPrev = document.getElementById("heroPrev");
const heroNext = document.getElementById("heroNext");

let currentHeroSlide = 0;
let heroTimer;

function showHeroSlide(index) {
  if (!heroSlides.length) return;

  currentHeroSlide =
    (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentHeroSlide);
  });

  heroDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentHeroSlide);
  });
}

function startHeroTimer() {
  clearInterval(heroTimer);

  heroTimer = setInterval(() => {
    showHeroSlide(currentHeroSlide + 1);
  }, 5000);
}

if (heroSlides.length) {
  heroPrev?.addEventListener("click", () => {
    showHeroSlide(currentHeroSlide - 1);
    startHeroTimer();
  });

  heroNext?.addEventListener("click", () => {
    showHeroSlide(currentHeroSlide + 1);
    startHeroTimer();
  });

  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showHeroSlide(index);
      startHeroTimer();
    });
  });

  showHeroSlide(0);

  startHeroTimer();
       }
     
