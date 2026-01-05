const slides = document.querySelectorAll(".slide");
const wrapper = document.querySelector(".main");
let counter = 0;

// Position each image side-by-side
slides.forEach((slide, index) => {
  slide.style.position = "absolute";
  slide.style.left = `${index * 100}%`;
});

// Apply gradient based on image name
function setGradientByImage(src) {
  if (src.includes("first.jpg")) {
    wrapper.style.background = "linear-gradient(to bottom, #ff6200 0%, #ff6200 0%, #e3e6e6 10%)";
  }
  else if (src.includes("second.jpg")) {
    wrapper.style.background = "linear-gradient(to bottom, #b4dbfe 0%, #b4dbfe 0%, #e3e6e6 10%)";
  }
  else if (src.includes("third.jpg")) {
    wrapper.style.background = "linear-gradient(to bottom, #ff6200 0%, #ff6200 0%, #e3e6e6 10%)";
  }
  else if (src.includes("fourth.jpg")) {
    wrapper.style.background = "linear-gradient(to bottom, #b4dbfe 0%, #b4dbfe 0%, #e3e6e6 10%)";
  }
  else if (src.includes("fifth.jpg")) {
    wrapper.style.background = "linear-gradient(to bottom, #55c682 0%, #55c682 0%, #e3e6e6 10%)";
  }
  else if (src.includes("sixth.png")) {
    wrapper.style.background = "linear-gradient(to bottom, #ff6200 0%, #ff6200 0%, #e3e6e6 10%)";
  }
  else if (src.includes("seventh.jpg")) {
    wrapper.style.background = "linear-gradient(to bottom, #ff6200 0%, #ff6200 0%, #e3e6e6 10%)";
  }
  else {
    wrapper.style.background = "#e3e6e6";
  }
}

// Slide the images + update background
function slideImage() {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(-${counter * 100}%)`;
    slide.style.transition = "transform 0.5s ease; ";
  });

  const currentImage = slides[counter];
  const src = currentImage.getAttribute("src");
  setGradientByImage(src);
}

// Button functions
function goPrev() {
  counter = (counter - 1 + slides.length) % slides.length;
  slideImage();
}

function goNext() {
  counter = (counter + 1) % slides.length;
  slideImage();
}

// Initial load
slideImage();
setInterval(() => {
  counter = (counter + 1) % slides.length;
  slideImage();
}, 5000);
const imageContainer = document.querySelector(".images");
const images = document.querySelectorAll(".image");
const imageWidth = 190; // image + margin
const totalImages = images.length;

let count = 0;

// Max scroll index to prevent white space
const maxScrollSteps = totalImages - 5; // 5 = visible images

function imageSlide() {
  if (count < 0) count = 0;
  if (count > maxScrollSteps) count = maxScrollSteps;

  const translateX = count * imageWidth;
  imageContainer.style.transform = `translateX(-${translateX}px)`;
  imageContainer.style.transition = "transform 0.5s ease";
}

function goLeft() {
  if (count < maxScrollSteps) {
    count++;
    imageSlide();
  }
}

function goRight() {
  if (count > 0) {
    count--;
    imageSlide();
  }
}
const makeupContainer = document.querySelector(".makeups");
const makeupImages = document.querySelectorAll(".makeup-image");
const makeupImagesWidth = 90;
const totalMakeupImages = makeupImages.length;
let counting = 0;
const maxSteps = totalMakeupImages - 5;
function makeupImageSlide() {
  if (counting < 0) counting = 0;
  if (counting > maxSteps) counting = maxSteps;
  const translateX = counting * makeupImagesWidth;
  makeupContainer.style.transform = `translateX(-${translateX}px)`;
  makeupContainer.style.transition = "transform 0.5s ease";

}
function goLefts() {
  if (counting < maxSteps) {
    counting++;
    makeupImageSlide();
  }
}
function goRights() {
  if (counting > 0) {
    counting--;
    makeupImageSlide();
  }
}
// const smartphonesContainer=document.querySelector(".smartphones-images");
// const smartphonesImages=document.querySelectorAll(".smartphones-image");
// let steps=0;
// const smartphonesWidth=50;
// const totalSmartphones=smartphonesImages.length;
// const maxSmartphonesScrollSteps=totalSmartphones-5;
// function smartphonesSlide(){
//   if(steps<0) steps=0;
//   if(steps> maxSmartphonesScrollSteps) steps=maxSmartphonesScrollSteps;
//   const translateX=steps*smartphonesWidth;
//   smartphonesContainer.style.transform=`translateX(-${translateX}px)`;
//   smartphonesContainer.style.transition="transform 0.5s ease";
// }
// function goFront(){
//   if(steps<maxSmartphonesScrollSteps){
//     steps++;
//     smartphonesSlide();
//   }
// }
// function goBack(){
//   if(steps>0){
//     steps--;
//     smartphonesSlide();
//   }
// }
const backToTop = document.querySelector(".back-to-main");

const back = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

backToTop.addEventListener("click", back);
