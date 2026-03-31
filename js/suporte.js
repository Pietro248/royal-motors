 const bancoLocalAurora = {
            "geral": {
                boasVindas: "Na Royal Motors, temos desde Muscle Cars até Fórmula 1. O que você procura?",
                contato: "Você pode nos contatar pelo WhatsApp no menu lateral da página principal!"
            },

            // ================= Musclecras=================
            "mustang": {
                nome: "Ford Mustang GT",
                detalhes: "Um dos muscle cars mais icônicos da história, o Mustang GT representa liberdade, potência e o espírito americano desde os anos 60.",
                motor: "V8 5.0 Coyote aspirado com cerca de 466 cavalos de potência.",
                preco: "A partir de R$ 890.000",
                curiosidade: "O nome Mustang foi inspirado no avião de guerra P-51 Mustang da Segunda Guerra Mundial.",
                categoria: "MuscleCar"
            },

            "challenger": {
                nome: "Dodge Challenger SRT Demon",
                detalhes: "Criado para dominar arrancadas, o Demon é um dos carros de produção mais brutais já feitos pela Dodge.",
                motor: "V8 6.2 Supercharged HEMI com até 717 cv em configuração de rua.",
                preco: "A partir de R$ 1.000.000",
                curiosidade: "Ele foi o primeiro carro de produção a empinar a frente oficialmente em testes de fábrica.",
                categoria: "MuscleCar"
            },

            "camaro": {
                nome: "Chevrolet Camaro Zl1 Exorcist",
                detalhes: "A versão mais agressiva do Camaro, focada em desempenho extremo sem perder o visual clássico.",
                motor: "V8 6.2 litros com cerca de 455 cv.",
                preco: "A partir de R$ 1.100.000",
                curiosidade: "O Camaro foi criado para competir diretamente com o Ford Mustang.",
                categoria: "MuscleCar"
            },
            // ================= Supercars =================
            "senna": {
                nome: "McLaren Senna",
                detalhes: "Desenvolvido para pista, o Senna é uma homenagem direta ao lendário piloto Ayrton Senna.",
                motor: "V8 4.0 biturbo com aproximadamente 800 cv.",
                preco: "A partir de R$ 7.500.000",
                curiosidade: "Ele não possui porta-luvas nem isolamento acústico para reduzir peso.",
                categoria: "SuperCar"
            },

            "aventador ": {
                nome: "Lamborghini Aventador SVJ",
                detalhes: "Um superesportivo extremo que combina design agressivo com engenharia de ponta.",
                motor: "V12 6.5 aspirado com 770 cv.",
                preco: "A partir de R$ 7.200.000",
                curiosidade: "O SVJ já foi o carro de produção mais rápido do circuito de Nürburgring.",
                categoria: "SuperCar"
            },
            "sf90 ": {
                nome: "Ferrari SF90 Stradale",
                detalhes: "O primeiro superesportivo híbrido plug-in de produção em série da Ferrari, marcando uma nova era de performance e tecnologia da marca.",
                motor: "V8 4.0 biturbo combinado com três motores elétricos, entregando cerca de 1.000 cv.",
                preco: "A partir de R$ 7.300.000",
                curiosidade: "É a Ferrari de rua mais potente já produzida até hoje.",
                categoria: "SuperCar"
            },
            // ================= HperCars =================
            "chiron": {
                nome: "Bugatti Chiron Super Sport 300+",
                detalhes: "Um hypercar criado para quebrar limites e redefinir o conceito de velocidade máxima.",
                motor: "W16 8.0 quadriturbo com 1.600 cv.",
                preco: "A partir de R$ 17.500.000",
                curiosidade: "Foi o primeiro carro a ultrapassar oficialmente os 490 km/h.",
                categoria: "HyperCar"
            },

            "jesko": {
                nome: "Koenigsegg Jesko Absolut",
                detalhes: "Projetado exclusivamente para velocidade máxima, o Jesko Absolut é uma obra-prima da engenharia sueca.",
                motor: "V8 5.0 biturbo com até 1.600 cv usando combustível E85.",
                preco: "A partir de R$ 18.500.000",
                curiosidade: "Teoricamente, ele pode ultrapassar 530 km/h segundo a Koenigsegg.",
                categoria: "HyperCar"
            },
            "valkyrie": {
                nome: "Aston Martin Valkyrie",
                detalhes: "Desenvolvido em parceria com a Red Bull Racing, o Valkyrie é praticamente um carro de Fórmula 1 adaptado para as ruas.",
                motor: "V12 6.5 litros aspirado desenvolvido pela Cosworth, com sistema híbrido e mais de 1.160 cv combinados.",
                preco: "A partir de R$ 50.000.000",
                curiosidade: "Seu design gera tanta pressão aerodinâmica que teoricamente poderia andar de cabeça para baixo.",
                categoria: "HyperCar"
            },
            // ================= CONVERSÍVEIS =================

            "maserati": {
                nome: "Maserati GranCabrio",
                detalhes: "Um conversível de luxo italiano que combina elegância, conforto e esportividade.",
                motor: "V8 aspirado com cerca de 460 cv, dependendo da versão.",
                preco: "A partir de R$ 1.200.000",
                curiosidade: "É um dos poucos conversíveis de luxo com quatro lugares reais.",
                categoria: "Conversivel"
            },

            "porsche 911": {
                nome: "Porsche 911 Cabriolet",
                detalhes: "A versão conversível do lendário 911, mantendo desempenho esportivo com prazer ao dirigir a céu aberto.",
                motor: "Motor boxer turbo com potência que varia conforme a versão.",
                preco: "A partir de R$ 1.249.000",
                curiosidade: "A capota abre ou fecha em cerca de 12 segundos.",
                categoria: "Conversivel"
            },

            "audi r8": {
                nome: "Audi R8 Spyder",
                detalhes: "Um superesportivo conversível que entrega performance extrema com visual agressivo.",
                motor: "V10 5.2 aspirado com até 620 cv.",
                preco: "A partir de R$ 1.459.000",
                curiosidade: "É um dos últimos supercarros aspirados da Audi.",
                categoria: "Conversivel"
            },

            // ================= PICK-UPS =================

            "ran 1500": {
                nome: "Ram 1500 SRT TRX",
                detalhes: "Uma picape criada para alto desempenho off-road, com potência absurda e presença imponente.",
                motor: "V8 6.2 Supercharged com cerca de 702 cv.",
                preco: "A partir de R$ 900.000",
                curiosidade: "É uma das picapes mais rápidas e potentes do mundo.",
                categoria: "PickUp"
            },

            "ford raptor": {
                nome: "Ford F-150 Raptor R",
                detalhes: "A versão mais extrema da F-150, focada em trilhas pesadas e desempenho bruto.",
                motor: "V8 5.2 Supercharged com aproximadamente 700 cv.",
                preco: "A Partir de R$ 857.000",
                curiosidade: "Foi criada para competir diretamente com a RAM TRX.",
                categoria: "PickUp"
            },

            "s10 ": {
                nome: "S10 z71",
                detalhes: "Uma picape média com visual aventureiro e foco no uso urbano e off-road leve.",
                motor: "Motor 2.8 Turbo Diesel de 200 cv.",
                preco: "A partir de R$ 300.000",
                curiosidade: "A versão Z71 destaca o apelo visual off-road sem perder conforto.",
                categoria: "PickUp"
            },

            // ================= PREMIUM =================

            "bmw m4": {
                nome: "BMW M4 G82",
                detalhes: "Um esportivo premium que une luxo, agressividade e desempenho de pista.",
                motor: "Seis cilindros em linha biturbo com até 510 cv.",
                preco: "A partir de R$ 650.000",
                curiosidade: "Sua tração pode ser alternada entre AWD e RWD.",
                categoria: "Premium"
            },

            "amg": {
                nome: "Mercedes-AMG GT 63",
                detalhes: "Um cupê de quatro portas que entrega luxo extremo com desempenho de superesportivo.",
                motor: "V8 4.0 biturbo com até 639 cv.",
                preco: "A partir de R$ 1.737.900",
                curiosidade: "Apesar do tamanho, acelera de 0 a 100 km/h em pouco mais de 3 segundos.",
                categoria: "Premium"
            },

            "rs7": {
                nome: "Audi RS7",
                detalhes: "Um sedã esportivo que mistura elegância executiva com brutalidade mecânica.",
                motor: "V8 4.0 biturbo com cerca de 600 cv.",
                preco: "A partir de R$ 624.000",
                curiosidade: "É um dos sedãs mais rápidos da Audi.",
                categoria: "Premium"
            },

            // ================= LUXURY =================

            "one-77": {
                nome: "Aston Martin One-77",
                detalhes: "Um dos carros mais exclusivos já produzidos pela Aston Martin, focado em luxo e raridade.",
                motor: "V12 7.3 aspirado com aproximadamente 750 cv.",
                preco: "A partir de R$ 27.500.000",
                curiosidade: "Apenas 77 unidades foram fabricadas.",
                categoria: "Luxury"
            },

            "imola": {
                nome: "Pagani Imola",
                detalhes: "Um hypercar extremamente raro, focado em pista e engenharia artesanal.",
                motor: "V12 6.0 biturbo AMG com cerca de 838 cv.",
                preco: "A partir de R$ 27.535.140",
                curiosidade: "Existem apenas 5 unidades no mundo.",
                categoria: "Luxurys"
            },

            "boat tail": {
                nome: "Rolls Royce Boat Tail",
                detalhes: "Um dos carros mais luxuosos e caros já feitos, criado sob medida para clientes exclusivos.",
                motor: "V12 biturbo com foco total em conforto.",
                preco: "A partir de R$ 142.000.000",
                curiosidade: "Considerado um dos carros mais caros da história.",
                categoria: "Luxury"
            },

            // ================= FÓRMULA 1 =================

            "rb21": {
                nome: "Red Bull RB21",
                detalhes: "Carro da equipe Red Bull Racing para a temporada atual da Fórmula 1.",
                motor: "Power Unit híbrida V6 turbo.",
                preco: "A partir de R$ 120.000.000",
                curiosidade: "Projetado para máxima eficiência aerodinâmica.",
                categoria: "Formula1"
            },

            "amg f1": {
                nome: "Mercedes AMG F1 W16 E Performance",
                detalhes: "O carro da Mercedes para a temporada de Fórmula 1, focado em recuperação de domínio.",
                motor: "V6 turbo híbrido de altíssima eficiência.",
                preco: "A partir de R$ 120.000.000",
                curiosidade: "Utiliza tecnologia diretamente derivada da Fórmula 1.",
                categoria: "Formula1"
            },

            "sf25": {
                nome: "Ferrari SF-25",
                detalhes: "O monoposto da Ferrari para a temporada atual, mantendo a tradição e inovação da equipe.",
                motor: "V6 turbo híbrido Ferrari.",
                preco: "A partir de R$ 120.000.000",
                curiosidade: "Representa a busca da Ferrari por novos títulos mundiais.",
                categoria: "Formula1"
            },

            // ================= JDM =================

            "skyline": {
                nome: "Nissan Skyline GT-R R34",
                detalhes: "Um dos JDMs mais lendários da história, conhecido por desempenho e cultura automotiva.",
                motor: "RB26DETT 2.6 biturbo com cerca de 280 cv originais.",
                preco: "A partir de R$ 350.000",
                curiosidade: "Ficou mundialmente famoso por filmes e jogos.",
                categoria: "JDMs"
            },

            "supra": {
                nome: "Toyota Supra MK4",
                detalhes: "Ícone japonês dos anos 90, extremamente respeitado pelo potencial de preparação.",
                motor: "2JZ-GTE 3.0 biturbo com cerca de 320 cv.",
                preco: "A partir de  R$ 500.000",
                curiosidade: "O motor 2JZ é famoso por suportar potências absurdas.",
                categoria: "JDMs"
            },

            "rx7": {
                nome: "Ducati Panigale",
                detalhes: "Um esportivo leve e equilibrado, conhecido pelo motor rotativo.",
                motor: "Motor rotativo 13B biturbo.",
                preco: "A partir de R$ 400.000",
                curiosidade: "Seu motor Wankel é único no mundo automotivo.",
                categoria: "JDMs"
            },

            // ================= MOTOS =================

            "ninja": {
                nome: "Kawasaki Ninja H2R",
                detalhes: "Uma moto de pista extrema, criada sem limites de regulamentação.",
                motor: "4 cilindros 998 cc supercharged com cerca de 310 cv.",
                preco: "A partir de R$ 300.000",
                curiosidade: "Não é homologada para uso em vias públicas.",
                categoria: "Motos"
            },

            "s1000": {
                nome: "BMW S1000 RR",
                detalhes: "Uma superbike alemã focada em tecnologia e desempenho de pista.",
                motor: "4 cilindros 999 cc com cerca de 210 cv.",
                preco: "A partir de R$ 120.000",
                curiosidade: "Possui diversos modos eletrônicos de pilotagem.",
                categoria: "Motos"
            },

            "ducati": {
                nome: "Ducati Panigale",
                detalhes: "A superbike mais extrema da Ducati, derivada diretamente da MotoGP.",
                motor: "V4 998 cc com cerca de 218 cv.",
                preco: "A partir de R$ 180.000",
                curiosidade: "Utiliza componentes em fibra de carbono e titânio.",
                categoria: "Motos"
            },
            // Adicionei chaves específicas para essas funções
            "ajuda": {
                ajuda: "Olá! Eu sou a Aurora. Em que posso te ajudar hoje? Gostaria de saber detalhes sobre nossos carros, motos ou como efetuar um pagamento? "
            },
            "": {
                compra: "Ficaria feliz em ajudar a efetuar seu pagamento! Para isso, você terá que ir na página inicial e clicar no botão 'Guardar' do veículo desejado e depois ir em 'Comprar'."
            }
        };
        function askAI() {
            const input = document.getElementById("aiQuery");
            const container = document.getElementById("chatContainer");
            const query = input.value.toLowerCase().trim();

            if (query === "") return;

            // 1. Sua mensagem na direita
            container.innerHTML += `<div class="message user-msg">${input.value}</div>`;
            input.value = "";

            let resposta = "Ainda não tenho essa informação específica, Tente perguntar sobre o 'motor' ou o 'preço' de modelos como Mustang ou Skyline!";

            // 2. Lógica Inteligente de Filtro
            for (let chave in bancoLocalAurora) {
                if (query.includes(chave)) {
                    const carro = bancoLocalAurora[chave];

                    if (query.includes("motor") || query.includes("potencia") || query.includes("cavalos")) {
                        resposta = `O motor do ${carro.nome} é uma obra-prima: ${carro.motor}`;
                    }
                    else if (query.includes("preço") || query.includes("valor") || query.includes("quanto custa")) {
                        resposta = `Sobre valores, o ${carro.nome} está ${carro.preco}`;
                    }
                    else if (query.includes("pagar") || query.includes("pagamento") || query.includes("compra")) {
                        resposta = `${carro.compra}`;
                    }
                    else if (query.includes("categoria") || query.includes("classe") || query.includes("divisão")) {
                        resposta = `O ${carro.nome} está esta listado na categoria, ${carro.categoria}`;
                    }
                    else if (query.includes("detalhes") || query.includes("sobre") || query.includes("historia")) {
                        resposta = carro.detalhes;
                    }
                    else if (query.includes("curiosidade") || query.includes("cuirosidades") || query.includes("interesse")) {
                        resposta = carro.curiosidade;
                    }
                    else if (query.includes("ajuda") || query.includes("ajudar") || query.includes("")) {
                        resposta = `${carro.ajuda}`;
                    }
                    else {
                        resposta = `Eu conheço bem o ${carro.nome}! Você quer saber sobre o motor, o preço ou ver os detalhes gerais?`;
                    }
                    break;
                }
            }

            // 3. Resposta da Aurora na esquerda
            const targetId = "ai-resp-" + Date.now();
            container.innerHTML += `
        <div class="message ai-msg">
            <strong>Aurora AI</strong>
            <span id="${targetId}"></span>
        </div>`;

            let i = 0;
            function typeWriter() {
                const span = document.getElementById(targetId);
                if (i < resposta.length && span) {
                    span.innerHTML += resposta.charAt(i);
                    i++;
                    setTimeout(typeWriter, 15);
                    container.scrollTop = container.scrollHeight;
                }
            }
            setTimeout(typeWriter, 300);
        }

        // Enter para enviar
        document.getElementById("aiQuery").addEventListener("keypress", (e) => {
            if (e.key === "Enter") askAI();
        });