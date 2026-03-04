const colors = ["bleu", "noir"];
let intervalId = null;

let currentSpeed = 1800;       
const minSpeed = 600;          
const speedDecrease = 100;     

let selectedVoice = null;      

const trapChance = 0.3;

// ---- RÉCUPÉRATION DES VOIX ----
function loadVoices() {
    const voices = speechSynthesis.getVoices();
    selectedVoice =
        voices.find(v => v.lang === "fr-FR" && /fem|female|Google Français/.test(v.name)) ||
        voices.find(v => v.lang === "fr-FR") ||
        voices[0];
}

speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

// ---- BOUCLE PRINCIPALE ----
function startVocalLoop() {
    stopVocalLoop(); 
    currentSpeed = 1800;
    loopWithIncreasingSpeed();
}

function loopWithIncreasingSpeed() {
    intervalId = setInterval(() => {
        const realColor = colors[Math.floor(Math.random() * colors.length)];

        announceColor(realColor);
        flashColor(realColor);

        if (currentSpeed > minSpeed) {
            currentSpeed -= speedDecrease;
        }

        clearInterval(intervalId);
        loopWithIncreasingSpeed();

    }, currentSpeed);
}

function stopVocalLoop() {
    clearInterval(intervalId);
    intervalId = null;
    document.getElementById("announce").textContent = "Arrêté";
}

// ---- ANNONCE VOCALE ----
function announceColor(realColor) {
    let spokenText = realColor;
    let isBanana = false;

    // PIÈGE ?
    if (Math.random() < trapChance) {

        const rand = Math.random();

        if (rand < 0.33) {
            spokenText = (realColor === "bleu") ? "noir" : "bleu";
        } else {
            spokenText = "Banane !";
            isBanana = true;
        }
    }

    const message = new SpeechSynthesisUtterance(spokenText.toUpperCase());
    message.lang = "fr-FR";
    message.rate = 1.05;
    message.pitch = 1;
    message.voice = selectedVoice;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(message);

    document.getElementById("announce").textContent =
        "Le robot dit : " + spokenText.toUpperCase();

    // Si c'est "Banane", on affiche la croix rouge
    if (isBanana) {
        showWrongX();
    }
}

// ---- AFFICHER LA CROIX ROUGE ----
function showWrongX() {
    const x = document.getElementById("wrongX");
    x.style.display = "block";

    setTimeout(() => {
        x.style.display = "none";
    }, 500);
}

// ---- FLASH ÉCRAN ----
function flashColor(realColor) {
    const blueSide = document.getElementById("blueSide");
    const blackSide = document.getElementById("blackSide");

    // Si le robot dit "Banane !" → aucun flash
    if (document.getElementById("announce").textContent.includes("BANANE")) {
        return;
    }

    blueSide.classList.remove("flash");
    blackSide.classList.remove("flash");

    if (realColor === "bleu") {
        blueSide.classList.add("flash");
    } else {
        blackSide.classList.add("flash");
    }

    setTimeout(() => {
        blueSide.classList.remove("flash");
        blackSide.classList.remove("flash");
    }, 300);
}