"use strict";
document.body.insertAdjacentHTML(
  "beforeend",
  `<h1>${new URL(document.currentScript.src).pathname.split("/").pop()}</h1>`,
);

let a = null == ''

// true + false
// 12 / "6"
// "number" + 15 + 3
// 15 + 3 + "number"
// [1] > null
// "foo" + + "bar"
// 'true' == true
// false == 'false'
// null == ''
// !!"false" == !!"true"
// [‘x’] == ‘x’
// [] + null + 1
// [1,2,3] == [1,2,3]
// {}+[]+{}+[1]
// !+[]+[]+![]
// new Date(0) - 0
// new Date(0) + 0

console.log("a :>> ", a);

// let creature = "";

// switch (creature) {
//   case "cat":
//   case "dog":
//   case "cow":
//     console.log("It is a animals");
//     break;
//   default:
//     console.log("Empty");
// }
