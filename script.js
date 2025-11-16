// Clock

setInterval(updateClock, 1000);
updateClock(); // To run once immediately


function updateClock() {
  let now = new Date();
  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');

  let day = String(now.getDate()).padStart(2, '0');
  let month = String(now.getMonth() + 1).padStart(2, '0');
  let year = now.getFullYear();

  document.getElementById("time").innerText = `${hours}:${minutes}:${seconds}`;
  document.getElementById("date").innerText = `${hours}:${minutes}:${seconds}`;
}


// StopWatch
let stopwatch = document.getElementById("stopwatch");

let sec = 0, min = 0, hr = 0;
let timer = null;
let running = false;

function startStopwatch() {
  if (!running) {
    running = true;
    timer = setInterval(runStopwatch, 1000);
  }
}

function stopStopwatch() {
  running = false;
  clearInterval(timer);
}

function resetStopwatch() {
  stopStopwatch();
  sec = min = hr = 0;
  stopwatch.innerText = "00:00:00";
}

function runStopwatch() {
  sec++;
  if (sec === 60) {
    sec = 0;
    min++;
  }
  if (min === 60) {
    min = 0;
    hr++;
  }

  let h = String(hr).padStart(2, '0');
  let m = String(min).padStart(2, '0');
  let s = String(sec).padStart(2, '0');

  stopwatch.innerText = `${h}:${m}:${s}`;
}



let startButton = document.getElementById("start-btn");
let stopButton = document.getElementById("stop-btn");
let resetButton = document.getElementById("reset-btn");

startButton.addEventListener('click', () => {
  startStopwatch();
});

stopButton.addEventListener('click', () => {
  stopStopwatch();
});

resetButton.addEventListener('click', () => {
  resetStopwatch();
});
