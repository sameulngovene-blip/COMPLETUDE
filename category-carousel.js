
/* =========================================
   COMPLETUDE — CARROSSEIS POR CATEGORIA
========================================= */

(function () {
  "use strict";

  /* =====================================
     CARTÃO DE PRODUTO
  ===================================== */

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


  /* =====================================
     CRIAR CARROSSEL DE UMA CATEGORIA
  ===================================== */

  function createCategoryCarousel(category, products) {
    const safeId = String(category.id).replace(
      /[^a-zA-Z0-9_-]/g,
      ""
    );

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


  /* =====================================
     MOSTRAR PRODUTOS E CARROSSEIS
  ===================================== */

  function renderCarouselProducts() {

    if (!Array.isArray(window.PRODUCTS)) return;

    const searchTerm = searchInput.value
      .toLowerCase()
      .trim();

    const filteredProducts = window.PRODUCTS.filter(product => {

      const matchesCategory =
        activeCategory === "todos" ||
        product.category === activeCategory;

      const matchesSearch =
        String(product.name || "")
          .toLowerCase()
          .includes(searchTerm) ||

        String(product.description || "")
          .toLowerCase()
          .includes(searchTerm);

      return matchesCategory && matchesSearch;
    });


    /* TÍTULO DO CATÁLOGO */

    const categories = Array.isArray(window.CATEGORIES)
      ? window.CATEGORIES
      : [];

    const selectedCategory = categories.find(
      category => category.id === activeCategory
    );

    catalogTitle.textContent =
      activeCategory === "todos"
        ? "Todos os produtos"
        : selectedCategory?.name || "Produtos";


    /* MENSAGEM DE CATÁLOGO VAZIO */

    emptyMessage.hidden = filteredProducts.length > 0;

    productList.innerHTML = "";

    if (!filteredProducts.length) return;


    /* FILTRO DE CATEGORIA OU PESQUISA:
       MOSTRAR GRELHA NORMAL */

    if (activeCategory !== "todos" || searchTerm) {

      productList.innerHTML = filteredProducts
        .map(createProductCard)
        .join("");

      return;
    }


    /* MOSTRAR UM CARROSSEL POR CATEGORIA */

    let sections = categories.map(category => {

      const categoryProducts = filteredProducts.filter(
        product => product.category === category.id
      );

      if (!categoryProducts.length) return "";

      return createCategoryCarousel(
        category,
        categoryProducts
      );

    }).join("");


    /* PRODUTOS SEM CATEGORIA RECONHECIDA */

    const uncategorized = filteredProducts.filter(product => {

      return !categories.some(
        category => category.id === product.category
      );

    });

    if (uncategorized.length) {

      sections += createCategoryCarousel(
        {
          id: "outros",
          name: "Outros produtos"
        },
        uncategorized
      );

    }


    productList.innerHTML = sections;


    /* =================================
       BOTÃO VER TODOS
    ================================= */

    productList
      .querySelectorAll("[data-see-category]")
      .forEach(button => {

        button.addEventListener("click", function () {

          const categoryId = button.dataset.seeCategory;

          const categoryButton = Array.from(
            categoryList.querySelectorAll("[data-category]")
          ).find(item => {
            return item.dataset.category === categoryId;
          });

          if (categoryButton) {

            categoryButton.click();

            catalogSection.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });

          }

        });

      });


    /* =================================
       SETAS DE NAVEGAÇÃO
    ================================= */

    productList
      .querySelectorAll("[data-scroll-track]")
      .forEach(button => {

        button.addEventListener("click", function () {

          const track = document.getElementById(
            button.dataset.scrollTrack
          );

          if (!track) return;

          const direction =
            Number(button.dataset.scrollDirection) || 1;

          track.scrollBy({
            left: direction * Math.max(
              track.clientWidth * 0.8,
              240
            ),
            behavior: "smooth"
          });

        });

      });

  }


  /* =====================================
     ACTIVAR O NOVO SISTEMA
  ===================================== */

  renderProducts = renderCarouselProducts;

  searchInput.addEventListener(
    "input",
    renderCarouselProducts
  );

  renderCarouselProducts();

})();
