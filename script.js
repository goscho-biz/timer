const timeEl = document.getElementById("time");
const durationForm = document.getElementById("duration-form");
const durationInput = document.getElementById("duration-minutes");
const durationSecondsInput = document.getElementById("duration-seconds");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const installBtn = document.getElementById("install-btn");
const statusEl = document.getElementById("status");

let definedDurationSeconds = 10 * 60;
let remainingSeconds = definedDurationSeconds;
let timerId = null;
let audioContext = null;
let deferredInstallPrompt = null;

function isStandaloneMode() {
  return (
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true
  );
}

function setInstallButtonVisibility(isVisible) {
  if (!installBtn) {
    return;
  }

  installBtn.hidden = !isVisible;
  installBtn.disabled = !isVisible;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.warn("Service worker registration failed:", error);
    });
  });
}

function setupInstallPrompt() {
  if (!installBtn || isStandaloneMode()) {
    setInstallButtonVisibility(false);
    return;
  }

  setInstallButtonVisibility(false);

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    setInstallButtonVisibility(true);
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      return;
    }

    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    setInstallButtonVisibility(false);
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    setInstallButtonVisibility(false);
    setStatus("App installed");
  });
}

function ensureAudioReady() {
  if (!audioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioCtx();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {
      // If resume fails, we still keep the timer functional.
      console.warn("Audio context could not be resumed. Beep sound will not work.");
    });
  }
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updateDisplay() {
  timeEl.textContent = formatTime(remainingSeconds);
  timeEl.classList.toggle("time-up", remainingSeconds === 0);
}

function setStatus(message) {
  statusEl.textContent = message;
}

function stopTimer(silent = false) {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  if (!silent) {
    setStatus("Timer stopped");
  }
}

function beepAtEnd() {
  ensureAudioReady();

  const now = audioContext.currentTime;

  for (let i = 0; i < 9; i += 1) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = "sine";
    osc.frequency.value = 880;

    gain.gain.setValueAtTime(0, now + i * 0.35);
    gain.gain.linearRampToValueAtTime(0.28, now + i * 0.35 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.35 + 0.25);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(now + i * 0.35);
    osc.stop(now + i * 0.35 + 0.25);
  }
}

function tick() {
  if (remainingSeconds > 0) {
    remainingSeconds -= 1;
    updateDisplay();

    if (remainingSeconds === 0) {
      stopTimer(true);
      setStatus("Time is up");
      beepAtEnd();
    }
  }
}

function startTimer() {
  ensureAudioReady();

  if (timerId !== null) {
    return;
  }

  if (remainingSeconds === 0) {
    setStatus("Reset or set a new duration first");
    return;
  }

  setStatus("Timer running");
  timerId = setInterval(tick, 1000);
}

function resetTimer() {
  stopTimer(true);
  remainingSeconds = definedDurationSeconds;
  updateDisplay();
  setStatus("Timer reset");
}

function normalizeDurationInputs(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const normalizedMinutes = Math.floor(safeSeconds / 60);
  const normalizedSeconds = safeSeconds % 60;

  durationInput.value = String(normalizedMinutes);
  durationSecondsInput.value = String(normalizedSeconds);
}

durationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawMinutes = Number.parseInt(durationInput.value, 10);
  const rawSeconds = Number.parseInt(durationSecondsInput.value, 10);

  if (Number.isNaN(rawMinutes) || Number.isNaN(rawSeconds) || rawMinutes < 0 || rawSeconds < 0) {
    setStatus("Enter a valid duration (mm:ss)");
    return;
  }

  definedDurationSeconds = rawMinutes * 60 + rawSeconds;
  normalizeDurationInputs(definedDurationSeconds);
  remainingSeconds = definedDurationSeconds;
  stopTimer(true);
  updateDisplay();
  setStatus(`Duration set to ${formatTime(definedDurationSeconds)}`);
});

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", () => stopTimer(false));
resetBtn.addEventListener("click", resetTimer);

fullscreenBtn.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      setStatus("Fullscreen on");
    } else {
      await document.exitFullscreen();
      setStatus("Fullscreen off");
    }
  } catch {
    setStatus("Fullscreen is not available in this browser");
  }
});

updateDisplay();
setStatus("Ready");
registerServiceWorker();
setupInstallPrompt();
