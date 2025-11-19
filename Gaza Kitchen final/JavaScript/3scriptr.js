// --- 1. Navbar Toggle ---
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// --- 2. Dynamic Date and Time (2.2) ---
function updateDateTime() {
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
    document.getElementById('datetime').textContent = now.toLocaleTimeString('en-US', options);
}

updateDateTime();
setInterval(updateDateTime, 1000);


// --- 3. Form Validation and AJAX Submission (4.1) ---
const form = document.getElementById('reservationForm');
const submissionMessage = document.getElementById('form-submission-message');

// Helper function to show/hide error messages
function displayError(field, message) {
    const errorElement = document.getElementById(`${field}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = message ? 'block' : 'none';
    }
}

// Client-Side Validation Logic (4.1)
function validateForm() {
    let isValid = true;
    submissionMessage.style.display = 'none';

    // Get form data
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const guests = parseInt(form.guests.value);

    // Name Validation
    if (name.length < 3) {
        displayError('name', 'Name must be at least 3 characters long.');
        isValid = false;
    } else {
        displayError('name', '');
    }

    // Email Validation (Simple check, browser handles format, but ensures it's not empty)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        displayError('email', 'Please enter a valid email address.');
        isValid = false;
    } else {
        displayError('email', '');
    }

    // Phone Validation (10 digits)
    if (!/^\d{10}$/.test(phone)) {
        displayError('phone', 'Phone number must be exactly 10 digits.');
        isValid = false;
    } else {
        displayError('phone', '');
    }

    // Guests Validation
    if (isNaN(guests) || guests < 1 || guests > 20) {
        displayError('guests', 'Guests must be between 1 and 20.');
        isValid = false;
    } else {
        displayError('guests', '');
    }

    // Date/Time Validation (Ensure they are not empty)
    if (!form.date.value) {
        displayError('date', 'Date is required.');
        isValid = false;
    } else {
        displayError('date', '');
    }

    if (!form.time.value) {
        displayError('time', 'Time is required.');
        isValid = false;
    } else {
        displayError('time', '');
    }

    return isValid;
}

// Event Listener for AJAX Form Submission
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the default form submission

    // Perform validation
    if (validateForm()) {
        // Validation Passed! Proceed with AJAX (Simulated)

        // Gather data (Optional, for logging)
        const formData = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            phone: form.phone.value.trim(),
            date: form.date.value,
            time: form.time.value,
            guests: form.guests.value,
            request: form.request.value.trim()
        };

        // --- AJAX Form Submission (Simulated as no backend endpoint exists) ---
        // Simulate a network request delay
        setTimeout(() => {
            // Simulate a successful response
            const success = true; // Change to 'false' to test the error message

            if (success) {
                submissionMessage.textContent = '✅ Success! Your reservation enquiry has been sent. We will contact you soon.';
                submissionMessage.className = 'submission-message success';
                form.reset(); // Clear the form on success
            } else {
                // Error Handling (4.1)
                submissionMessage.textContent = '❌ Submission failed. Please try again later.';
                submissionMessage.className = 'submission-message error';
            }
            submissionMessage.style.display = 'block';
        }, 1500); // 1.5 second delay
    } else {
        // Error Handling (4.1) - Validation failed (error messages are shown by validateForm)
        submissionMessage.textContent = '❌ Please correct the errors above before submitting.';
        submissionMessage.className = 'submission-message error';
        submissionMessage.style.display = 'block';
    }
});