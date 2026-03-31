
            function toggleSpecs(btn) {
                const specsDiv = btn.parentElement.nextElementSibling;
                const isVisible = specsDiv.style.display === "block";

                // Fecha todas as outras antes de abrir
                document.querySelectorAll('.specs').forEach(s => s.style.display = 'none');

                specsDiv.style.display = isVisible ? "none" : "block";
            }

            /* MOSTRAR TOAST */
            function mostrarToast(mensagem) {
                const toast = document.getElementById("toast");
                toast.textContent = mensagem;
                toast.classList.add("show");

                setTimeout(() => {
                    toast.classList.remove("show");
                }, 2000);
            }

            /* ADICIONAR AO CARRINHO */
            function adicionarCarrinho(nome, preco, imagem) {
                let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

                carrinho.push({
                    nome: nome,
                    preco: preco,
                    imagem: imagem
                });

                localStorage.setItem("carrinho", JSON.stringify(carrinho));

                mostrarToast(nome + " adicionado ao carrinho ✔");
            }
            // Detecta cliques em qualquer lugar da página
            window.onclick = function (event) {
                // Se o usuário clicar fora do card do carro
                if (!event.target.closest('.car-card')) {
                    // Seleciona todas as divs de especificações e as esconde
                    const todasAsSpecs = document.querySelectorAll('.specs');
                    todasAsSpecs.forEach(spec => {
                        spec.style.display = "none";
                    });
                }
            };
            function toggleSpecs(btn) {
                // Impede que o clique no botão ative o "fechar ao clicar fora" no mesmo instante
                event.stopPropagation();

                const specsDiv = btn.parentElement.nextElementSibling;
                const isVisible = specsDiv.style.display === "block";

                // Fecha todas as outras antes de abrir a atual
                document.querySelectorAll('.specs').forEach(s => s.style.display = 'none');

                specsDiv.style.display = isVisible ? "none" : "block";

            }

            const topVendas = [
                {
                    rank: "🥇 Top 1 em Vendas",
                    vendas: "586 unidades",
                    nome: "McLaren Senna",
                    preco: "R$ 7.500.000",
                    imagem: "https://i.pinimg.com/736x/b8/04/1e/b8041eae9e9b815b9f7635593dadc48b.jpg",

                },
                {
                    rank: "🥈 Top 2 em Vendas",
                    vendas: "348 unidades",
                    nome: "Dodge Challenger",
                    preco: "R$ 1.000.000",
                    imagem: "https://i.pinimg.com/1200x/6a/9f/d5/6a9fd576d878b575fd8ab927a1b1b899.jpg",

                },
                {
                    rank: "🥉 Top 3 em Vendas",
                    vendas: "Vendas: 186 unidades",
                    nome: "BMW M4",
                    preco: "R$ 650.000",
                    imagem: "https://i.pinimg.com/736x/e6/d2/99/e6d299f1e2662c1355619cfeef1892e6.jpg",
                    vendas: "186 unidades"
                }
            ];

            let index = 0;

            function atualizarSlider() {
                const item = topVendas[index];
                document.getElementById("slider-img").src = item.imagem;
                document.getElementById("rank").textContent = item.rank;
                document.getElementById("vendas").textContent = item.vendas;
                document.getElementById("nome").textContent = item.nome;
                document.getElementById("preco").textContent = item.preco;
                index = (index + 1) % topVendas.length;
            }

            atualizarSlider();
            setInterval(atualizarSlider, 5000);

            function renderizarCarrosNovos() {
                const novos = JSON.parse(localStorage.getItem('royal_motors_novos')) || [];

                novos.forEach((carro, index) => {
                    const container = document.querySelector(
                        `.grid-carros[data-categoria="${carro.categoria}"]`
                    );

                    if (!container) return;

                    const card = document.createElement('div');
                    card.className = 'car-card';

                    card.innerHTML = `
            <div class="img-container" onclick="window.open('${carro.video}')">
                <img src="${carro.imagem}" class="img-carro">
            </div>

            <img src="${carro.logo}" class="logo-montadora">

            <button class="btn-comprar" onclick="adicionarCarrinho(
                '${carro.nome}',
                ${carro.preco},
                '${carro.imagem}'
            )">
                Guardar
            </button>

            <div class="car-info">
                <h4>${carro.nome} (${carro.ano})</h4>
                <button class="btn-specs" onclick="toggleSpecs(this)">
                    Especificações
                </button>
            </div>

            <div class="specs">
                <p><strong>Motor:</strong> ${carro.motor}</p>
                <p><strong>Preço:</strong> R$ ${carro.preco}</p>
            </div>
        `;

                    container.appendChild(card);
                });
            }
            window.addEventListener('load', () => {
                atualizarSlider();
                renderizarCarrosNovos();
            });
            const user = JSON.parse(localStorage.getItem('royal_user'));
            const btn = document.getElementById('btnLoginTopo');
            const dropdown = document.getElementById('dropdownUser');

            if (user) {
                btn.textContent = user.nome;
                btn.onclick = () => {
                    dropdown.style.display =
                        dropdown.style.display === 'flex' ? 'none' : 'flex';
                };
            } else {
                btn.textContent = 'Login';
                btn.onclick = () => {
                    window.location.href = 'login.html';
                };
            }

            function logout() {
                localStorage.removeItem('royal_user');
                location.reload();
            }

            // fecha ao clicar fora
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.user-menu')) {
                    dropdown.style.display = 'none';
                }
            });