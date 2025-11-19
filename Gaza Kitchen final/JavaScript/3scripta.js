
/* -------------------------------------------------------------
   LIGHTBOX FUNCTIONALITY
------------------------------------------------------------- */

// Array of images for About Us lightbox
// Add any image here to include it in the slideshow.
let aboutImages = [
    { src: "images/chef.jfif", caption: "Chef Philani" },
    { src: "images/crew.jpg", caption: "Gaza Kitchen Team" }
];

let currentIndex = 0;

/* Open Lightbox */
function openLightbox(imageSrc, caption) {
    const index = aboutImages.findIndex(img => img.src === imageSrc);
    if (index !== -1) currentIndex = index;

    document.getElementById("lightbox-img").src = imageSrc;
    document.getElementById("lightbox-caption").textContent = caption;
    document.getElementById("lightbox").style.display = "flex";
}

/* Close Lightbox */
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

/* Next/Previous buttons */
function changeImage(direction) {
    currentIndex = (currentIndex + direction + aboutImages.length) % aboutImages.length;

    document.getElementById("lightbox-img").src = aboutImages[currentIndex].src;
    document.getElementById("lightbox-caption").textContent = aboutImages[currentIndex].caption;
}

/* -------------------------------------------------------------
   MOBILE MENU TOGGLE
------------------------------------------------------------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* -------------------------------------------------------------
   FOOTER DATE & TIME
------------------------------------------------------------- */
function updateDateTime() {
    const now = new Date();

    const formatted = now.toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("datetime").textContent = "Current Date & Time: " + formatted;
}

setInterval(updateDateTime, 1000);
updateDateTime(); // initial call

