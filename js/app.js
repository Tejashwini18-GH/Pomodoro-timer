let totalSeconds = 25 * 60;
let remaining = totalSeconds;
let timer = null;
let running = false;

const timeDisplay = document.getElementById("timeDisplay");
const modeLabel = document.getElementById("modeLabel");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
    const m = String(Math.floor(remaining / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    timeDisplay.textContent = `${m}:${s}`;
}

function startTimer() {
    if (running) return;
    running = true;

    timer = setInterval(() => {
        remaining--;

        if (remaining <= 0) {
            clearInterval(timer);
            running = false;
            navigator.vibrate([200, 150, 200]); // cute vibration
            remaining = totalSeconds;
            updateDisplay();
            return;
        }

        updateDisplay();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    running = false;
}

function resetTimer() {
    clearInterval(timer);
    running = false;
    remaining = totalSeconds;
    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// initial display
updateDisplay();
