"use strict";
document.body.insertAdjacentHTML(
  "beforeend",
  `<h1>${new URL(document.currentScript.src).pathname.split("/").pop()}</h1>`,
);

// First method to add listener

function showText() {
  console.log("Text");
}

// Second method to add listener

const secondPar = document.querySelector("#second-par");
const showDomText = function () {
  console.log("Dom Text");
};

secondPar.onclick = showDomText;

// Third method to add lisstener

const fNameInput = document.querySelector("#f-name");
const btnOk = document.querySelector('.btn-container > button:first-child')
function clickMe(event) {
  console.log(event.target);
}
function clickOk (e){
  e.preventDefault()
  console.log(this)
  console.log(`
    Event type is ${e.type},
    current turget is ${e.currentTarget},
    turget is ${e.target},
    x is ${e.clientX},
    y is ${e.clientY}`)

}
fNameInput.addEventListener("click", clickMe);
btnOk.addEventListener('click', clickOk)
console.log(btnOk)