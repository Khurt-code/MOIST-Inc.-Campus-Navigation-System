/* ──────────────── overview-img-carousel ──────────────── */
const images = [
    "images/Noimg.png", /* Need to replace Images */
    "images/img2.png",
    "images/img3.png"
];

let currentIndex = 0;

// direction: -1 for left, 1 for right
function changeSlide(direction) {
    currentIndex += direction;

  // loops back around
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;

    document.getElementById("carouselImg").src = images[currentIndex];
}


/* ──────────────── Dynamic Year Footer ──────────────── */
document.getElementById("year").textContent = new Date().getFullYear();
