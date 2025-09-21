let timer;
let milliseconds = 0, seconds = 0, minutes = 0, hours = 0;
let isRunning = false;
let lapCount = 1;

// Update display function
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 100 ? (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) : milliseconds;
  document.getElementById("display").innerText = `${h}:${m}:${s}.${ms}`;
}
// Event listeners for buttons
document.getElementById("start").addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      milliseconds += 10;
      if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes >= 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10);
  }
});
// Stop button
document.getElementById("stop").addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});
// Reset button
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  milliseconds = 0; seconds = 0; minutes = 0; hours = 0;
  lapCount = 1;
  document.getElementById("laps").innerHTML = "";
  updateDisplay();
});
// lap button
document.getElementById("lap").addEventListener("click", () => {
  if (isRunning) {
    let lapTime = document.getElementById("display").innerText;
    let lapItem = document.createElement("li");
    lapItem.innerText = `Lap ${lapCount++}: ${lapTime}`;
    document.getElementById("laps").appendChild(lapItem);
  }
});

// Dark/Light Theme Toggle
document.getElementById("toggle-theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  let btn = document.getElementById("toggle-theme");
  btn.innerText = document.body.classList.contains("dark") ? " Light Mode" : " Dark Mode";
});

// Initialize display
updateDisplay();
 