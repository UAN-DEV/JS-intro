"use strict ";

let count = 0;
const stepCount = 3;

const title = document.createElement("h1");
title.textContent = count;

const incrBtn = document.createElement("button");
incrBtn.textContent = "-";
incrBtn.dataset.action = 'increment'

const decrBtn = document.createElement("button");
decrBtn.textContent = "+";
decrBtn.dataset.action = 'decrement'

const wrapper = document.createElement("div");
wrapper.append(incrBtn, decrBtn);

const counter = document.createElement("div");
counter.className = "counter";
counter.append(title, wrapper);

counter.onclick = ({ target:{dataset:{action}} }) => {
  title.textContent = count = 
  action === 'increment' ? count - stepCount 
  : action === 'decrement' ? count + stepCount : count
}

document.body.append(counter);