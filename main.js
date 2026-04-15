
// --- DIGITAL CLOCK LOGIC ---
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Optional: Update date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date-display').textContent = now.toLocaleDateString(undefined, options);
}

// Run clock every second
setInterval(updateClock, 1000);
updateClock(); // Initial call


// --- STOPWATCH LOGIC ---
let timer;
let secondsElapsed = 0;
let isRunning = false;

function startStopwatch() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            secondsElapsed++;
            formatStopwatch();
        }, 1000);
    }
}

function pauseStopwatch() {
    isRunning = false;
    clearInterval(timer);
}

function resetStopwatch() {
    pauseStopwatch();
    secondsElapsed = 0;
    formatStopwatch();
}

function formatStopwatch() {
    const hrs = String(Math.floor(secondsElapsed / 3600)).padStart(2, '0');
    const mins = String(Math.floor((secondsElapsed % 3600) / 60)).padStart(2, '0');
    const secs = String(secondsElapsed % 60).padStart(2, '0');
    document.getElementById('stopwatch').textContent = `${hrs}:${mins}:${secs}`;
}