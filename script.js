// Digital Clock
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Pad with leading zeros
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Determine AM or PM
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Display hours
    let displayHours;
    if (ampm === 'PM') {
        // Show 24-hour format for PM
        displayHours = hours < 10 ? '0' + hours : hours;
    } else {
        // Show 12-hour format for AM
        displayHours = hours % 12 || 12;
        displayHours = displayHours < 10 ? '0' + displayHours : displayHours;
    }

    const timeString = `${displayHours}:${minutes}:${seconds} ${ampm}`;
    document.getElementById('clockDisplay').textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();

// World Clock
const zones = ['America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'];
function updateWorldClocks() {
    const container = document.getElementById('worldClockList');
    container.innerHTML = '';
    zones.forEach(zone => {
        const time = new Date().toLocaleTimeString('en-US', { timeZone: zone });
        const div = document.createElement('div');
        div.textContent = `${zone}: ${time}`;
        container.appendChild(div);
    });
}
setInterval(updateWorldClocks, 1000);
updateWorldClocks();

// Stopwatch
let stopwatchTime = 0;
let stopwatchInterval;
function startStopwatch() {
    if (stopwatchInterval) return;
    stopwatchInterval = setInterval(() => {
        stopwatchTime++;
        const h = Math.floor(stopwatchTime / 3600);
        const m = Math.floor((stopwatchTime % 3600) / 60);
        const s = stopwatchTime % 60;
        document.getElementById('stopwatchDisplay').textContent =
            `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }, 1000);
}
function stopStopwatch() {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
}
function resetStopwatch() {
    stopStopwatch();
    stopwatchTime = 0;
    document.getElementById('stopwatchDisplay').textContent = '00:00:00';
}

// Alarm
let alarmTime = null;
let alarmTriggered = false;
let audioUnlocked = false;

function setAlarm() {
  const input = document.getElementById('alarmInput').value;
  if (!/^\d{2}:\d{2}$/.test(input)) {
    alert("Please enter time in HH:MM format");
    return;
  }

  const now = new Date();
  const [inputHours, inputMinutes] = input.split(':').map(Number);
  const alarmDate = new Date();
  alarmDate.setHours(inputHours, inputMinutes, 0, 0);

  if (alarmDate <= now) {
    alert("Please set a future time for the alarm.");
    return;
  }

  alarmTime = input;
  alarmTriggered = false;
  alert(`Alarm set for ${alarmTime}`);
}
function playAlarm() {
  const sound = document.getElementById('alarmSound');
  if (!audioUnlocked) {
    console.log("🔒 Audio not unlocked yet. Alarm suppressed.");
    return;
  }
  sound.currentTime = 0;
  sound.play().catch(err => {
    console.log("🔇 Sound blocked:", err);
  });
}

setInterval(() => {
  const now = new Date().toTimeString().slice(0, 5);
  if (alarmTime === now && !alarmTriggered) {
    playAlarm(); // 🔔 Sound plays instantly if unlocked
    alarmTriggered = true;
    document.body.insertAdjacentHTML('beforeend', `<div style="position:fixed;top:10px;right:10px;background:#ff0;padding:10px;">⏰ Alarm ringing!</div>`);
  }
}, 1000);
// Timer
let timerInterval;
let totalSeconds = 0;

// Start Timer
function startTimer() {
  const hours = parseInt(document.getElementById('timerHours').value) || 0;
  const minutes = parseInt(document.getElementById('timerMinutes').value) || 0;
  const seconds = parseInt(document.getElementById('timerSeconds').value) || 0;

  totalSeconds = hours * 3600 + minutes * 60 + seconds;

  if (totalSeconds <= 0) {
    alert("Please enter a valid time.");
    return;
  }

  updateDisplay();

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    totalSeconds--;
    updateDisplay();

    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      playAlarm();
    }
  }, 1000);
}

// Stop Timer
function stopTimer() {
  clearInterval(timerInterval);
}

// Reset Timer
function resetTimer() {
  clearInterval(timerInterval);
  totalSeconds = 0;
  updateDisplay();
  document.getElementById('timerHours').value = '';
  document.getElementById('timerMinutes').value = '';
  document.getElementById('timerSeconds').value = '';
}

// Update Display
function updateDisplay() {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  document.getElementById('timerDisplay').textContent =
    `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Play Alarm
function playAlarm() {
  const sound = document.getElementById('timerSound');
  sound.currentTime = 0;
  sound.play().catch(err => {
    console.log("🔇 Sound blocked:", err);
  });
}

// Keyboard Controls
document.addEventListener('keydown', (e) => {
    if (e.key === 's') startStopwatch();
    if (e.key === 'r') resetStopwatch();
    if (e.key === 't') document.getElementById('timerMinutes').focus();
    if (e.key === 'a') document.getElementById('alarmInput').focus();
});