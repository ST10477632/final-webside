/**
 * UNIFIED JAVASCRIPT FILE - Handles shared functionality and page-specific features.
 * Features: Navbar Toggle, Dynamic Content (Date/Time 2.2), Lightbox Gallery (2.1).
 */

// --- 1. Navbar Toggle (Shared) ---
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});


// --- 2. Dynamic Date and Time (2.2) (Shared) ---
function updateDateTime() {
    const datetimeElement = document.getElementById('datetime');
    if (datetimeElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true 
        };
        datetimeElement.textContent = now.toLocaleTimeString('en-US', options);
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);


// --- 3. Lightbox Gallery Implementation (2.1: Gallery Page Feature) ---

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const galleryItems = document.querySelectorAll('.gallery-item img');

let currentImageIndex = 0;
let imageDetails = []; 

if (lightbox && galleryItems.length > 0) {
    // Populate the imageDetails array from the HTML on load
    galleryItems.forEach((img) => {
        imageDetails.push({
            src: img.src,
            alt: img.alt 
        });
    });

    /**
     * Opens the lightbox and displays the selected image.
     */
    window.openLightbox = function(index) {
        currentImageIndex = index;
        lightboxImg.src = imageDetails[currentImageIndex].src;
        lightboxImg.alt = imageDetails[currentImageIndex].alt;
        lightboxCaption.textContent = imageDetails[currentImageIndex].alt;
        lightbox.style.display = 'flex'; 
        document.body.style.overflow = 'hidden'; 
    }

    /**
     * Closes the lightbox.
     */
    window.closeLightbox = function() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; 
    }

    /**
     * Changes the image displayed in the lightbox. (FIXED BROWSING LOGIC)
     */
    window.changeImage = function(step) {
        currentImageIndex += step;
        
        // Loop back to the start/end
        if (currentImageIndex < 0) {
            currentImageIndex = imageDetails.length - 1;
        } else if (currentImageIndex >= imageDetails.length) {
            currentImageIndex = 0;
        }

        // Update the image and caption
        lightboxImg.src = imageDetails[currentImageIndex].src;
        lightboxImg.alt = imageDetails[currentImageIndex].alt;
        lightboxCaption.textContent = imageDetails[currentImageIndex].alt;
    }

    // Close lightbox when clicking outside the content area
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// --- 4. Accordion Logic (If used on about.html) ---
window.toggleAccordion = function(header) {
    // ... (Accordion logic is omitted here but would typically be in this file) ...
}