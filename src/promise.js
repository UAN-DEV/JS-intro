"use strict";

function delay(ms) {
  return new Promise((resolve, reject) => {
    if (typeof ms !== "number") reject(new TypeError("ms must be a number!"));
    if (ms < 0 || !Number.isInteger(ms)) reject(new RangeError("ms must be a positive and integer!"));
    setTimeout(() => resolve('Ok'), ms);
  });
}

delay(2000).then(console.log).catch(console.error);
delay('2000').then(console.log).catch(console.error);
delay(20.7).then(console.log).catch(console.error);

const srs = 'https://images.pexels.com/photos/4826377/pexels-photo-4826377.jpeg'
function loadImg(srs) {
  return new Promise((resolve, reject) => {
   const img = document.createElement('img')
   img.src = srs
   img.onload = ()=> resolve(img)
   img.onerror = () => reject(new Error('image was not loaded'))
  });
}
loadImg(srs).then((img)=>document.body.append(img))
loadImg(srs + '1').then((img)=>document.body.append(img))