document.querySelector(".search-icon").addEventListener("click", () => {
  alert("Search clicked!");
});

// Slide Overlay Functionality
let currentSlide = 0;
const slidesTrack = document.getElementById("slidesTrack");
const slideImages = document.querySelectorAll(".slide-img");
const totalSlides = slideImages.length;
const slideWidth = 100; // Each slide is 100% width

function updateSlidePosition() {
  const offset = -currentSlide * slideWidth;
  slidesTrack.style.transform = `translateX(${offset}%)`;
}

function slideRight() {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
  } else {
    currentSlide = 0; // Loop back to start
  }
  updateSlidePosition();
}

function slideLeft() {
  if (currentSlide > 0) {
    currentSlide--;
  } else {
    currentSlide = totalSlides - 1; // Loop to end
  }
  updateSlidePosition();
}

// College Logos Carousel Functionality
let currentLogoPosition = 0;
const logosWrapper = document.getElementById("logosWrapper");
const collegeLogos = document.querySelectorAll(".college-logo");
const logoWidth = 130; // Logo width
const gapWidth = 40; // Gap between logos
const itemWidth = logoWidth + gapWidth; // Total width per item including gap
const visibleLogos = 5; // Number of logos visible at once
const totalLogos = collegeLogos.length;
const maxScroll = Math.max(0, totalLogos - visibleLogos);

function updateLogosPosition() {
  const offset = -currentLogoPosition * itemWidth;
  logosWrapper.style.transform = `translateX(${offset}px)`;
}

function scrollLogosRight() {
  if (currentLogoPosition < maxScroll) {
    currentLogoPosition++;
  } else {
    currentLogoPosition = 0; // Loop back to start
  }
  updateLogosPosition();
}

function scrollLogosLeft() {
  if (currentLogoPosition > 0) {
    currentLogoPosition--;
  } else {
    currentLogoPosition = maxScroll; // Loop to end
  }
  updateLogosPosition();
}