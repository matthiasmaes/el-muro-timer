const timerEl = document.getElementById('timer');
const resetButton = document.getElementById('resetButton');

let lastResetAt = null;
let intervalId = null;

async function fetchLastReset() {
  try {
    const res = await fetch('/api/last-reset');
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    lastResetAt = new Date(data.lastResetAt);
    startTimer();
  } catch (e) {
    console.error(e);
    timerEl.textContent = 'Could not load timer.';
  }
}

function startTimer() {
  if (!lastResetAt) return;
  if (intervalId) clearInterval(intervalId);
  updateTimer();
  intervalId = setInterval(updateTimer, 1000);
}

function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  parts.push(
    String(hours).padStart(2, '0'),
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0')
  );

  return parts.join(' : ');
}

function updateTimer() {
  const now = new Date();
  const diff = now - lastResetAt;
  if (diff < 0) {
    timerEl.textContent = '0d 00 : 00 : 00';
    return;
  }
  timerEl.textContent = formatDuration(diff);
}

resetButton.addEventListener('click', async () => {
  resetButton.disabled = true;
  try {
    const res = await fetch('/api/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!res.ok) throw new Error('Failed to reset');
    const data = await res.json();
    lastResetAt = new Date(data.lastResetAt);
    startTimer();
  } catch (e) {
    console.error(e);
    alert('Could not reset timer. Please try again.');
  } finally {
    resetButton.disabled = false;
  }
});

fetchLastReset();

