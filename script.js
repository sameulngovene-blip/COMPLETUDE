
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
let activeCategory = "todos";
let showOnlyFavorites = false;

whatsappButton.href = `https://wa.me/${WHATSAPP_NUMBER}`;

/* =========================================
   RASTREIO DA LOJA: META PIXEL + REGISTO INTERNO
   (o ID do Pixel define-se no admin, em Definições)
========================================= */

const EVENTS_TABLE = "events";
let META_PIXEL_ID = "";

const SESSION_ID = (function () {
  try {
    let id = sessionStorage.getItem("completude_sid");

    if (!id) {
      id = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem("completude_sid", id);
    }

    return id;
  } catch (error) {
    return "anon-" + Math.random().toString(36).slice(2, 10);
  }
})();

/* Origem da visita: utm_source, anúncio do Facebook (fbclid), site de origem ou directo */
function getTrafficSource() {
  try {
    const saved = sessionStorage.getItem("completude_src");
    if (saved) return JSON.parse(saved);
  } catch (error) {}

  const params = new URLSearchParams(window.location.search);
  let referrer = "";

  try {
    referrer = document.referrer
      ? new URL(document.referrer).hostname.replace(/^www\./, "")
      : "";
  } catch (error) {}

  let source = params.get("utm_source") || "";

  if (!source && params.get("fbclid")) source = "facebook";
  if (!source && referrer && referrer !== window.location.hostname) source = referrer;
  if (!source) source = "direto";

  const info = {
    source: source.toLowerCase(),
    medium: params.get("utm_medium") || "",
    campaign: params.get("utm_campaign") || "",
    referrer
  };

  try {
    sessionStorage.setItem("completude_src", JSON.stringify(info));
  } catch (error) {}

  return info;
}

function loadMetaPixel(id) {
  const pixelId = String(id || "").replace(/\D/g, "");

  if (!pixelId || window.fbq) return;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");

  META_PIXEL_ID = pixelId;
}

/* Regista uma acção: no Pixel (se existir) e na tabela "events" do Supabase */
function track(name, data = {}, pixel) {
  try {
    if (window.fbq && pixel) window.fbq("track", pixel.name, pixel.params || {});
  } catch (error) {}

  try {
    if (!window.supabaseClient) return;

    const origin = getTrafficSource();

    window.supabaseClient
      .from(EVENTS_TABLE)
      .insert({
        session_id: SESSION_ID,
        event: name,
        product_id: data.productId ? String(data.productId) : null,
        product_name: data.productName || null,
        value: data.value ?? null,
        source: origin.source,
        medium: origin.medium || null,
        campaign: origin.campaign || null,
        referrer: origin.referrer || null
      })
      .then(result => {
        if (result && result.error) console.warn("Evento não guardado:", result.error.message);
      });
  } catch (error) {
    console.warn("Evento não guardado:", error);
  }
}

function productTrackData(product, quantity = 1) {
  const value = getEffectivePrice(product) * quantity;

  return {
    data: { productId: product.id, productName: product.name, value },
    pixelParams: {
      content_name: product.name,
      content_ids: [String(product.id)],
      content_type: "product",
      value,
      currency: "MZN"
    }
  };
}

whatsappButton.addEventListener("click", () => {
  track("whatsapp_click", {}, { name: "Contact" });
});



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


let searchTrackTimer;

function trackSearchSoon() {
  clearTimeout(searchTrackTimer);

  searchTrackTimer = setTimeout(() => {
    const term = searchInput.value.trim();

    if (term.length >= 3) {
      track("search", { productName: term }, { name: "Search", params: { search_string: term } });
    }
  }, 1500);
}

searchInput.addEventListener("input", () => {
  trackSearchSoon();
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
   OPÇÕES DOS PRODUTOS (botões, como na Shein)
========================================= */

function createProductOptions(containerId, labelText, options, onSelect) {
  const container = document.getElementById(containerId);

  if (!Array.isArray(options) || options.length === 0) {
    container.innerHTML = "";
    container.hidden = true;
    return;
  }

  container.hidden = false;

  container.innerHTML = `
    <div class="option-title">
      ${labelText}:<span class="option-current"></span>
    </div>

    <div class="option-chips">
      ${options.map(option => `
        <button type="button" class="option-chip" data-value="${escapeHTML(option)}">
          ${escapeHTML(option)}
        </button>
      `).join("")}
    </div>
  `;

  const current = container.querySelector(".option-current");

  container.querySelectorAll(".option-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      container.querySelectorAll(".option-chip").forEach(item => {
        item.classList.toggle("selected", item === chip);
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

  if (isFavorite(selectedProduct.id)) {
    const info = productTrackData(selectedProduct);
    track("favorite", info.data, { name: "AddToWishlist", params: info.pixelParams });
  }
});

document.getElementById("quantityMinus").addEventListener("click", () => {
  detailQuantity.value = Math.max(1, Number(detailQuantity.value || 1) - 1);
});

document.getElementById("quantityPlus").addEventListener("click", () => {
  detailQuantity.value = Number(detailQuantity.value || 1) + 1;
});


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

  const viewInfo = productTrackData(product);
  track("view_product", viewInfo.data, { name: "ViewContent", params: viewInfo.pixelParams });

  const isAvailable = product.available !== false;

  detailOrderButton.disabled = !isAvailable;

  detailOrderButton.textContent = isAvailable
    ? detailOrderButtonDefaultText
    : "Produto esgotado";

  detailOrderButton.onclick = isAvailable
    ? openOrderModal
    : null;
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

  const startInfo = productTrackData(selectedProduct, selectedQuantity);

  track("order_start", startInfo.data, {
    name: "InitiateCheckout",
    params: { ...startInfo.pixelParams, num_items: selectedQuantity }
  });

  orderForm.reset();

  // Reiniciar a selecção de cidade e bairro
  resetNeighborhoodSelect();

  orderSection.hidden = false;
  orderSection.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  setMinimumDeliveryDate();

  document.getElementById("name").focus();
}


/* =========================================
   FECHAR FORMULÁRIO DE ENCOMENDA
========================================= */

function closeOrderWindow() {
  orderSection.hidden = true;

  orderSection.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");
}

closeOrderModal.addEventListener("click", closeOrderWindow);

orderBackdrop.addEventListener("click", closeOrderWindow);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !orderSection.hidden) {
    closeOrderWindow();
  }
});


/* =========================================
   ENVIAR ENCOMENDA PARA WHATSAPP
========================================= */

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!selectedProduct) return;

  if (selectedProduct.available === false) {
    alert("Este produto está esgotado. Não é possível efectuar a encomenda.");

    closeOrderWindow();

    return;
  }

  const customerName =
    document.getElementById("name").value.trim();

  const customerPhone =
    document.getElementById("phone").value.trim();

  const deliveryDate =
    document.getElementById("deliveryDate").value;

  const city = deliveryCity.value;

  const neighborhood = deliveryNeighborhood.value;

  const location =
    document.getElementById("location").value.trim();

  if (
    !customerName ||
    !customerPhone ||
    !deliveryDate ||
    !city ||
    !neighborhood ||
    !location
  ) {
    alert("Por favor, preencha todos os campos da encomenda.");
    return;
  }

  const unitPrice = getEffectivePrice(selectedProduct);
  const total = unitPrice * selectedQuantity;

  const message = `
*NOVA ENCOMENDA - ${STORE_NAME}*

*Produto:* ${selectedProduct.name}
*Cor:* ${selectedColor || "Não aplicável"}
*Tamanho:* ${selectedSize || "Não aplicável"}
*Quantidade:* ${selectedQuantity}
*Preço unitário:* ${formatPrice(unitPrice)}
*Total:* ${formatPrice(total)}

*DADOS DO CLIENTE*

*Nome:* ${customerName}
*Telefone:* ${customerPhone}

*DADOS DE ENTREGA*

*Cidade:* ${city}
*Bairro:* ${neighborhood}
*Rua e referência:* ${location}
*Dia preferido:* ${deliveryDate}

*Entrega:* Grátis em Maputo e Matola
*Pagamento:* Na entrega

Encomenda enviada através da loja online ${STORE_NAME}.
  `.trim();

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  /* Guarda no painel admin sem esperar, para o WhatsApp abrir logo */
  saveOrderToDatabase({
    customerName,
    customerPhone,
    productId: selectedProduct.id,
    productName: selectedProduct.name,
    color: selectedColor || null,
    size: selectedSize || null,
    quantity: selectedQuantity,
    unitPrice,
    total,
    city,
    neighborhood,
    address: location,
    deliveryDate
  });

  const sentInfo = productTrackData(selectedProduct, selectedQuantity);

  track("order_sent", sentInfo.data, {
    name: "Lead",
    params: { ...sentInfo.pixelParams, num_items: selectedQuantity }
  });

  window.open(whatsappURL, "_blank");
});



/* =========================================
   DEFINIÇÕES DA LOJA (editadas no painel admin)
========================================= */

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
    if (settings.meta_pixel_id) loadMetaPixel(settings.meta_pixel_id);

    whatsappButton.href = `https://wa.me/${WHATSAPP_NUMBER}`;

    const strip = document.querySelectorAll(".welcome-strip span");
    if (strip[0]) strip[0].textContent = DELIVERY_MESSAGE;
    if (strip[1]) strip[1].textContent = PAYMENT_MESSAGE;

    const highlight = document.querySelector(".highlight-bar span");
    if (highlight) highlight.textContent = DELIVERY_MESSAGE;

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

  track("page_view");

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
     
