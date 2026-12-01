
const WHATSAPP_NUMBER = "258879895077";

const categories = window.CATEGORIES || [];
const products = window.PRODUCTS || [];

let selectedCategory = "todos";
let selectedProduct = null;

const categoryList = document.getElementById("categoryList");
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const catalogTitle = document.getElementById("catalogTitle");
const emptyMessage = document.getElementById("emptyMessage");

const orderForm = document.getElementById("orderForm");
const selectedProductBox = document.getElementById("selectedProduct");
const colorSelect = document.getElementById("color");
const sizeSelect = document.getElementById("size");

const productDetail = document.getElementById("productDetail");
const welcome = document.getElementById("welcome");

function formatPrice(price) {
  return Number(price).toLocaleString("pt-PT") + " MT";
}

// CATEGORIAS
function renderCategories() {
  categoryList.innerHTML = "";

  const allButton = document.createElement("button");
  allButton.className = "category-button active";
  allButton.textContent = "Todos";
  allButton.onclick = () => filterCategory("todos", allButton);

  categoryList.appendChild(allButton);

  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "category-button";
    button.textContent = category.name;
    button.onclick = () => filterCategory(category.id, button);
    categoryList.appendChild(button);
  });
}

function filterCategory(categoryId, button) {
  selectedCategory = categoryId;

  document.querySelectorAll(".category-button").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");

  const category = categories.find(item => item.id === categoryId);
  catalogTitle.textContent = category ? category.name : "Todos os produtos";

  renderProducts();
}

// CATÁLOGO
function renderProducts() {
  const search = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      selectedCategory === "todos" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch && product.available;
  });

  productList.innerHTML = "";
  emptyMessage.hidden = filteredProducts.length > 0;

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.images[0];
    image.alt = product.name;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.className = "product-button";
    button.textContent = "VER PRODUTO";
    button.onclick = () => {
      window.location.href =
        "./?produto=" + encodeURIComponent(product.id);
    };

    info.append(name, description, price, button);
    card.append(image, info);
    productList.appendChild(card);
  });
}

// GALERIA E DETALHES
function renderProductDetail(product) {
  welcome.hidden = true;
  productDetail.hidden = false;

  document.getElementById("categorias").hidden = true;
  document.getElementById("catalogo").hidden = true;
  document.querySelector(".benefits").hidden = true;

  document.title = product.name + " | COMPLETUDE.";

  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailPrice").textContent =
    formatPrice(product.price);
  document.getElementById("detailDescription").textContent =
    product.description;

  const gallery = document.getElementById("detailGallery");
  gallery.innerHTML = "";

  product.images.forEach((imagePath, index) => {
    const image = document.createElement("img");
    image.src = imagePath;
    image.alt = product.name + " - imagem " + (index + 1);
    image.loading = index === 0 ? "eager" : "lazy";

    gallery.appendChild(image);
  });

  const colors = document.getElementById("detailColors");
  const sizes = document.getElementById("detailSizes");

  colors.textContent = product.colors?.length
    ? "Cores disponíveis: " + product.colors.join(", ")
    : "";

  sizes.textContent = product.sizes?.length
    ? "Tamanhos disponíveis: " + product.sizes.join(", ")
    : "";

  document.getElementById("detailOrderButton").onclick = () => {
    selectProduct(product.id);
  };
}

// OPÇÕES DA ENCOMENDA
function fillOptions(select, options, placeholder) {
  select.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = options?.length ? placeholder : "Não aplicável";

  select.appendChild(first);

  (options || []).forEach(option => {
    const item = document.createElement("option");
    item.value = option;
    item.textContent = option;
    select.appendChild(item);
  });

  const label = document.querySelector(`label[for="${select.id}"]`);

  if (label) {
    label.hidden = !options?.length;
  }

  select.hidden = !options?.length;
}

function selectProduct(productId) {
  selectedProduct = products.find(item => item.id === productId);

  if (!selectedProduct) return;

  orderForm.reset();

  fillOptions(colorSelect, selectedProduct.colors, "Seleccionar cor");
  fillOptions(sizeSelect, selectedProduct.sizes, "Seleccionar tamanho");

  selectedProductBox.textContent =
    selectedProduct.name + " — " + formatPrice(selectedProduct.price);

  document.getElementById("pedido").scrollIntoView({
    behavior: "smooth"
  });
}

// ENCOMENDA PELO WHATSAPP
orderForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!selectedProduct) {
    alert("Seleccione primeiro um produto.");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const color = colorSelect.value;
  const size = sizeSelect.value;
  const quantity = Number(document.getElementById("quantity").value);
  const location = document.getElementById("location").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!name || !phone || !location || quantity < 1) {
    alert("Preencha correctamente os campos obrigatórios.");
    return;
  }

  if (selectedProduct.colors?.length && !color) {
    alert("Seleccione uma cor.");
    return;
  }

  if (selectedProduct.sizes?.length && !size) {
    alert("Seleccione um tamanho.");
    return;
  }

  const total = selectedProduct.price * quantity;

  const message = `
Olá, COMPLETUDE! Quero fazer uma encomenda.

PRODUTO: ${selectedProduct.name}
PREÇO: ${formatPrice(selectedProduct.price)}
QUANTIDADE: ${quantity}
TOTAL: ${formatPrice(total)}
COR: ${color || "Não aplicável"}
TAMANHO: ${size || "Não aplicável"}

DADOS DO CLIENTE
Nome: ${name}
Telefone: ${phone}
Localização: ${location}
Observações: ${notes || "Nenhuma"}

Entrega grátis em Maputo e Matola.
Pagamento na entrega.

Aguardo a confirmação da minha encomenda.
`;

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});

// INICIALIZAÇÃO
function initializeStore() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("produto");

  if (productId) {
    const product = products.find(item =>
      item.id === productId && item.available
    );

    if (product) {
      renderProductDetail(product);
      renderCategories();
      renderProducts();
      return;
    }
  }

  renderCategories();
  renderProducts();
}

searchInput.addEventListener("input", renderProducts);

initializeStore();
