"use strict";

const slides = [
  { src: "./assets/images/1.jpg", alt: "img1" },
  { src: "./assets/images/2.jpg", alt: "img2" },
  { src: "./assets/images/404-error-found.avif", alt: "img3" },
  { src: "./assets/images/noPhoto.jpg", alt: "img4" },
];

const slideImg = document.createElement("img");
let currentIndex = 0;
const addAttributesToElement = (el = slideImg, attributes = slides[currentIndex]) => {for (const attr in attributes) el[attr] = attributes[attr]}
const sliderWrapper = document.querySelector('.sliderWrapper')
addAttributesToElement()
sliderWrapper.prepend(slideImg)

const [prevBtn, nextBtn] = document.querySelectorAll(".navBtn");

function prev(e) {
e.target.matches(".prewBtn") ? currentIndex = (currentIndex - 1 + slides.length) % slides.length : currentIndex;
addAttributesToElement()
}

function next(e) {
e.target.matches(".nextBtn") ? currentIndex = (currentIndex + 1) % slides.length : currentIndex;
addAttributesToElement()
}

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);
