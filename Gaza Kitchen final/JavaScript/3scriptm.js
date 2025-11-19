// --- 1. Navbar Toggle for Mobile-Friendliness (2.1: Simple DOM Manipulation) ---
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// --- 2. Lightbox Gallery Implementation (2.1: Gallery with a lightbox) ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
// Get all list items that represent a menu item
const menuItems = document.querySelectorAll('.menu-list li');
// Array to store image sources and alt text
let imageSources = [];
let imageCaptions = [];
let currentImageIndex = 0;

// Populate the imageSources and imageCaptions arrays from the HTML on load
menuItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const nameSpan = item.querySelector('.item-info span:first-child');
    const priceSpan = item.querySelector('.item-info .price');

    imageSources.push(img.src);
    // Use the name and price for a descriptive caption
    imageCaptions.push(`${nameSpan.textContent} - ${priceSpan.textContent}`);
});

/**
 * Opens the lightbox and displays the selected image.
 * @param {number} index - The index of the clicked menu item.
 */
window.openLightbox = function(index) {
    currentImageIndex = index;
    lightboxImg.src = imageSources[currentImageIndex];
    lightboxImg.alt = menuItems[currentImageIndex].querySelector('img').alt; // Use the original alt text
    lightboxCaption.textContent = imageCaptions[currentImageIndex];
    lightbox.style.display = 'flex'; // Show the lightbox
    document.body.style.overflow = 'hidden'; // Prevent scrolling the main page
}

/**
 * Closes the lightbox.
 */
window.closeLightbox = function() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

/**
 * Changes the image displayed in the lightbox.
 * @param {number} step - -1 for previous, 1 for next.
 */
window.changeImage = function(step) {
    currentImageIndex += step;
    
    // Loop back to the start/end if navigating past the boundary
    if (currentImageIndex < 0) {
        currentImageIndex = imageSources.length - 1;
    } else if (currentImageIndex >= imageSources.length) {
        currentImageIndex = 0;
    }

    // Update the image and caption (2.1: Advanced DOM Manipulation)
    lightboxImg.src = imageSources[currentImageIndex];
    lightboxImg.alt = menuItems[currentImageIndex].querySelector('img').alt;
    lightboxCaption.textContent = imageCaptions[currentImageIndex];
}

// Close lightbox when clicking outside the content (optional enhancement)
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});


// --- 3. Dynamic Date and Time (2.2: Dynamic Content) ---
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
    };
    document.getElementById('datetime').textContent = now.toLocaleTimeString('en-US', options);
}

// Update immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);