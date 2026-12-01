
const WHATSAPP_NUMBER = "258879895077";

let selectedProduct = null;
let selectedColor = "";
let selectedSize = "";
let selectedQuantity = 1;

const categories = window.CATEGORIES || [];
const products = window.PRODUCTS || [];

const categoryList = document.getElementById("categoryList");
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const orderForm = document.getElementById("orderForm");
const orderSection = document.getElementById("pedido");

function formatPrice(price) {
  return Number(price).toLocaleString("pt-MZ") + " MT";
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// CATEGORIAS
function renderCategories() {
  categoryList.innerHTML = `
    <button class="category-button" data-category="todos">
      Todos
    </button>
    ${categories.map(category => `
      <button class="category-button"
        data-category="${escapeHTML(category.id)}">
        ${escapeHTML(category.name)}
      </button>
    `).join("")}
  `;

  categoryList.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderProducts();
    });
  });
}

let activeCategory = "todos";

// CATÁLOGO
function renderProducts() {
  const search = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      activeCategory === "todos" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search);

    return matchesCategory &&
      matchesSearch &&
      product.available !== false;
  });

  productList.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <img
        src="${escapeHTML(product.images[0])}"
        alt="${escapeHTML(product.name)}"
        class="product-image"
      >

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>

        <p class="product-price">
          ${formatPrice(product.price)}
        </p>

        <button
          type="button"
          class="product-button"
          data-product="${escapeHTML(product.id)}">
          VER PRODUTO
        </button>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyMessage").hidden =
    filteredProducts.length > 0;

  productList.querySelectorAll(".product-button").forEach(button => {
    button.addEventListener("click", () => {
      window.location.href =
        "./?produto=" + encodeURIComponent(button.dataset.product);
    });
  });
}

// CRIAR OPÇÕES DE COR E TAMANHO
function createProductOptions(containerId, selectId, labelText, options) {
  const container = document.getElementById(containerId);

  if (!Array.isArray(options) || options.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <label for="${selectId}">${labelText}</label>
    <select id="${selectId}" required>
      <option value="">Seleccionar ${labelText.toLowerCase()}</option>
      ${options.map(option => `
        <option value="${escapeHTML(option)}">
          ${escapeHTML(option)}
        </option>
      `).join("")}
    </select>
  `;
}

// PÁGINA INDIVIDUAL DO PRODUTO
function renderProductDetail(product) {
  selectedProduct = product;

  document.getElementById("welcome").hidden = true;
  document.getElementById("categorias").hidden = true;
  document.getElementById("catalogo").hidden = true;
  document.querySelector(".benefits").hidden = true;

  document.getElementById("productDetail").hidden = false;

  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailPrice").textContent =
    formatPrice(product.price);
  document.getElementById("detailDescription").textContent =
    product.description || "";

  document.getElementById("detailGallery").innerHTML =
    product.images.map(image => `
      <img
        src="${escapeHTML(image)}"
        alt="${escapeHTML(product.name)}"
      >
    `).join("");

  createProductOptions(
    "detailColors",
    "productColor",
    "Escolha a cor",
    product.colors
  );

  createProductOptions(
    "detailSizes",
    "productSize",
    "Escolha o tamanho",
    product.sizes
  );

  document.getElementById("detailQuantity").value = 1;

  document.getElementById("detailOrderButton")
    .addEventListener("click", () => {

      const colorSelect = document.getElementById("productColor");
      const sizeSelect = document.getElementById("productSize");

      selectedColor = colorSelect ? colorSelect.value : "";
      selectedSize = sizeSelect ? sizeSelect.value : "";

      selectedQuantity = Number(
        document.getElementById("detailQuantity").value
      );

      if (colorSelect && !selectedColor) {
        alert("Por favor, escolha a cor.");
        colorSelect.focus();
        return;
      }

      if (sizeSelect && !selectedSize) {
        alert("Por favor, escolha o tamanho.");
        sizeSelect.focus();
        return;
      }

      if (!Number.isInteger(selectedQuantity) || selectedQuantity < 1) {
        alert("Seleccione uma quantidade válida.");
        return;
      }

      const total = product.price * selectedQuantity;

      document.getElementById("selectedProduct").textContent =
        `${product.name} | Cor: ${selectedColor || "Não aplicável"} | Tamanho: ${selectedSize || "Não aplicável"} | Quantidade: ${selectedQuantity} | Total: ${formatPrice(total)}`;

      orderForm.reset();

      orderSection.hidden = false;

      orderSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
}

// PESQUISA
searchInput.addEventListener("input", renderProducts);

// DATA DE ENTREGA: IMPEDIR DATAS PASSADAS
const deliveryDate = document.getElementById("deliveryDate");

const today = new Date();
const localDate =
  today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

deliveryDate.min = localDate;

// ENVIAR PEDIDO PELO WHATSAPP
orderForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!selectedProduct) {
    alert("Não foi possível identificar o produto.");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = deliveryDate.value;
  const location = document.getElementById("location").value.trim();

  const total = selectedProduct.price * selectedQuantity;

  const message = `
*NOVO PEDIDO — COMPLETUDE*

*PRODUTO*
Produto: ${selectedProduct.name}
Preço unitário: ${formatPrice(selectedProduct.price)}
Cor: ${selectedColor || "Não aplicável"}
Tamanho: ${selectedSize || "Não aplicável"}
Quantidade: ${selectedQuantity}
Total: ${formatPrice(total)}

*DADOS DO CLIENTE*
Nome: ${name}
Telefone: ${phone}
Data pretendida de entrega: ${date}
Endereço: ${location}

*ENTREGA:* Grátis em Maputo e Matola
*PAGAMENTO:* Na entrega

Aguardo a confirmação do meu pedido.
  `.trim();

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});

// INICIALIZAÇÃO
renderCategories();
renderProducts();

const params = new URLSearchParams(window.location.search);
const productId = params.get("produto");

if (productId) {
  const product = products.find(item => item.id === productId);

  if (product) {
    renderProductDetail(product);
  }
}
