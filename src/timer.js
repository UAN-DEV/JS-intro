'use strict';

let startTime = 0;
let pausedTime = 0;
let intervalId = null;

const title = document.createElement('h1');

const startBtn = document.createElement('button');
startBtn.dataset.action = startBtn.textContent = 'Start';

const stopBtn = document.createElement('button');
stopBtn.dataset.action = stopBtn.textContent = 'Pause';

const resetBtn = document.createElement('button');
resetBtn.dataset.action = resetBtn.textContent = 'Reset';

const wrapper = document.createElement('div');
wrapper.append(startBtn, stopBtn, resetBtn);

const timer = document.createElement('div');
timer.className = 'counter';
timer.append(title, wrapper);

timer.onclick = ({ target }) => {
  const action = target.closest('button')?.dataset.action;
  if (!action) return;

  switch (action) {
    case 'Start':
      if (intervalId) return;
      startTime = Date.now() - pausedTime;
      intervalId = setInterval(() => updateTime(Date.now() - startTime), 1000);
      break;

    case 'Pause':
      if (!intervalId) return;
      clearInterval(intervalId);
      intervalId = null;
      pausedTime = Date.now() - startTime;
      updateTime(pausedTime);
      break;

    case 'Reset':
      clearInterval(intervalId);
      intervalId = null;
      startTime = pausedTime = 0;
      updateTime(0);
      break;
  }
};

function updateTime(ms = 0) {
  const totalSeconds = Math.floor(ms / 1000);

  const seconds = String(totalSeconds % 60).padStart(2, '0');
  const minutes = String(Math.floor(totalSeconds / 60) % 60).padStart(2, '0');
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');

  title.textContent = `${hours}:${minutes}:${seconds}`;
}

updateTime();
document.body.append(timer);
