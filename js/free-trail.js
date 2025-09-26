// js/free-trial.js

document.addEventListener('DOMContentLoaded', function() {
    console.log('free-trial.js loaded and DOMContentLoaded event fired.');

    const signupForm = document.getElementById('signupForm');

    if (signupForm) {
        console.log('Signup form found. Attaching event listener.');
        signupForm.addEventListener('submit', async function(event) {
            event.preventDefault(); // Prevent default form submission

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const termsAccepted = document.getElementById('terms').checked;

            console.log('Form submitted. Name:', name, 'Email:', email);

            if (!termsAccepted) {
                console.log('Terms not accepted. Showing warning.');
                Swal.fire({
                    icon: 'warning',
                    title: 'Terms Not Accepted',
                    text: 'Please accept the Terms of Service and Privacy Policy to continue.',
                    confirmButtonColor: '#8ed0ff',
                    background: '#1a1a2e',
                    color: '#e0e0e0'
                });
                return;
            }

            // --- Frontend-only simulation for "already signed in" ---
            // In a real application, this check would happen on the backend against a database.
            let registeredUsers = [];
            try {
                registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
            } catch (e) {
                console.error("Error parsing registeredUsers from localStorage:", e);
                localStorage.removeItem('registeredUsers'); // Clear corrupted data
            }
            

            if (registeredUsers.some(user => user.email === email)) {
                console.log('User already signed up. Showing info alert.');
                Swal.fire({
                    icon: 'info',
                    title: 'Already Signed Up!',
                    text: 'It looks like you already have an account with this email. Please try logging in or use a different email.',
                    confirmButtonColor: '#8ed0ff',
                    background: '#1a1a2e',
                    color: '#e0e0e0'
                });
                return;
            }

            // --- Simulate successful registration and store in localStorage ---
            // In a real application, you would send this data to your backend API.
            // The backend would then save to a database and send the welcome email.
            const newUser = { name, email, password }; // Note: Password should be hashed on backend!
            registeredUsers.push(newUser);
            localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
            console.log('New user registered (simulated):', newUser);

            // Simulate API call delay for a more realistic feel
            await new Promise(resolve => setTimeout(resolve, 1000)); 

            console.log('Showing success alert.');
            Swal.fire({
                icon: 'success',
                title: 'Sign Up Successful!',
                html: `
                    <p style="color: #e0e0e0;">Welcome to Robo-Artisan, <strong>${name}</strong>!</p>
                    <p style="color: #e0e0e0;">Your free trial has started. Check your (simulated) email for a welcome message.</p>
                `,
                confirmButtonText: 'Start Designing!',
                confirmButtonColor: '#6a0dad',
                background: '#1a1a2e',
                color: '#e0e0e0',
                didClose: () => {
                    // Redirect to design studio or home page after alert closes
                    console.log('Alert closed. Redirecting to design-studio.html');
                    window.location.href = 'design-studio.html'; 
                }
            });

            signupForm.reset(); // Clear the form after successful submission
        });
    } else {
        console.log('Signup form not found. SweetAlert2 will not be triggered by form submission on this page.');
    }
});

// Note: The mobile menu toggle and smooth scroll logic from script.js 
// should remain in script.js or be combined carefully if you prefer one file.
// Ensure script.js is loaded before free-trial.js if free-trial.js depends on its initializations.
