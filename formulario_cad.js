document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.formulario-cadastro');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Impede o envio padrão

    // 🔹 1. Coleta dos campos
    const nome = document.getElementById('nome')?.value.trim() || 'Não informado';
    const idade = document.getElementById('idade')?.value.trim() || 'Não informado';
    const email = document.getElementById('email')?.value.trim() || 'Não informado';
    const cidade = document.getElementById('cidade')?.value.trim() || 'Não informado';
    const observacoes = document.getElementById('observacoes')?.value.trim() || 'Nenhuma';

    // Se tiver campos de seleção ou estrelas
    let avaliacao = '';
    const estrelas = document.getElementsByName('estrela');
    for (const estrela of estrelas) {
      if (estrela.checked) {
        avaliacao = estrela.value;
        break;
      }
    }

    // 🔹 2. Monta a mensagem formatada para WhatsApp
    const mensagem = 
      `*Novo formulário recebido 🍞🥐*%0A%0A` +
      `*Nome:* ${nome}%0A` +
      `*Idade:* ${idade}%0A` +
      `*E-mail:* ${email}%0A` +
      `*Cidade:* ${cidade}%0A` +
      `*Avaliação:* ${avaliacao ? avaliacao + ' estrelas' : 'Não informado'}%0A` +
      `*Observações:* ${observacoes}`;

    // 🔹 3. Número de destino (adicione o seu)
    const numero = '5511950491821'; // Formato: 55 + DDD + número

    // 🔹 4. Cria o link e abre o WhatsApp
    const link = `https://wa.me/${numero}?text=${mensagem}`;
    window.open(link, '_blank');
  });
});
