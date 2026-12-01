"use strict";

const slides = [
  { src: "./assets/images/1.jpg", alt: "img1" },
  { src: "./assets/images/2.jpg", alt: "img2" },
  { src: "./assets/images/404-error-found.avif", alt: "img3" },
  { src: "./assets/images/noPhoto.jpg", alt: "img4" },
];

const slideImg = document.createElement("img");
const sliderWrapper = document.querySelector('.sliderWrapper')
slideImg.src = slides[0].src;
slideImg.alt = slides[0].alt;
sliderWrapper.prepend(slideImg)

const [prevBtn, nextBtn] = document.querySelectorAll(".navBtn");
let currentIndex = 0;

function prev(e) {
e.target.matches(".prewBtn") ? currentIndex = (currentIndex - 1 + slides.length) % slides.length : currentIndex;
slideImg.src = slides[currentIndex].src;
slideImg.alt = slides[currentIndex].alt;
}

function next(e) {
e.target.matches(".nextBtn") ? currentIndex = (currentIndex + 1) % slides.length : currentIndex;
slideImg.src = slides[currentIndex].src;
slideImg.alt = slides[currentIndex].alt;
}

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);
