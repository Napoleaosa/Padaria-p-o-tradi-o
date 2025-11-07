// === FORMULÁRIO WHATSAPP ===
document.getElementById("pedidos").addEventListener("submit", function (event) {
  event.preventDefault(); // impede envio padrão do formulário

  // === Coleta os dados ===
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const endereco = document.getElementById("endereco").value.trim();
  const quantidade = document.getElementById("quantidade").value.trim();
  const dataEntrega = document.querySelector('input[name="data_entrega"]').value;
  const observacoes = document.querySelector('textarea[name="observacoes"]').value.trim();

  // verifica qual produto foi selecionado
  const tipo = document.querySelector('input[name="tipo"]:checked');
  const produto = tipo ? tipo.value : "Não selecionado";

  // === Verifica se nome e tipo foram preenchidos ===
  if (!nome || !produto) {
    alert("Por favor, preencha seu nome e escolha um item do pedido.");
    return;
  }

  // === MONTA A MENSAGEM ===
  const mensagem = `*Novo Pedido - Balcão Digital* 🥐
  
👤 *Nome:* ${nome}
📧 *Email:* ${email || "Não informado"}
📞 *Telefone:* ${telefone || "Não informado"}
🏠 *Endereço:* ${endereco || "Não informado"}

📦 *Produto:* ${produto}
🔢 *Quantidade:* ${quantidade || "1"}
📅 *Data de Entrega:* ${dataEntrega || "Não informada"}

📝 *Observações:*
${observacoes || "Nenhuma"}

`;

  // === SEU NÚMERO WHATSAPP (só números, com DDI e DDD) ===
  const numero = "5521999999999"; // ← Substitua pelo SEU número

  // === Cria o link de envio ===
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  // === Abre o WhatsApp ===
  window.open(url, "_blank");
});
