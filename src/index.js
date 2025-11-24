// Task №1
const firstTimer = document.querySelector(".first-timer");
const startBtn = document.querySelector(".startBtn");
const stopBtn = document.querySelector(".stopBtn");
const message = document.querySelector(".message");

let totalSeconds = 3600;
let firstInterval;
let isMessageShow = false;

function updateTimer() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  firstTimer.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  if (!isMessageShow && totalSeconds === 3570) {
    message.textContent = "Пройшло 30 секунд";
    isMessageShow = true;

    setTimeout(() => {
      message.textContent = "";
    }, 3000);
  }

  if (totalSeconds > 0) {
    totalSeconds -= 1;
  }
}

startBtn.addEventListener("click", () => {
  if (!firstInterval) {
    updateTimer();
    firstInterval = setInterval(updateTimer, 1000);
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(firstInterval);
  firstInterval = null;
});


// Task №2
const secondTimer = document.querySelector(".second-timer");
const beginBtn = document.querySelector(".beginBtn");

let secondInterval = null;

beginBtn.addEventListener("click", () => {
  if (secondInterval) return;

  let time = 30.0;
  secondTimer.textContent = time.toFixed(3);
  secondTimer.classList.remove("animate");

  secondInterval = setInterval(() => {
    time -= 0.01;
    if (time <= 0) {
      clearInterval(secondInterval);
      secondInterval = null;
      secondTimer.textContent = "0.000";
    } else {
      secondTimer.textContent = time.toFixed(3);
      if (time <= 10 && !secondTimer.classList.contains("animate")) {
        secondTimer.classList.add("animate");
      }
    }
  }, 10);
});
