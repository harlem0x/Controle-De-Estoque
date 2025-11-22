/* --- FUNÇÃO PRINCIPAL: ADICIONAR PRODUTO --- */
function adicionarProduto() {
    // 1. Pegar valores dos campos
    let nome = document.getElementById("produto").value;
    let qtd = document.getElementById("quantidade").value;
    let preco = document.getElementById("preco").value;

    // 2. Validação
    if (nome === "" || qtd === "" || preco === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // 3. Criar a linha na tabela
    let tabela = document.getElementById("tabelaEstoque").getElementsByTagName('tbody')[0];
    let novaLinha = tabela.insertRow();

    let celulaNome = novaLinha.insertCell(0);
    let celulaQtd = novaLinha.insertCell(1);
    let celulaPreco = novaLinha.insertCell(2);
    let celulaAcao = novaLinha.insertCell(3);

    // 4. Preencher dados
    celulaNome.innerHTML = nome;
    celulaQtd.innerHTML = qtd;
    // O toFixed(2) garante que fica sempre com 2 casas decimais (ex: 10.00)
    celulaPreco.innerHTML = `R$ ${parseFloat(preco).toFixed(2)}`;

    // 5. Botões de Ação (Com ícones e cores diferentes)
    celulaAcao.innerHTML = `
        <button class="btn btn-warning btn-sm me-2" onclick="editarProduto(this)">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="removerProduto(this)">🗑️</button>
    `;

    // 6. Finalização
    limparCampos();
    atualizarTotal(); // Importante: Recalcula o dinheiro total sempre que adicionas
}

/* --- FUNÇÃO REMOVER --- */
function removerProduto(botao) {
    if (confirm("Tem certeza que deseja excluir?")) {
        let linha = botao.parentNode.parentNode;
        linha.remove();
        atualizarTotal(); // Recalcula o total ao remover
    }
}

/* --- FUNÇÃO EDITAR --- */
function editarProduto(botao) {
    let linha = botao.parentNode.parentNode;
    
    // Pega os dados da tabela
    let nome = linha.cells[0].innerHTML;
    let qtd = linha.cells[1].innerHTML;
    let preco = linha.cells[2].innerHTML.split(' ')[1]; // Remove o R$ para pegar só o número

    // Devolve para o formulário
    document.getElementById("produto").value = nome;
    document.getElementById("quantidade").value = qtd;
    document.getElementById("preco").value = preco;

    // Remove a linha antiga
    linha.remove();
    atualizarTotal(); // Atualiza o total momentaneamente
    document.getElementById("produto").focus();
}

/* --- FUNÇÃO LIMPAR CAMPOS --- */
function limparCampos() {
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("produto").focus();
}

/* --- FUNÇÃO GERAR PDF --- */
function gerarPDF() {
    window.print();
}

/* --- FUNÇÃO CALCULAR TOTAL (MATEMÁTICA) --- */
function atualizarTotal() {
    let tabela = document.getElementById("tabelaEstoque").getElementsByTagName('tbody')[0];
    let linhas = tabela.rows;
    let totalGeral = 0;

    // Passa por cada linha da tabela somando (Preço x Quantidade)
    for (let i = 0; i < linhas.length; i++) {
        let qtd = parseInt(linhas[i].cells[1].innerHTML);
        let precoTexto = linhas[i].cells[2].innerHTML;
        // O split serve para ignorar o símbolo "R$" e pegar só o valor numérico
        let preco = parseFloat(precoTexto.split(' ')[1]); 
        
        totalGeral += (qtd * preco);
    }

    // Mostra o resultado na tela
    document.getElementById("valorTotal").innerHTML = `R$ ${totalGeral.toFixed(2)}`;
}