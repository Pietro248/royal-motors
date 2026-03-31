let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
let container = document.getElementById('carrinho');
let totalEl = document.getElementById('total');

function renderCarrinho() {
    container.innerHTML = "";
    let total = 0;

    if (carrinho.length === 0) {
        container.innerHTML = "<p>Carrinho vazio</p>";
        totalEl.innerHTML = "";
        return;
    }

    carrinho.forEach((item, index) => {
        let div = document.createElement('div');
        div.className = 'item';

        div.innerHTML = `
            <img src="${item.imagem}">
            <div style="flex:1">
                <strong>${item.nome}</strong><br>
                R$ ${item.preco.toLocaleString('pt-BR')}
            </div>
            <button class="btn-remover" onclick="removerItem(${index})">
                Remover
            </button>
        `;

        container.appendChild(div);
        total += item.preco;
    });

    totalEl.innerHTML = "Total: R$ " + total.toLocaleString('pt-BR');
}

function removerItem(index) {
    carrinho.splice(index, 1);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    renderCarrinho();
}
function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        mostrarToast("O carrinho está vazio ⚠️");
        return;
    }

    mostrarToast("Compra finalizada com sucesso ✔️");

    carrinho = [];
    localStorage.removeItem("carrinho");

    setTimeout(() => {
        renderCarrinho();
    }, 500);
}

renderCarrinho();

