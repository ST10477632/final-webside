// Initialize EmailJS
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); 
})();

// Handle form submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const type = document.getElementById('messageType').value;
    const message = document.getElementById('fullMessage').value;

    const messageBox = document.getElementById("form-submission-message");

    // Validation (simple)
    if (!name || !email || !type || !message) {
        messageBox.innerHTML = "Please fill in all fields.";
        messageBox.style.color = "red";
        return;
    }

    // Send Email
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        name: name,
        email: email,
        message_type: type,
        full_message: message
    })
    .then(
        function(response) {
            messageBox.innerHTML = "Your message has been sent successfully!";
            messageBox.style.color = "green";
            contactForm.reset();
        },
        function(error) {
            messageBox.innerHTML = "Failed to send message. Please try again.";
            messageBox.style.color = "red";
            console.error("EmailJS Error:", error);
        }
    );
});
