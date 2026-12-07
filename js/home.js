// ELEMENTOS DA TELA
const playButton = document.getElementById('playButton');
const rankingButton = document.getElementById('rankingButton');
const playerName = document.getElementById('playerName');
const coinCount = document.getElementById('coinCount');

// CARREGAR DADOS DO JOGADOR
const savedPlayer = localStorage.getItem('codeRacerUser');
if (savedPlayer) {
    const player = JSON.parse(savedPlayer);
    playerName.textContent = player.username.toUpperCase();
}

// ATUALIZAR SALDO DE MOEDAS
const savedCoins = localStorage.getItem('codeRacerCoins');
if (savedCoins && coinCount) {
    coinCount.textContent = savedCoins;
}

// APLICAR COR DO CARRO SALVA NA GARAGEM
const savedGarage = JSON.parse(localStorage.getItem('codeRacerGarage'));
const homeCarBody = document.querySelector('.race-car path[fill="#e10600"]');
if (savedGarage && homeCarBody && savedGarage.carColor) {
    homeCarBody.setAttribute('fill', savedGarage.carColor);
}

// BOTÃO JOGAR
playButton.addEventListener('click', function () {
    window.location.href = 'fases.html';
});

// BOTÃO RANKING
rankingButton.addEventListener('click', function () {
    alert('O ranking será implementado na última etapa!');
});

// NAVEGAÇÃO INFERIOR (Apenas itens que ainda possuem data-section)
const navItems = document.querySelectorAll('.nav-item[data-section]');
navItems.forEach(function (item) {
    item.addEventListener('click', function (event) {
        event.preventDefault();
        const section = item.dataset.section;
        alert('A seção ' + section + ' será implementada em breve.');
    });
});