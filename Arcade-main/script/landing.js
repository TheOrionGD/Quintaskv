document.addEventListener('DOMContentLoaded', () => {
    const sound = new AudioSynthesizer();
    let selectedGame = null;
    let playerCount = 2;

    // Game card selection
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => {
            sound.playSelect();
            document.querySelectorAll('.game-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedGame = card.getAttribute('data-game');
            document.getElementById('btn-to-setup').removeAttribute('disabled');
        });
    });

    // Player count selection
    document.querySelectorAll('.player-selector-group .selector-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playSelect();
            document.querySelectorAll('.player-selector-group .selector-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            playerCount = parseInt(btn.getAttribute('data-count'), 10);
        });
    });

    // Save configurations and redirect
    document.getElementById('btn-to-setup').addEventListener('click', () => {
        sound.playSelect();
        sessionStorage.setItem('selectedGame', selectedGame);
        sessionStorage.setItem('playerCount', playerCount);
        window.location.href = 'setup.html';
    });
});
