document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.form-feedback');

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio padrão

    // 1️⃣ Coleta dos dados
    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value.trim();
    const observacoes = document.getElementById('observacoes').value.trim();

    // Pega o valor da estrela selecionada
    let avaliacao = '';
    const estrelas = document.getElementsByName('estrela');
    for (const estrela of estrelas) {
      if (estrela.checked) {
        avaliacao = estrela.value;
        break;
      }
    }

    // 2️⃣ Monta a mensagem
    const mensagem = `*Novo Feedback - Padaria Pão & Tradição*%0A
 *Nome:* ${nome}%0A
 *Idade:* ${idade}%0A
 *Avaliação:* ${avaliacao} estrelas%0A
 *Observações:* ${observacoes}`;

    // 3️⃣ Número do WhatsApp — substitua pelo SEU
    const numero = '5511950491821'; // Exemplo: 55 + DDD + número

    // 4️⃣ Abre o WhatsApp com a mensagem
    const link = `https://wa.me/${numero}?text=${mensagem}`;
    window.open(link, '_blank');
  });
});
