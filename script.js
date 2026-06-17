// 1. Selecionando os elementos do DOM que vamos manipular
const statusTexto = document.getElementById('status-texto');
const contadorLatidos = document.getElementById('contador-latidos');

const btnCarinho = document.getElementById('btn-carinho');
const btnEstranho = document.getElementById('btn-estranho');
const btnVento = document.getElementById('btn-vento');

// 2. Variável de estado para o contador
let quantidadeLatidos = 0;

// 3. Função com lógica condicional para atualizar a tela de forma acessível
function atualizarStatus(novoStatus, deveLatir) {
    statusTexto.textContent = novoStatus;
    
    if (deveLatir === true) {
        quantidadeLatidos += 5; // Pinschers latem muito de uma vez só!
    } else if (novoStatus === "Feliz e Calmo no Colo") {
        quantidadeLatidos = 0; // O carinho acalma o pet zerando os latidos
    }

    contadorLatidos.textContent = quantidadeLatidos;
}

// 4. Adicionando os ouvintes de evento (Event Listeners) nos botões
btnCarinho.addEventListener('click', function() {
    atualizarStatus("Feliz e Calmo no Colo", false);
});

btnEstranho.addEventListener('click', function() {
    atualizarStatus("Bravo! Latindo muito e tremendo de raiva! 😡", true);
});

btnVento.addEventListener('click', function() {
    atualizarStatus("Tremendo igual uma geladeira de frio! 🥶", false);
});
