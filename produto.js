/* Página do produto: cores em círculo, vídeo, fotos e perguntas. Carregar depois de script.js */
(function () {
  const CORES = { preto:"#111", branco:"#fff", azul:"#1463e0", "azul escuro":"#0b2a6f", vermelho:"#d62828",
    verde:"#1f8a4c", amarelo:"#f5c400", laranja:"#f07800", rosa:"#ec5f99", roxo:"#7b3fb5",
    castanho:"#7a4a27", marrom:"#7a4a27", bege:"#d9c2a0", cinza:"#8a8a8a", cinzento:"#8a8a8a",
    dourado:"#c9a227", prateado:"#bfc3c8" };

  const base = renderProductDetail;
  renderProductDetail = function (product) {
    base(product);

    document.querySelectorAll("#detailColors .option-chip").forEach(chip => {
      const nome = chip.dataset.value;
      const cor = CORES[nome.trim().toLowerCase()];
      if (!cor) return; // cor desconhecida fica como botão de texto
      chip.classList.add("swatch");
      chip.style.setProperty("--cor", cor);
      chip.setAttribute("aria-label", nome);
      chip.title = nome;
    });

    document.querySelector("#detailSizes .option-title")?.firstChild
      .replaceWith(product.category === "calcados" ? "Número:" : "Tamanho:");

    document.getElementById("produtoExtra")?.remove();
    const box = document.createElement("div");
    box.id = "produtoExtra";

    if (product.video) {
      box.innerHTML += `<h3>Veja em vídeo</h3>
        <video controls playsinline preload="metadata" src="${escapeHTML(product.video)}#t=0.1"></video>`;
    }
    box.innerHTML += (product.images || []).slice(1).map(src =>
      `<img src="${escapeHTML(src)}" alt="${escapeHTML(product.name)}" loading="lazy">`).join("");
    box.innerHTML += `<h3>Perguntas frequentes</h3>
      <details><summary>Como pago?</summary><p>Só paga na entrega, quando receber o produto.</p></details>
      <details><summary>Como faço o pedido?</summary><p>Preencha o formulário e envie a mensagem pelo WhatsApp.</p></details>
      <details><summary>Onde entregam?</summary><p>Entrega grátis em Maputo e Matola.</p></details>`;

    document.getElementById("relatedSection").before(box);
  };
})();
