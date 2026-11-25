"use strict";
document.body.insertAdjacentHTML(
  "beforeend",
  `<h1>${new URL(document.currentScript.src).pathname.split("/").pop()}</h1>`,
);

// Create a regexp
let str1 = "Malong";
let str2 = "Trolo Trololo Trololo";

let reg1 = /lo/gi;
let reg2 = new RegExp(str1, 'gi')
let reg3 = new RegExp(true)

// String methods
const arrMatch = str2.match(reg1)
console.log(arrMatch)

console.log(reg3)
// Flags
/*
i - ignore case A === a
g - search of all text
u - use all UNICODE
s - dotAll
m - search of multy strings
 */