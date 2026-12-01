
const WHATSAPP_NUMBER = "258879895077";

let selectedProduct = null;
let activeCategory = "todos";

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

// MOSTRAR CATEGORIAS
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

// MOSTRAR PRODUTOS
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
          FAZER O PEDIDO
        </button>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyMessage").hidden =
    filteredProducts.length > 0;

  productList.querySelectorAll(".product-button").forEach(button => {
    button.addEventListener("click", () => {
      selectProduct(button.dataset.product);
    });
  });
}

// PREENCHER CORES E TAMANHOS
function fillOptions(selectId, options) {
  const select = document.getElementById(selectId);
  const label = document.querySelector(`label[for="${selectId}"]`);

  select.innerHTML = "";

  const hasOptions = Array.isArray(options) && options.length > 0;

  select.hidden = !hasOptions;
  select.required = hasOptions;

  if (label) {
    label.hidden = !hasOptions;
  }

  if (!hasOptions) return;

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Seleccionar";
  select.appendChild(placeholder);

  options.forEach(option => {
    const element = document.createElement("option");
    element.value = option;
    element.textContent = option;
    select.appendChild(element);
  });
}

// SELECCIONAR PRODUTO E MOSTRAR FORMULÁRIO
function selectProduct(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  selectedProduct = product;

  document.getElementById("selectedProduct").textContent =
    `${product.name} — ${formatPrice(product.price)}`;

  orderForm.reset();

  fillOptions("color", product.colors);
  fillOptions("size", product.sizes);

  orderSection.hidden = false;

  orderSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// PÁGINA INDIVIDUAL DO PRODUTO
function renderProductDetail(product) {
  document.getElementById("welcome").hidden = true;
  document.getElementById("categorias").hidden = true;
  document.getElementById("catalogo").hidden = true;
  document.querySelector(".benefits").hidden = true;

  const detail = document.getElementById("productDetail");
  detail.hidden = false;

  document.getElementById("detailName").textContent = product.name;

  document.getElementById("detailPrice").textContent =
    formatPrice(product.price);

  document.getElementById("detailDescription").textContent =
    product.description || "";

  document.getElementById("detailGallery").innerHTML =
    product.images.map(image => `
      <img src="${escapeHTML(image)}"
        alt="${escapeHTML(product.name)}">
    `).join("");

  document.getElementById("detailColors").textContent =
    product.colors?.length
      ? "Cores disponíveis: " + product.colors.join(", ")
      : "";

  document.getElementById("detailSizes").textContent =
    product.sizes?.length
      ? "Tamanhos disponíveis: " + product.sizes.join(", ")
      : "";

  document.getElementById("detailOrderButton")
    .addEventListener("click", () => {
      selectProduct(product.id);
    });
}

// PESQUISA
searchInput.addEventListener("input", renderProducts);

// ENVIAR PEDIDO PELO WHATSAPP
orderForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!selectedProduct) {
    alert("Seleccione primeiro um produto.");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const color = document.getElementById("color").value;
  const size = document.getElementById("size").value;
  const quantity = Number(document.getElementById("quantity").value);
  const location = document.getElementById("location").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const total = selectedProduct.price * quantity;

  const message = `
*NOVO PEDIDO — COMPLETUDE*

*Produto:* ${selectedProduct.name}
*Preço unitário:* ${formatPrice(selectedProduct.price)}
*Quantidade:* ${quantity}
*Total:* ${formatPrice(total)}

*Cor:* ${color || "Não aplicável"}
*Tamanho:* ${size || "Não aplicável"}

*Dados do cliente*
*Nome:* ${name}
*Telefone:* ${phone}
*Localização:* ${location}

*Observações:* ${notes || "Nenhuma"}

*Entrega:* Grátis em Maputo e Matola
*Pagamento:* Na entrega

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
