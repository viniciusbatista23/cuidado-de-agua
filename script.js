// Banco de dados dos cenários do mini-game
const scenarios = [
    {
        text: "Você vê alguém lavando a calçada com a mangueira aberta por muito tempo. O que você faz?",
        choice1: { text: "Sugerir o uso de vassoura e balde.", waterChange: 0, scoreChange: 5 },
        choice2: { text: "Não falar nada para evitar confusão.", waterChange: -25, scoreChange: -5 }
    },
    {
        text: "Hora do banho! Qual é a sua atitude para poupar recursos?",
        choice1: { text: "Tomar banho rápido de 5 minutos.", waterChange: 10, scoreChange: 10 },
        choice2: { text: "Cantar o álbum inteiro da sua banda favorita.", waterChange: -30, scoreChange: -10 }
    },
    {
        text: "A torneira da cozinha está pingando sem parar. Qual o plano?",
        choice1: { text: "Avisar os responsáveis para consertar logo.", waterChange: 0, scoreChange: 5 },
        choice2: { text: "Deixar para lá, é só um pingo.", waterChange: -20, scoreChange: -5 }
    }
];

let currentScenarioIndex = 0;
let waterScore = 100;
let gameScore = 0; // Nova pontuação para decisões corretas

// Elementos DOM
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const choice1Btn = document.getElementById("choice1");
const choice2Btn = document.getElementById("choice2");

const scenarioText = document.getElementById("scenario-text");
const waterLevelText = document.getElementById("water-level");
const progressBar = document.getElementById("progress");
const resultText = document.getElementById("result-text");

// Eventos de clique
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);
choice1Btn.addEventListener("click", () => handleChoice('choice1'));
choice2Btn.addEventListener("click", () => handleChoice('choice2'));

function startGame() {
    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    currentScenarioIndex = 0;
    waterScore = 100;
    gameScore = 0;

    updateHUD();
    loadScenario();
}

function loadScenario() {
    if (currentScenarioIndex < scenarios.length) {
        const currentScenario = scenarios[currentScenarioIndex];
        scenarioText.textContent = currentScenario.text;
        choice1Btn.textContent = currentScenario.choice1.text;
        choice2Btn.textContent = currentScenario.choice2.text;

        // Feedback visual dinâmico
        choice1Btn.style.backgroundColor = "#2196f3";
        choice2Btn.style.backgroundColor = "#2196f3";
    } else {
        endGame();
    }
}

function handleChoice(choiceKey) {
    const currentScenario = scenarios[currentScenarioIndex];
    const selectedChoice = currentScenario[choiceKey];

    waterScore = Math.max(0, Math.min(100, waterScore + selectedChoice.waterChange));
    gameScore += selectedChoice.scoreChange;

    // Feedback visual de escolha
    if (selectedChoice.waterChange < 0) {
        document.body.style.backgroundColor = "#ffe6e6"; // alerta vermelho suave
    } else {
        document.body.style.backgroundColor = "#e6ffe6"; // verde suave
    }
    setTimeout(() => document.body.style.backgroundColor = "#fff", 300);

    updateHUD();
    currentScenarioIndex++;
    loadScenario();
}

function updateHUD() {
    waterLevelText.textContent = `${waterScore}%`;
    progressBar.style.width = `${waterScore}%`;

    if (waterScore < 40) {
        progressBar.style.backgroundColor = "#ef5350"; // vermelho crítico
    } else if (waterScore < 70) {
        progressBar.style.backgroundColor = "#ffb74d"; // laranja atenção
    } else {
        progressBar.style.backgroundColor = "#4caf50"; // verde bom
    }
}

function endGame() {
    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");

    if (waterScore >= 70) {
        resultText.textContent = `Parabéns! Você guardou ${waterScore}% de água e fez escolhas conscientes. Pontuação: ${gameScore}`;
    } else if (waterScore >= 40) {
        resultText.textContent = `Atenção! Sobrou apenas ${waterScore}% de água. Pontuação: ${gameScore}`;
    } else {
        resultText.textContent = `Cuidado! Apenas ${waterScore}% de água sobrou. Pontuação: ${gameScore}`;
    }
}

function restartGame() {
    startGame();
}