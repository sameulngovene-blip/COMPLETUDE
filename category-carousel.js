
/* =========================================
   COMPLETUDE — CARROSSÉIS POR CATEGORIA
   Integração com o script.js original
========================================= */

(function () {
  "use strict";

  function createProductCard(product) {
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
            alt="${escapeHTML(product.name || "Produto")}"
            loading="lazy"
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

          <h3>${escapeHTML(product.name || "")}</h3>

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
  }


  function createCategoryCarousel(category, products) {
    const safeId = String(category.id).replace(/[^a-zA-Z0-9_-]/g, "");
    const trackId = "category-track-" + safeId;

    return `
      <section class="category-carousel-section">

        <div class="category-carousel-heading">

          <h3>${escapeHTML(category.name)}</h3>

          <div class="category-carousel-actions">

            <button
              type="button"
              class="category-see-all"
              data-see-category="${escapeHTML(category.id)}"
            >
              Ver todos
            </button>

            <button
              type="button"
              class="category-arrow"
              data-scroll-track="${trackId}"
              data-scroll-direction="-1"
              aria-label="Produtos anteriores"
            >
              &#10094;
            </button>

            <button
              type="button"
              class="category-arrow"
              data-scroll-track="${trackId}"
              data-scroll-direction="1"
              aria-label="Mais produtos"
            >
              &#10095;
            </button>

          </div>

        </div>

        <div
          class="category-carousel-track"
          id="${trackId}"
        >
          ${products.map(createProductCard).join("")}
        </div>

      </section>
    `;
  }


  function renderCarouselProducts() {
    if (!Array.isArray(window.PRODUCTS)) return;

    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredProducts = window.PRODUCTS.filter(product => {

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
        : selectedCategory?.name || "Produtos";

    emptyMessage.hidden = filteredProducts.length > 0;

    productList.innerHTML = "";

    if (!filteredProducts.length) return;


    /*
      Quando o cliente escolhe uma categoria específica
      ou pesquisa um produto, mostramos a grelha normal.
    */

    if (activeCategory !== "todos" || searchTerm) {

      productList.innerHTML = filteredProducts
        .map(createProductCard)
        .join("");

      return;
    }


    /*
      Na página inicial, mostramos uma fila horizontal
      para cada categoria.
    */

    const categories = Array.isArray(window.CATEGORIES)
      ? window.CATEGORIES
      : [];

    let sections = categories.map(category => {

      const categoryProducts = filteredProducts.filter(
        product => product.category === category.id
      );

      if (!categoryProducts.length) return "";

      return createCategoryCarousel(category, categoryProducts);

    }).join("");


    /*
      Produtos sem categoria aparecem numa secção própria.
    */

    const uncategorized = filteredProducts.filter(product =>
      !categories.some(category => category.id === product.category)
    );

    if (uncategorized.length) {
      sections += createCategoryCarousel(
        { id: "outros", name: "Outros produtos" },
        uncategorized
      );
    }

    productList.innerHTML = sections;


    /*
      Botão VER TODOS
    */

    productList.querySelectorAll("[data-see-category]").forEach(button => {

      button.addEventListener("click", function () {

        const categoryId = button.dataset.seeCategory;

        const categoryButton = Array.from(
          categoryList.querySelectorAll("[data-category]")
        ).find(item => item.dataset.category === categoryId);

        if (categoryButton) {
          categoryButton.click();

          catalogSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }

      });

    });


    /*
      Setas de navegação dos carrosséis
    */

    productList.querySelectorAll("[data-scroll-track]").forEach(button => {

      button.addEventListener("click", function () {

        const track = document.getElementById(
          button.dataset.scrollTrack
        );

        if (!track) return;

        const direction =
          Number(button.dataset.scrollDirection) || 1;

        track.scrollBy({
          left: direction * Math.max(track.clientWidth * 0.8, 240),
          behavior: "smooth"
        });

      });

    });

  }


  /*
    Substitui a função original mantendo os mesmos filtros,
    a pesquisa e os eventos das categorias.
  */

  renderProducts = renderCarouselProducts;


  /*
    A função antiga continua ligada ao campo de pesquisa.
    Este novo evento garante que o resultado final seja
    apresentado com a nova renderização.
  */

  searchInput.addEventListener("input", renderCarouselProducts);


  /*
    Primeira apresentação
  */

  renderCarouselProducts();

})();
