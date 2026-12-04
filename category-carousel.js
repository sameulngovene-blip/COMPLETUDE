/* COMPLETUDE — CARROSSÉIS POR CATEGORIA
   Carregar depois de script.js.
   Mantém as funções existentes de preços, segurança e detalhe do produto.
*/

(function () {
  "use strict";

  function getActiveCategory() {
    const activeButton = document.querySelector(
      "#categoryList .category-button.active"
    );
    return activeButton ? activeButton.dataset.category : "todos";
  }

  function makeProductCard(product) {
    const isAvailable = product.available !== false;
    const hasPromotion =
      Number(product.promotional_price) > 0 &&
      Number(product.promotional_price) < Number(product.price);

    const image = Array.isArray(product.images) ? product.images[0] : "";

    return `
      <article class="product-card">
        <div class="product-image-container">
          <img
            class="product-image"
            src="${escapeHTML(image || "")}"
            alt="${escapeHTML(product.name || "Produto")}"
            loading="lazy"
          >
          ${hasPromotion ? `
            <span class="product-promo-label">EM PROMOÇÃO</span>
          ` : ""}
        </div>
        <div class="product-info">
          <span class="product-status ${isAvailable ? "available" : "unavailable"}">
            ${isAvailable ? "DISPONÍVEL" : "ESGOTADO"}
          </span>
          <h3>${escapeHTML(product.name || "")}</h3>
          ${getPromotionHTML(product)}
          <a
            class="product-button"
            href="./?produto=${encodeURIComponent(product.id)}"
          >VER PRODUTO</a>
        </div>
      </article>
    `;
  }

  function makeCarouselSection(category, products) {
    const safeId = String(category.id).replace(/[^a-zA-Z0-9_-]/g, "");
    const trackId = `category-track-${safeId}`;

    return `
      <section class="category-carousel-section">
        <div class="category-carousel-heading">
          <h3>${escapeHTML(category.name)}</h3>
          <div class="category-carousel-actions">
            <button
              type="button"
              class="category-see-all"
              data-see-category="${escapeHTML(category.id)}"
            >Ver todos</button>
            <button
              type="button"
              class="category-arrow"
              data-scroll-track="${trackId}"
              data-scroll-direction="-1"
              aria-label="Ver produtos anteriores"
            >&#10094;</button>
            <button
              type="button"
              class="category-arrow"
              data-scroll-track="${trackId}"
              data-scroll-direction="1"
              aria-label="Ver mais produtos"
            >&#10095;</button>
          </div>
        </div>
        <div class="category-carousel-track" id="${trackId}">
          ${products.map(makeProductCard).join("")}
        </div>
      </section>
    `;
  }

  function renderProducts() {
    if (!Array.isArray(window.PRODUCTS)) return;

    const searchInput = document.getElementById("searchInput");
    const productList = document.getElementById("productList");
    const catalogTitle = document.getElementById("catalogTitle");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!productList || !catalogTitle || !emptyMessage) return;

    const searchTerm = (searchInput?.value || "").toLowerCase().trim();
    const activeCategory = getActiveCategory();

    const filtered = window.PRODUCTS.filter(product => {
      const matchesCategory =
        activeCategory === "todos" ||
        product.category === activeCategory;

      const matchesSearch =
        String(product.name || "").toLowerCase().includes(searchTerm) ||
        String(product.description || "").toLowerCase().includes(searchTerm);

      return matchesCategory && matchesSearch;
    });

    const selectedCategory = (window.CATEGORIES || []).find(
      category => category.id === activeCategory
    );

    catalogTitle.textContent =
      activeCategory === "todos"
        ? "Todos os produtos"
        : (selectedCategory?.name || "Produtos");

    emptyMessage.hidden = filtered.length > 0;
    productList.innerHTML = "";

    if (!filtered.length) return;

    if (activeCategory !== "todos") {
      const category = selectedCategory || {
        id: activeCategory,
        name: "Produtos"
      };
      productList.innerHTML = makeCarouselSection(category, filtered);
    } else {
      const categories = Array.isArray(window.CATEGORIES)
        ? window.CATEGORIES
        : [];

      const sections = categories.map(category => {
        const categoryProducts = filtered.filter(
          product => product.category === category.id
        );
        return categoryProducts.length
          ? makeCarouselSection(category, categoryProducts)
          : "";
      }).join("");

      const uncategorized = filtered.filter(product =>
        !categories.some(category => category.id === product.category)
      );

      productList.innerHTML =
        sections +
        (uncategorized.length
          ? makeCarouselSection(
              { id: "outros", name: "Outros produtos" },
              uncategorized
            )
          : "");
    }

    productList.querySelectorAll("[data-see-category]").forEach(button => {
      button.addEventListener("click", () => {
        const categoryButton = document.querySelector(
          `#categoryList [data-category="${CSS.escape(button.dataset.seeCategory)}"]`
        );
        if (categoryButton) {
          categoryButton.click();
          document.getElementById("catalogo")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      });
    });

    productList.querySelectorAll("[data-scroll-track]").forEach(button => {
      button.addEventListener("click", () => {
        const track = document.getElementById(button.dataset.scrollTrack);
        if (!track) return;
        const direction = Number(button.dataset.scrollDirection) || 1;
        track.scrollBy({
          left: direction * Math.max(track.clientWidth * 0.8, 240),
          behavior: "smooth"
        });
      });
    });
  }

  // Substitui a função global usada pela pesquisa e pelos filtros existentes.
  window.renderProducts = renderProducts;
  renderProducts();

  // A declaração original de renderProducts é global em scripts clássicos.
  // Esta atribuição mantém também a chamada pelo identificador global.
  try {
    renderProducts = renderProducts;
  } catch (error) {
    // A atribuição a window acima já cobre ambientes sem binding global gravável.
  }
})();
