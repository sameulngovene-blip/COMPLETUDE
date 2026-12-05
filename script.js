
/* =========================================
   COMPLETUDE — CONFIGURAÇÕES
========================================= */

const WHATSAPP_NUMBER = "258879895077";

const productDetail = document.getElementById("productDetail");
const welcome = document.getElementById("welcome");
const categoriesSection = document.getElementById("categorias");
const catalogSection = document.getElementById("catalogo");
const benefitsSection = document.querySelector(".benefits");

const categoryList = document.getElementById("categoryList");
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const catalogTitle = document.getElementById("catalogTitle");
const emptyMessage = document.getElementById("emptyMessage");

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

function formatPrice(price) {
  return Number(price).toLocaleString("pt-PT") + " MT";
}

function getEffectivePrice(product) {
  const normalPrice = Number(product.price);
  const promoPrice = Number(product.promotional_price);

  if (
    Number.isFinite(promoPrice) &&
    promoPrice > 0 &&
    promoPrice < normalPrice
  ) {
    return promoPrice;
  }

  return normalPrice;
}

function getPromotionHTML(product) {
  const normalPrice = Number(product.price);
  const promoPrice = Number(product.promotional_price);

  if (
    !Number.isFinite(promoPrice) ||
    promoPrice <= 0 ||
    promoPrice >= normalPrice
  ) {
    return `
      <p class="product-price">
        ${formatPrice(normalPrice)}
      </p>
    `;
  }

  const discount = Math.round(
    ((normalPrice - promoPrice) / normalPrice) * 100
  );

  return `
    <div class="promotion-info">
      <span class="promotion-badge">-${discount}%</span>

      <div class="promotion-prices">
        <span class="old-price">
          ${formatPrice(normalPrice)}
        </span>

        <span class="new-price">
          ${formatPrice(promoPrice)}
        </span>
      </div>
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
   CATEGORIAS
========================================= */

function renderCategories() {
  if (!Array.isArray(window.CATEGORIES)) return;

  categoryList.innerHTML = `
    <button class="category-button" data-category="todos">
      Todos
    </button>

    ${window.CATEGORIES.map(category => `
      <button
        class="category-button"
        data-category="${escapeHTML(category.id)}"
      >
        ${escapeHTML(category.name)}
      </button>
    `).join("")}
  `;

  categoryList.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;

      categoryList.querySelectorAll(".category-button").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      renderProducts();
    });
  });

  const firstButton = categoryList.querySelector('[data-category="todos"]');
  firstButton?.classList.add("active");
}


/* =========================================
   PRODUTOS E PESQUISA
========================================= */

function renderProducts() {
  if (!Array.isArray(window.PRODUCTS)) return;

  const searchTerm = searchInput.value.toLowerCase().trim();

  const filteredProducts = window.PRODUCTS.filter(product => {
    const matchesCategory =
      activeCategory === "todos" ||
      product.category === activeCategory;

    const matchesSearch =
      (product.name || "").toLowerCase().includes(searchTerm) ||
      (product.description || "").toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const category = window.CATEGORIES.find(
    item => item.id === activeCategory
  );

  catalogTitle.textContent =
    activeCategory === "todos"
      ? "Todos os produtos"
      : category?.name || "Produtos";

  emptyMessage.hidden = filteredProducts.length > 0;

  productList.innerHTML = filteredProducts.map(product => {
    const isAvailable = product.available !== false;

    const hasPromotion =
      Number(product.promotional_price) > 0 &&
      Number(product.promotional_price) < Number(product.price);

    return `
      <article class="product-card">

        <div class="product-image-container">

          <img
            class="product-image"
            src="${escapeHTML(product.images?.[0] || "")}"
            alt="${escapeHTML(product.name)}"
          >

          ${hasPromotion ? `
            <span class="product-promo-label">
              EM PROMOÇÃO
            </span>
          ` : ""}

        </div>

        <div class="product-info">

          <span class="product-status ${isAvailable ? "available" : "unavailable"}">
            ${isAvailable ? "DISPONÍVEL" : "ESGOTADO"}
          </span>

          <h3>${escapeHTML(product.name)}</h3>

          ${getPromotionHTML(product)}

          <a
            class="product-button"
            href="./?produto=${encodeURIComponent(product.id)}"
          >
            VER PRODUTO
          </a>

        </div>
      </article>
    `;
  }).join("");
}

searchInput.addEventListener("input", renderProducts);


/* =========================================
   OPÇÕES DOS PRODUTOS
========================================= */

function createProductOptions(containerId, fieldId, labelText, options) {
  const container = document.getElementById(containerId);

  if (!Array.isArray(options) || options.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <div class="product-option">

      <label for="${fieldId}">
        ${labelText}
      </label>

      <select id="${fieldId}" required>

        <option value="">
          Seleccionar ${labelText.toLowerCase()}
        </option>

        ${options.map(option => `
          <option value="${escapeHTML(option)}">
            ${escapeHTML(option)}
          </option>
        `).join("")}

      </select>

    </div>
  `;
}


/* =========================================
   DETALHES DO PRODUTO
========================================= */


function renderProductDetail(product) {
  selectedProduct = product;

  welcome.hidden = true;
  categoriesSection.hidden = true;
  catalogSection.hidden = true;
  benefitsSection.hidden = true;

  productDetail.hidden = false;

  detailName.textContent = product.name;
  detailPrice.innerHTML = getPromotionHTML(product);
  detailDescription.textContent = product.description;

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
          <button type="button" class="gallery-arrow gallery-prev">
            &#10094;
          </button>

          <button type="button" class="gallery-arrow gallery-next">
            &#10095;
          </button>
        ` : ""}

        <span class="gallery-counter">
          ${images.length ? "1 / " + images.length : "Sem fotografia"}
        </span>

        <span class="gallery-zoom-hint">
          TOQUE PARA AMPLIAR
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
    counter.textContent = `${currentImage + 1} / ${images.length}`;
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

  if (prevButton) {
    prevButton.addEventListener("click", previousImage);
  }

  if (nextButton) {
    nextButton.addEventListener("click", nextImage);
  }

  function enableSwipe(element, onLeft, onRight) {
    let startX = 0;

    element.addEventListener("touchstart", function(event) {
      startX = event.changedTouches[0].screenX;
    }, { passive: true });

    element.addEventListener("touchend", function(event) {
      const endX = event.changedTouches[0].screenX;
      const distance = endX - startX;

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
      <button type="button" class="fullscreen-close">
        &times;
      </button>

      <button type="button" class="fullscreen-prev">
        &#10094;
      </button>

      <img class="fullscreen-image" src="${escapeHTML(images[currentImage])}" alt="${escapeHTML(product.name)}">

      <button type="button" class="fullscreen-next">
        &#10095;
      </button>

      <span class="fullscreen-counter">
        ${currentImage + 1} / ${images.length}
      </span>
    `;

    document.body.appendChild(fullscreen);

    const fullImage = fullscreen.querySelector(".fullscreen-image");
    const fullCounter = fullscreen.querySelector(".fullscreen-counter");

    function updateFullscreen() {
      fullImage.src = images[currentImage];
      fullCounter.textContent = `${currentImage + 1} / ${images.length}`;
      updateGallery();
    }

    function closeFullscreen() {
      document.removeEventListener("keydown", keyboardNavigation);
      fullscreen.remove();
    }

    function keyboardNavigation(event) {
      if (event.key === "Escape") closeFullscreen();
      if (event.key === "ArrowRight") {
        nextImage();
        updateFullscreen();
      }
      if (event.key === "ArrowLeft") {
        previousImage();
        updateFullscreen();
      }
    }

    fullscreen.querySelector(".fullscreen-close")
      .addEventListener("click", closeFullscreen);

    fullscreen.querySelector(".fullscreen-prev")
      .addEventListener("click", function() {
        previousImage();
        updateFullscreen();
      });

    fullscreen.querySelector(".fullscreen-next")
      .addEventListener("click", function() {
        nextImage();
        updateFullscreen();
      });

    fullscreen.addEventListener("click", function(event) {
      if (event.target === fullscreen) closeFullscreen();
    });

    enableSwipe(fullscreen, function() {
      nextImage();
      updateFullscreen();
    }, function() {
      previousImage();
      updateFullscreen();
    });

    document.addEventListener("keydown", keyboardNavigation);
  }

  if (mainImage) {
    mainImage.addEventListener("click", openFullscreen);
  }

  createProductOptions(
    "detailColors",
    "selectedColor",
    "Cor",
    product.colors
  );

  createProductOptions(
    "detailSizes",
    "selectedSize",
    "Tamanho",
    product.sizes
  );

  detailQuantity.value = 1;

  const isAvailable = product.available !== false;

  detailOrderButton.disabled = !isAvailable;

  detailOrderButton.textContent = isAvailable
    ? detailOrderButtonDefaultText
    : "PRODUTO ESGOTADO";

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

  const colorSelect = document.getElementById("selectedColor");
  const sizeSelect = document.getElementById("selectedSize");

  selectedColor = colorSelect ? colorSelect.value : "";
  selectedSize = sizeSelect ? sizeSelect.value : "";

  selectedQuantity = Number(detailQuantity.value);

  if (colorSelect && !selectedColor) {
    alert("Por favor, seleccione a cor.");
    colorSelect.focus();
    return;
  }

  if (sizeSelect && !selectedSize) {
    alert("Por favor, seleccione o tamanho.");
    sizeSelect.focus();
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


orderForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (!selectedProduct) return;

  if (selectedProduct.available === false) {
    alert("Este produto está esgotado.");
    return;
  }

  const customerName = document.getElementById("name").value.trim();
  const customerPhone = document.getElementById("phone").value.trim();
  const deliveryDate = document.getElementById("deliveryDate").value;
  const city = deliveryCity.value;
  const neighborhood = deliveryNeighborhood.value;
  const location = document.getElementById("location").value.trim();

  if (!customerName || !customerPhone || !deliveryDate ||
      !city || !neighborhood || !location) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  if (!window.supabaseClient) {
    alert("Não foi possível ligar ao sistema.");
    return;
  }

  const unitPrice = getEffectivePrice(selectedProduct);
  const total = unitPrice * selectedQuantity;

  const submitButton = orderForm.querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "A GUARDAR ENCOMENDA...";
  }

  try {
    const { data: savedOrder, error } =
      await window.supabaseClient
        .from("orders")
        .insert({
          customer_name: customerName,
          customer_phone: customerPhone,
          product_id: selectedProduct.id,
          product_name: selectedProduct.name,
          product_color: selectedColor || null,
          product_size: selectedSize || null,
          quantity: selectedQuantity,
          unit_price: unitPrice,
          total: total,
          delivery_date: deliveryDate,
          delivery_city: city,
          delivery_neighborhood: neighborhood,
          delivery_location: location
        })
        .select("order_number")
        .single();

    if (error) throw error;

    const orderNumber = savedOrder.order_number;

    const message = `
*NOVA ENCOMENDA - COMPLETUDE*

*Número da encomenda:* #${orderNumber}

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

Encomenda registada na loja online COMPLETUDE.
    `.trim();

    const whatsappURL =
      "https://api.whatsapp.com/send?phone=" +
      WHATSAPP_NUMBER +
      "&text=" +
      encodeURIComponent(message);

    alert("Encomenda registada! Vamos abrir o WhatsApp.");

    window.location.href = whatsappURL;

  } catch (error) {
    console.error("Erro ao processar encomenda:", error);

    alert(
      "Ocorreu um erro ao registar a encomenda. Tente novamente."
    );

  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "ENVIAR PEDIDO PELO WHATSAPP";
    }
  }
});
       


  // VERIFICAR LIGAÇÃO AO SUPABASE
  if (!window.supabaseClient) {
    alert("Não foi possível ligar ao sistema. Tente novamente.");
    return;
  }

  const unitPrice = getEffectivePrice(selectedProduct);
  const total = unitPrice * selectedQuantity;

  // ABRIR UMA JANELA PARA O WHATSAPP
  // ANTES DA OPERAÇÃO ASSÍNCRONA

  const submitButton = orderForm.querySelector(
    'button[type="submit"]'
  );

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "A GUARDAR ENCOMENDA...";
  }

  try {

    // GUARDAR ENCOMENDA NO SUPABASE
    const { data: savedOrder, error } =
      await window.supabaseClient
        .from("orders")
        .insert({
          customer_name: customerName,
          customer_phone: customerPhone,

          product_id: selectedProduct.id,
          product_name: selectedProduct.name,

          product_color: selectedColor || null,
          product_size: selectedSize || null,

          quantity: selectedQuantity,
          unit_price: unitPrice,
          total: total,

          delivery_date: deliveryDate,
          delivery_city: city,
          delivery_neighborhood: neighborhood,
          delivery_location: location
        })
        .select("order_number")
        .single();

    if (error) {
      console.error("Erro ao guardar encomenda:", error);

      if (whatsappWindow) {
        whatsappWindow.close();
      }

      alert(
        "Não foi possível registar a encomenda. " +
        "Verifique a ligação e tente novamente."
      );

      return;
    }

    // NÚMERO GERADO PELA BASE DE DADOS
    const orderNumber = savedOrder.order_number;

    // MONTAR MENSAGEM DO WHATSAPP
    const message = `
*NOVA ENCOMENDA - COMPLETUDE*

*Número da encomenda:* #${orderNumber}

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

Encomenda registada na loja online COMPLETUDE.
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // ENCAMINHAR PARA O WHATSAPP
    window.location.assign(whatsappURL);

    closeOrderWindow();

  } catch (error) {

    console.error("Erro inesperado:", error);

    if (whatsappWindow) {
      whatsappWindow.close();
    }

    alert(
      "Ocorreu um erro ao processar a encomenda. " +
      "Tente novamente."
    );

  } finally {

    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "ENVIAR PEDIDO PELO WHATSAPP";
    }

  }

});



/* =========================================
   INICIALIZAÇÃO DA LOJA COM SUPABASE
========================================= */

async function initializeStore() {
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

    console.log("Produtos carregados do Supabase:", window.PRODUCTS);

  } catch (error) {
    console.error("Erro ao carregar produtos do Supabase:", error);
    console.warn("A utilizar os produtos locais como alternativa.");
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
     
