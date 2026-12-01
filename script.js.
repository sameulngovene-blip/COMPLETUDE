
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const color = document.getElementById("color").value;
  const size = document.getElementById("size").value;
  const quantity = Number(document.getElementById("quantity").value);
  const location = document.getElementById("location").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const price = 2499;
  const total = price * quantity;

  if (!name || !phone || !color || !size || !location || quantity < 1) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  const message = `
Olá, COMPLETUDE.! Gostaria de fazer uma encomenda.

*PRODUTO:* Mocassim masculino
*Preço unitário:* ${price.toLocaleString("pt-PT")} MT
*Cor:* ${color}
*Tamanho:* ${size}
*Quantidade:* ${quantity}
*Total:* ${total.toLocaleString("pt-PT")} MT

*DADOS DO CLIENTE*
*Nome:* ${name}
*Telefone:* ${phone}
*Local de entrega:* ${location}

*Observações:* ${notes || "Nenhuma"}

*Entrega grátis em Maputo e Matola.*
*Pagamento na entrega.*

Aguardo a confirmação. Obrigado!
  `;

  const whatsappNumber = "258879895077";
  const whatsappURL =
    "https://wa.me/" + whatsappNumber + "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});
