document.addEventListener("DOMContentLoaded", () => {
  /* === BOTÃO DA GALERIA === */
  const btnGaleria = document.getElementById("btn-galeria");
  const galeria = document.getElementById("imagens-galeria");

  if (btnGaleria && galeria) {
    galeria.style.display = "none";
    let visivel = false;

    btnGaleria.addEventListener("click", () => {
      visivel = !visivel;
      galeria.style.display = visivel ? "block" : "none";
      btnGaleria.textContent = visivel
        ? "Ocultar Galeria"
        : "Mostrar Galeria";
    });
  }

  /* === BOTÃO DE DICAS === */
  const btnDica = document.getElementById("btn-dica");
  const dicaTexto = document.getElementById("dica-texto");
  const listaDicas = document.querySelector("#dicas-cuidados ul");

  if (btnDica && dicaTexto && listaDicas) {
    // Pega todas as <li> dentro da lista
    const dicas = Array.from(listaDicas.querySelectorAll("li"));

    // Esconde a lista original
    listaDicas.style.display = "none";

    let indice = 0;

    btnDica.addEventListener("click", () => {
      dicaTexto.innerHTML = dicas[indice].innerHTML;
      indice = (indice + 1) % dicas.length; // vai para próxima dica em loop
    });
  }
});


document.addEventListener("DOMContentLoaded", () => {

  /* === BOTÃO DA GALERIA === */
  const btnGaleria = document.getElementById("btn-galeria");
  const galeria = document.getElementById("imagens-galeria");

  if (btnGaleria && galeria) {
    galeria.style.display = "none";
    let visivel = false;
    btnGaleria.addEventListener("click", () => {
      visivel = !visivel;
      galeria.style.display = visivel ? "block" : "none";
      btnGaleria.textContent = visivel ? "Ocultar Galeria" : "Mostrar Galeria";
    });
  }

  /* === BOTÃO DE DICAS === */
  const btnDica = document.getElementById("btn-dica");
  const dicaTexto = document.getElementById("dica-texto");
  const listaDicas = document.querySelector("#dicas-cuidados ul");

  if (btnDica && dicaTexto && listaDicas) {
    const dicas = Array.from(listaDicas.querySelectorAll("li"));
    listaDicas.style.display = "none";
    let indice = 0;
    btnDica.addEventListener("click", () => {
      dicaTexto.innerHTML = dicas[indice].innerHTML;
      indice = (indice + 1) % dicas.length;
    });
  }

  /* === CONVERSOR DE COMIDAS === */
  const btnConverter = document.getElementById("btn-converter");
  const inputXicaras = document.getElementById("xicaras");
  const resultado = document.getElementById("resultado-conversao");

  if (btnConverter && inputXicaras && resultado) {
    btnConverter.addEventListener("click", () => {
      // pega o valor digitado
      const valor = parseFloat(inputXicaras.value.replace(",", "."));
      
      if (isNaN(valor)) {
        resultado.textContent = "Por favor, digite um número válido.";
        return;
      }

      // proporção: 100 unidades = 1 xícara
      const xicaras = valor / 100;

      // exibe resultado com até 2 casas decimais
      resultado.textContent = `${valor} unidades equivalem a ${xicaras.toFixed(2)} xícara(s)`;
    });
  }

});