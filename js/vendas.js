  document.getElementById('formVenda').onsubmit = function (e) {
                e.preventDefault();

                const novoCarro = {
                    nome: document.getElementById('v_nome').value,
                    ano: document.getElementById('v_ano').value,
                    categoria: document.getElementById('v_cat').value,
                    preco: document.getElementById('v_preco').value,
                    // Aqui garantimos que a informação do motor seja salva
                    motor: document.getElementById('v_motor').value,
                    imagem: document.getElementById('v_img').value,
                    logo: document.getElementById('v_logo').value,
                    video: document.getElementById('v_comercial').value
                };

                let inventario = JSON.parse(localStorage.getItem('royal_motors_novos')) || [];
                inventario.push(novoCarro);
                localStorage.setItem('royal_motors_novos', JSON.stringify(inventario));

                alert("Seu veículo foi enviado para a vitrine!");
                window.location.href = 'Royal Motors.html';
            };
            function renderizarMeusCarros() {
                const lista = document.getElementById('listaMeusCarros');
                if (!lista) return;

                const carros = JSON.parse(localStorage.getItem('royal_motors_novos')) || [];
                lista.innerHTML = '';

                if (carros.length === 0) {
                    lista.innerHTML = '<p style="font-size:12px; opacity:0.6">Nenhum carro anunciado.</p>';
                    return;
                }

                carros.forEach((carro, index) => {
                    const item = document.createElement('div');
                    item.className = 'meu-carro-item';

                    item.innerHTML = `
            <img src="${carro.imagem}">
            <div class="info">
                <strong>${carro.nome}</strong>
                <div class="acoes">
                    <button onclick="editarCarro(${index})">Editar</button>
                    <button class="danger" onclick="apagarCarro(${index})">Apagar</button>
                </div>
            </div>
        `;

                    lista.appendChild(item);
                });
            }

            window.onload = renderizarMeusCarros;
            function apagarCarro(index) {
                if (!confirm("Deseja apagar este anúncio?")) return;

                let carros = JSON.parse(localStorage.getItem('royal_motors_novos')) || [];
                carros.splice(index, 1);
                localStorage.setItem('royal_motors_novos', JSON.stringify(carros));

                renderizarMeusCarros();
            }
            function editarCarro(index) {
                localStorage.setItem('carro_editando', index);
                window.scrollTo({ top: 0, behavior: 'smooth' });

                const carros = JSON.parse(localStorage.getItem('royal_motors_novos'));
                const carro = carros[index];

                v_nome.value = carro.nome;
                v_ano.value = carro.ano;
                v_cat.value = carro.categoria;
                v_preco.value = carro.preco;
                v_motor.value = carro.motor;
                v_img.value = carro.imagem;
                v_logo.value = carro.logo;
                v_comercial.value = carro.video;
            }
