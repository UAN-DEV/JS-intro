'use strict'
document.body.insertAdjacentHTML(
  "beforeend",
  `<h1>${new URL(document.currentScript.src).pathname.split("/").pop()}</h1>`,
);

console.log(window)