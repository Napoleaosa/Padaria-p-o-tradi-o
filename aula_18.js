// Exercício 1 – Alterar texto com clique
const botao1 = document.getElementById("botao1");
const texto1 = document.getElementById("texto1");

botao1.addEventListener("click", () => {
  texto1.textContent = "Texto alterado com JS";
});

// Exercício 2 – Mudar cor ao passar o mouse
const quadrado = document.getElementById("quadrado");

quadrado.addEventListener("mouseover", () => {
  quadrado.style.backgroundColor = "red";
});

quadrado.addEventListener("mouseout", () => {
  quadrado.style.backgroundColor = "black";
});

// Exercício 3 – Mostrar o que está digitando
const campoTexto = document.getElementById("campoTexto");
const saidaTexto = document.getElementById("saidaTexto");

campoTexto.addEventListener("input", () => {
  saidaTexto.textContent = campoTexto.value;
});

// Exercício 4 – Formulário com preventDefault
const formulario = document.getElementById("meuFormulario");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", (event) => {
  event.preventDefault(); // impede o recarregamento da página
  mensagem.textContent = "Formulário enviado com sucesso!";
});
