// form_cont.js
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.formulario-contato');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // impede o envio normal

    // 🔹 Coleta dos campos (conforme o HTML)
    const nome = form.querySelector('[name="nome"]')?.value.trim() || 'Não informado';
    const email = form.querySelector('[name="email"]')?.value.trim() || 'Não informado';
    const telefone = form.querySelector('[name="telefone"]')?.value.trim() || 'Não informado';
    const assunto = form.querySelector('[name="assunto"]')?.value.trim() || 'Não informado';
    const mensagemUsuario = form.querySelector('[name="mensagem"]')?.value.trim() || 'Nenhuma mensagem informada';

    // 🔹 Monta o texto da mensagem formatado para WhatsApp
    const mensagemTexto =
`*Nova mensagem de contato - Padaria Bons Sonhos*%0A%0A
*Nome:* ${nome}%0A
*E-mail:* ${email}%0A
*Telefone:* ${telefone}%0A
*Assunto:* ${assunto}%0A
*Mensagem:* ${mensagemUsuario}`;

    // 🔹 Número do WhatsApp (substitua pelo seu)
    const numeroDestino = '5511950491821'; // formato: 55 + DDD + número

    // 🔹 Codifica a mensagem corretamente (acentos, espaços etc.)
    const textoCodificado = encodeURIComponent(mensagemTexto);

    // 🔹 Monta o link para WhatsApp
    const link = `https://wa.me/${numeroDestino}?text=${textoCodificado}`;

    // 🔹 Abre em nova aba
    window.open(link, '_blank');
  });
});
