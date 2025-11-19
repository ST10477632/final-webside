/* ------------------ LIGHTBOX ---------------------- */

let currentIndex = 0;

const images = [
    { src: "images/outside.jpg", caption: "Restaurant Outside" },
    { src: "images/meal1.jfif", caption: "Beef Stew & Pap" },
    { src: "images/drink1.jfif", caption: "Coffee & Cakes" }
];

function openLightbox(src, caption) {
    currentIndex = images.findIndex(img => img.src === src);

    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-caption").textContent = caption;
    document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
    currentIndex = (currentIndex + direction + images.length) % images.length;

    document.getElementById("lightbox-img").src = images[currentIndex].src;
    document.getElementById("lightbox-caption").textContent = images[currentIndex].caption;
}

/* ------------------ MOBILE MENU ---------------------- */

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

/* ------------------ DATE & TIME ---------------------- */

function updateDateTime() {
    const dt = new Date().toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("datetime").textContent = `Current Date & Time: ${dt}`;
}

setInterval(updateDateTime, 1000);
updateDateTime();

/* ------------------ AJAX NEWSLETTER ---------------------- */

document.getElementById("newsletterForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = e.target.email.value;

    fetch("server/newsletter.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `email=${email}`
    })
        .then(res => res.text())
        .then(msg => {
            document.getElementById("newsletterMsg").textContent = msg;
        });
});

