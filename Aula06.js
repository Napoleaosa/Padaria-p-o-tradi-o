document.addEventListener("DOMContentLoaded", () => {
    const tabelaCardapio = document.querySelector('table');
    const botoesComprar = document.querySelectorAll(".comprar");

    // --- Elementos do Carrinho ---
    const itensCarrinho = document.getElementById("itens-carrinho");
    const totalEl = document.getElementById("total");
    const limparBtn = document.getElementById("limparCarrinho");

    let produtoAtual = null;
    let precoAtual = 0;
    let totalGeral = 0;

    // Função para formatar o valor para Real Brasileiro
    const formatBRL = valor =>
        valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    // --- FUNÇÕES DE CÁLCULO E RENDERIZAÇÃO ---

    // Atualiza o total geral do carrinho
    const atualizarTotal = () => {
        totalEl.textContent = `Total: ${formatBRL(totalGeral)}`;
    };

    // Recalcula o totalGeral somando todos os subtotais na tabela
    const recalcularTotal = () => {
        totalGeral = 0;
        itensCarrinho.querySelectorAll('tr').forEach(tr => {
            // Pega o subtotal da 4ª célula (índice 3)
            // tr.cells[3] é o <td> que contém o Subtotal no carrinho.
            const subtotalTexto = tr.cells[3].textContent.replace('R$', '').replace('.', '').replace(',', '.').trim();
            const subtotal = parseFloat(subtotalTexto);
            if (!isNaN(subtotal)) {
                totalGeral += subtotal;
            }
        });
        atualizarTotal();
    };
// ... (Código JavaScript anterior)

    // --- CRIAÇÃO DO MENU DE COMPRA (Uma única instância) ---
    const linhaMenu = document.createElement("tr");
    linhaMenu.id = "linha-menu-compra";
    linhaMenu.style.display = 'none'; // Começa oculto
    
    // Usamos o colspan=7 para ocupar todas as colunas da tabela
    linhaMenu.innerHTML = `
        <td colspan="7">
            <div id="menu-compra-container">
                <div class="menu-conteudo-flex">
                    <span class="info-produto">
                        <strong>Produto:</strong> <span id="produto-nome"></span> | 
                        <strong>Preço:</strong> R$ <span id="produto-preco"></span>
                    </span>
                    
                    <label for="quantidade" style="margin-left: 15px;">Qtd:</label>
                    <input type="number" id="quantidade" min="1" value="1" style="width: 50px; margin-right: 10px;">
                    
                    <button id="adicionar-compra" class="btn-acao">✅ Adicionar</button>
                    <button id="cancelar-compra" class="btn-acao">❌ Fechar</button>
                </div>
            </div>
        </td>
    `;
    
    // ... (Resto do Código JavaScript)
    
    // Anexar elementos do menu para referência
    const produtoNomeEl = linhaMenu.querySelector("#produto-nome");
    const produtoPrecoEl = linhaMenu.querySelector("#produto-preco");
    const quantidadeEl = linhaMenu.querySelector("#quantidade");
    const adicionarBtn = linhaMenu.querySelector("#adicionar-compra");
    const cancelarBtn = linhaMenu.querySelector("#cancelar-compra");

    
    // --- EVENTOS DE INTERFACE ---

    // Abrir menu de quantidade ao clicar em 'Comprar'
    botoesComprar.forEach(botao => {
        botao.addEventListener("click", (event) => {
            // 1. Oculta o menu se já estiver visível
            linhaMenu.style.display = 'none';
            linhaMenu.remove(); // Remove de onde ele estava

            // 2. Define os dados do produto
            produtoAtual = botao.dataset.produto;
            precoAtual = parseFloat(botao.dataset.preco.replace(",", ".")); 

            // 3. Atualiza os textos do menu
            produtoNomeEl.textContent = produtoAtual;
            produtoPrecoEl.textContent = precoAtual.toFixed(2).replace(".", ",");
            quantidadeEl.value = 1;
            
            // 4. Insere o menu logo abaixo da linha do produto clicado
            const linhaProduto = event.target.closest("tr");
            linhaProduto.after(linhaMenu);
            linhaMenu.style.display = 'table-row'; // Exibe a linha do menu
        });
    });

    // Adicionar item ao carrinho
    adicionarBtn.addEventListener("click", () => {
        const quantidade = parseInt(quantidadeEl.value);
        if (isNaN(quantidade) || quantidade < 1) {
            alert("Informe uma quantidade válida (>=1)");
            return;
        }

        const subtotal = precoAtual * quantidade;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${produtoAtual}</td>
            <td>${formatBRL(precoAtual)}</td>
            <td>${quantidade}</td>
            <td>${formatBRL(subtotal)}</td>
            <td><button class="remover-item">Remover</button></td>
        `;

        // Evento para remover o item
        tr.querySelector(".remover-item").addEventListener("click", () => {
            tr.remove();
            recalcularTotal();
        });

        itensCarrinho.appendChild(tr);
        recalcularTotal();

        linhaMenu.style.display = 'none'; // Esconde o menu de quantidade
        linhaMenu.remove(); // Remove a linha do menu
    });

    // Cancelar/Fechar menu
    cancelarBtn.addEventListener("click", () => {
        linhaMenu.style.display = 'none';
        linhaMenu.remove(); // Remove a linha do menu
    });

    // Limpar carrinho
    limparBtn.addEventListener("click", () => {
        itensCarrinho.innerHTML = "";
        totalGeral = 0;
        atualizarTotal();
    });

    // Inicializa o total ao carregar
    atualizarTotal();
});


// ===============================
// 📲 ENVIO DO PEDIDO VIA WHATSAPP - BLOCO ROBUSTO
// Colar AO FINAL de Aula06.js (após atualizarTotal())
// ===============================

(() => {
  // Número destino: coloque DDI + DDD + número sem sinais (ex: 55 11 999999999)
  const numeroWhatsApp = "5511950491821"; // <- ALTERE AQUI

  // Pega referências já existentes no seu script
  const itensCarrinho = document.getElementById("itens-carrinho");
  const totalEl = document.getElementById("total");

  // Função utilitária: limpa "R$" e converte para número
  function parseCurrencyToFloat(text) {
    if (!text) return 0;
    // remove tudo que não número, vírgula ou ponto
    const cleaned = text.replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3})/g, "");
    // troca vírgula por ponto se necessário
    const normalized = cleaned.replace(",", ".");
    const v = parseFloat(normalized);
    return isNaN(v) ? 0 : v;
  }

  // Procura botão de enviar: primeiro por id, senão pelo texto do botão
  let btnEnviar = document.getElementById("btnEnviar");
  if (!btnEnviar) {
    // fallback: acha botão cujo texto contenha 'Enviar' (insensível)
    const possiveis = Array.from(document.querySelectorAll("button"));
    btnEnviar = possiveis.find(b => b.textContent && b.textContent.trim().toLowerCase().includes("enviar"));
  }

  if (!btnEnviar) {
    console.warn("Botão 'Enviar' não encontrado. Adicione id='btnEnviar' ao botão ou um botão com texto 'Enviar'.");
    return; // encerra, não vamos anexar listener sem botão
  }

  btnEnviar.addEventListener("click", (e) => {
    e.preventDefault?.();

    // valida carrinho
    if (!itensCarrinho) {
      alert("Erro: elemento do carrinho não encontrado (id='itens-carrinho').");
      return;
    }

    const linhas = Array.from(itensCarrinho.querySelectorAll("tr"));
    if (linhas.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }

    // monta mensagem
    let mensagem = "🍞 *Pedido - Padaria Pão & Tradição* 🥐\n\n";
    let somaLocal = 0;

    linhas.forEach((tr, idx) => {
      const tds = tr.querySelectorAll("td");
      // defensivo: espera pelo menos 4 cols: produto, preco, quantidade, subtotal
      const produto = (tds[0] && tds[0].textContent.trim()) || `Item ${idx+1}`;
      const precoTxt = (tds[1] && tds[1].textContent.trim()) || "";
      const quantidadeTxt = (tds[2] && tds[2].textContent.trim()) || "1";
      const subtotalTxt = (tds[3] && tds[3].textContent.trim()) || "";

      const precoNum = parseCurrencyToFloat(precoTxt);
      const qtNum = parseInt(quantidadeTxt) || 1;
      const subtotalNum = parseCurrencyToFloat(subtotalTxt) || (precoNum * qtNum);

      somaLocal += subtotalNum;

      // formata preço e subtotal para BRL simples (texto)
      const precoFmt = precoNum.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
      const subFmt = subtotalNum.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

      mensagem += `• ${produto} — ${qtNum} x ${precoFmt} → ${subFmt}\n`;
    });

    // tenta obter total a partir do elemento #total (se falhar, usa somaLocal)
    let totalTexto = "";
    if (totalEl && totalEl.textContent) {
      totalTexto = totalEl.textContent.replace(/Total:\s*/i, "").trim();
    }
    if (!totalTexto) {
      totalTexto = somaLocal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }

    mensagem += `\n💰 *Total:* ${totalTexto}\n\n`;
  

    // codifica e abre URL do WhatsApp (usa api.whatsapp.com para compatibilidade mobile/desktop)
    const msgCod = encodeURIComponent(mensagem);
    const url = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${msgCod}`;

    // Abre em nova aba/janela
    window.open(url, "_blank");

    // logs para debug
    console.log("WhatsApp URL gerada:", url);
    console.log("Mensagem enviada:", mensagem);
  });
})();
