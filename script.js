// 游戏状态
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timerInterval = null;
let seconds = 0;
let isLocked = false;

// 卡片表情符号
const emojis = ['🎈', '🎁', '🎂', '🎀', '🎯', '🎪', '🎨', '🎭'];

// DOM 元素
const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const restartBtn = document.getElementById('restartBtn');
const winModal = document.getElementById('winModal');
const playAgainBtn = document.getElementById('playAgainBtn');
const finalMoves = document.getElementById('finalMoves');
const finalTime = document.getElementById('finalTime');

// 初始化游戏
function initGame() {
    // 重置状态
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    seconds = 0;
    isLocked = false;

    // 停止计时器
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // 更新显示
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    winModal.classList.remove('show');

    // 创建卡片对
    const cardPairs = [...emojis, ...emojis];
    cards = shuffleArray(cardPairs);

    // 渲染游戏板
    renderGameBoard();
}

// 洗牌算法
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// 渲染游戏板
function renderGameBoard() {
    gameBoard.innerHTML = '';
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.index = index;
        card.dataset.emoji = emoji;

        const front = document.createElement('div');
        front.className = 'card-face card-front';
        front.textContent = emoji;

        const back = document.createElement('div');
        back.className = 'card-face card-back';

        card.appendChild(front);
        card.appendChild(back);
        card.addEventListener('click', () => flipCard(card));

        gameBoard.appendChild(card);
    });
}

// 翻牌
function flipCard(card) {
    // 检查是否可以翻牌
    if (isLocked) return;
    if (card.classList.contains('flipped')) return;
    if (card.classList.contains('matched')) return;
    if (flippedCards.length >= 2) return;

    // 开始计时
    if (timerInterval === null) {
        startTimer();
    }

    // 翻牌
    card.classList.add('flipped');
    flippedCards.push(card);

    // 检查是否翻了两张牌
    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

// 检查匹配
function checkMatch() {
    isLocked = true;
    const [card1, card2] = flippedCards;

    if (card1.dataset.emoji === card2.dataset.emoji) {
        // 匹配成功
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        isLocked = false;

        // 检查是否获胜
        if (matchedPairs === emojis.length) {
            setTimeout(showWinModal, 500);
        }
    } else {
        // 匹配失败
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            isLocked = false;
        }, 1000);
    }
}

// 开始计时
function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }, 1000);
}

// 显示胜利弹窗
function showWinModal() {
    clearInterval(timerInterval);
    timerInterval = null;

    finalMoves.textContent = moves;
    finalTime.textContent = timerDisplay.textContent;
    winModal.classList.add('show');
}

// 事件监听
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// 初始化
initGame();
