document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- Helper Functions for Displaying Errors ---
    function showError(element, message, errorDiv) {
        element.classList.add('invalid');
        errorDiv.textContent = message;
        errorDiv.classList.add('active');
    }

    function clearError(element, errorDiv) {
        element.classList.remove('invalid');
        errorDiv.textContent = '';
        errorDiv.classList.remove('active');
    }

    // --- Individual Field Validation Functions ---

    function validateName() {
        const nameValue = nameInput.value.trim();
        if (nameValue === '') {
            showError(nameInput, 'Name is required.', nameError);
            return false;
        } else if (nameValue.length < 2) {
            showError(nameInput, 'Name must be at least 2 characters.', nameError);
            return false;
        } else {
            clearError(nameInput, nameError);
            return true;
        }
    }

    function validateEmail() {
        const emailValue = emailInput.value.trim();
        if (emailValue === '') {
            showError(emailInput, 'Email is required.', emailError);
            return false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, 'Please enter a valid email address.', emailError);
            return false;
        } else {
            clearError(emailInput, emailError);
            return true;
        }
    }

    function validateSubject() {
        const subjectValue = subjectInput.value.trim();
        // Subject is optional, but if filled, should meet min length
        if (subjectValue !== '' && subjectValue.length < 3) {
            showError(subjectInput, 'Subject must be at least 3 characters long, or leave blank.', subjectError);
            return false;
        } else {
            clearError(subjectInput, subjectError);
            return true;
        }
    }

    function validateMessage() {
        const messageValue = messageInput.value.trim();
        if (messageValue === '') {
            showError(messageInput, 'Message is required.', messageError);
            return false;
        } else if (messageValue.length < 10) { // Example: minimum 10 characters
            showError(messageInput, 'Message must be at least 10 characters.', messageError);
            return false;
        } else {
            clearError(messageInput, messageError);
            return true;
        }
    }

    // --- Event Listeners for Real-time Validation ---
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    subjectInput.addEventListener('input', validateSubject);
    messageInput.addEventListener('input', validateMessage);

    // Add 'blur' event for more immediate feedback when user leaves a field
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);


    // --- Form Submission Handler ---
    contactForm.addEventListener('submit', function(event) {
        // Prevent default form submission
        event.preventDefault();

        // Run all validation functions
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        // If all fields are valid, proceed with form submission (or AJAX)
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            alert('Form submitted successfully! (This is a demo. In a real app, data would be sent to a server.)');
            contactForm.reset(); // Clear the form after successful submission
            // In a real application, you would send the form data to your server here, e.g., using fetch API:
            /*
            fetch('/submit-contact-form', {
                method: 'POST',
                body: new FormData(contactForm)
            })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
                alert('Your message has been sent successfully!');
                contactForm.reset();
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('There was an error sending your message. Please try again later.');
            });
            */
        } else {
            // If validation fails, alert the user and optionally scroll to the first error
            alert('Please correct the errors in the form before submitting.');
            // Optional: Find the first invalid field and scroll to it
            const firstInvalidField = document.querySelector('.contact-form input.invalid, .contact-form textarea.invalid');
            if (firstInvalidField) {
                firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstInvalidField.focus(); // Focus on the first invalid field
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
});