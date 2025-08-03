const sonic2 = document.querySelector(".sonic");
const inimigo = document.querySelector('.inimigo');
const counter = document.getElementById('counter');
const scoreDisplay = document.getElementById('score');
const finalScore = document.getElementById('final-score');
const finalPoints = document.getElementById('final-points');
const winScore = document.getElementById('win-score');
const gameOverScreen = document.querySelector('.game-over-screen');
const winScreen = document.querySelector('.win-screen');

let jumpCount = 0;
let score = 0;
let gameActive = true;

const jump = () => {
    if (!gameActive) return;
    
    sonic2.classList.add("pular");
    jumpCount++;
    score += 10; // Adiciona 10 pontos por pulo
    counter.textContent = jumpCount;
    scoreDisplay.textContent = score;
    
    // Verifica se o jogador alcançou 1000 pontos
    if (score >= 1000) {
        winGame();
    }
    
    setTimeout(() => {
        sonic2.classList.remove("pular");
    }, 700);
}

const winGame = () => {
    gameActive = false;
    winScore.textContent = score;
    winScreen.style.display = 'flex';
    
    // Pausa as animações
    inimigo.style.animation = 'none';
    document.querySelector('.background-scroll').style.animation = 'none';
    
    clearInterval(gameLoop);
}

const checkCollision = () => {
    const inimigoposicao = inimigo.offsetLeft;
    const sonicposicao = +window.getComputedStyle(sonic2).bottom.replace('px','');
    
    if (inimigoposicao <= 125 && inimigoposicao > 0 && sonicposicao < 60) {
        gameActive = false;
        
        sonic2.src = 'game-over.png';
        sonic2.style.width = '130px';
        sonic2.style.bottom = `${sonicposicao}px`;
        sonic2.style.marginLeft = '35px';
        
        inimigo.style.animation = 'none';
        inimigo.style.left = `${inimigoposicao}px`;
        
        finalScore.textContent = jumpCount;
        finalPoints.textContent = score;
        gameOverScreen.style.display = 'flex';
        
        return true;
    }
    return false;
}

let gameLoop = setInterval(() => {
    if (gameActive && checkCollision()) {
        clearInterval(gameLoop);
    }
}, 10);

function restartGame() {
    sonic2.src = 'sonic.gif';
    sonic2.style.width = '150px';
    sonic2.style.bottom = '0px';
    sonic2.style.marginLeft = '0px';
    sonic2.style.animation = '';
    
    inimigo.style.animation = 'tubo_animacao 1s infinite linear';
    inimigo.style.left = '';
    document.querySelector('.background-scroll').style.animation = 'backgroundScroll 15s infinite linear';
    
    jumpCount = 0;
    score = 0;
    counter.textContent = jumpCount;
    scoreDisplay.textContent = score;
    
    gameOverScreen.style.display = 'none';
    winScreen.style.display = 'none';
    gameActive = true;
    
    clearInterval(gameLoop);
    gameLoop = setInterval(() => {
        if (gameActive && checkCollision()) {
            clearInterval(gameLoop);
        }
    }, 10);
}

document.addEventListener("keydown", jump);