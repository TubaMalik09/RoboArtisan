
    // Create stars
    function createStars() {
        const starsContainer = document.getElementById('neonStars');
        const starCount = 200;
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            // Random position
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            
            // Random size
            const size = Math.random() * 3;
            
            // Random delay for animation
            const delay = Math.random() * 4;
            
            star.style.left = `${left}%`;
            star.style.top = `${top}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDelay = `${delay}s`;
            
            starsContainer.appendChild(star);
        }
    }
    
    // Create particles
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random position
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            
            // Random size
            const size = Math.random() * 100 + 50;
            
            // Random delay for animation
            const delay = Math.random() * 15;
            
            // Random color
            const colors = ['var(--neon-blue)', 'var(--neon-purple)', 'var(--neon-pink)'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.left = `${left}%`;
            particle.style.top = `${top}%`;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
            
            particlesContainer.appendChild(particle);
        }
    }
    
    // Create shooting stars
    function createShootingStars() {
        const shootingStarsContainer = document.getElementById('shootingStars');
        const shootingStarCount = 5;
        
        for (let i = 0; i < shootingStarCount; i++) {
            const shootingStar = document.createElement('div');
            shootingStar.classList.add('shooting-star');
            
            // Random position
            const left = Math.random() * 20;
            const top = Math.random() * 20;
            
            // Random delay for animation
            const delay = Math.random() * 15;
            const duration = Math.random() * 5 + 5;
            
            // Random angle
            const angle = Math.random() * 90 - 45;
            
            shootingStar.style.left = `${left}%`;
            shootingStar.style.top = `${top}%`;
            shootingStar.style.animationDelay = `${delay}s`;
            shootingStar.style.animationDuration = `${duration}s`;
            shootingStar.style.transform = `rotate(${angle}deg)`;
            
            shootingStarsContainer.appendChild(shootingStar);
        }
    }

    // Check password strength
    function checkPasswordStrength(password) {
        let strength = 0;
        const meter = document.getElementById('passwordStrengthMeter');
        const text = document.getElementById('passwordStrengthText');
        
        if (password.length >= 8) strength += 20;
        if (password.match(/[a-z]+/)) strength += 20;
        if (password.match(/[A-Z]+/)) strength += 20;
        if (password.match(/[0-9]+/)) strength += 20;
        if (password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/)) strength += 20;
        
        meter.style.width = strength + '%';
        
        if (strength < 40) {
            meter.style.background = '#ff4757';
            text.textContent = 'Weak password';
            text.style.color = '#ff4757';
        } else if (strength < 80) {
            meter.style.background = '#ffa502';
            text.textContent = 'Medium password';
            text.style.color = '#ffa502';
        } else {
            meter.style.background = '#2ed573';
            text.textContent = 'Strong password';
            text.style.color = '#2ed573';
        }
    }
    
    // Initialize the background when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        createStars();
        createParticles();
        createShootingStars();
        
        // Signup Form Elements
        const signupForm = document.getElementById('signupForm');
        const fullNameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const fullNameError = document.getElementById('fullNameError');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        const confirmPasswordError = document.getElementById('confirmPasswordError');
        const togglePassword = document.getElementById('togglePassword');
        const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

        // Toggle Password Visibility
        if (togglePassword) {
            togglePassword.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                this.classList.toggle('fa-eye');
                this.classList.toggle('fa-eye-slash');
            });
        }

        if (toggleConfirmPassword) {
            toggleConfirmPassword.addEventListener('click', function() {
                const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                confirmPasswordInput.setAttribute('type', type);
                this.classList.toggle('fa-eye');
                this.classList.toggle('fa-eye-slash');
            });
        }

        // Check password strength on input
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                checkPasswordStrength(this.value);
                clearError(passwordInput, passwordError);
            });
        }

        // Clear error when user starts typing
        if (fullNameInput) {
            fullNameInput.addEventListener('input', function() {
                clearError(fullNameInput, fullNameError);
            });
        }

        if (emailInput) {
            emailInput.addEventListener('input', function() {
                clearError(emailInput, emailError);
            });
        }

        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', function() {
                clearError(confirmPasswordInput, confirmPasswordError);
            });
        }

        // Form Submission Handler
        if (signupForm) {
            signupForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validate the form
                if (validateForm()) {
                    const email = emailInput.value.trim();
                    if (isEmailRegistered(email)) {
                        Swal.fire({
                            title: 'Already Registered!',
                            text: 'This email is already registered. Please use a different email.',
                            icon: 'info',
                            iconColor: '#00bcd4',
                            confirmButtonText: 'OK',
                            confirmButtonColor: '#00bcd4',
                            background: '#1a1a2e',
                            color: '#ffffff',
                            showClass: {
                                popup: 'animate__animated animate__fadeInDown'
                            },
                            hideClass: {
                                popup: 'animate__animated animate__fadeOutUp'
                            }
                        });
                        return;
                    }

                    // Get the submit button
                    const submitBtn = signupForm.querySelector('button[type="submit"]');
                    // Save original button text
                    const originalText = submitBtn.innerHTML;
                    // Show loading state
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
                    submitBtn.disabled = true;
                    
                    // Simulate API call
                    setTimeout(() => {
                        const userData = {
                            fullName: fullNameInput.value.trim(),
                            email: email,
                            password: passwordInput.value // In a real app, you would hash this
                        };
                        saveUser(userData);

                        // On successful signup, show SweetAlert
                        Swal.fire({
                            title: 'Account Created!',
                            text: 'Welcome to Robo-Artisan. Your account has been successfully created.',
                            icon: 'success',
                            iconColor: '#00bcd4',
                            confirmButtonText: 'Continue to Dashboard',
                            confirmButtonColor: '#00bcd4',
                            background: '#1a1a2e',
                            color: '#ffffff',
                            timer: 3000,
                            timerProgressBar: true,
                            showClass: {
                                popup: 'animate__animated animate__fadeInDown'
                            },
                            hideClass: {
                                popup: 'animate__animated animate__fadeOutUp'
                            }
                        }).then((result) => {
                            // Redirect to dashboard page
                            window.location.href = 'index.html';
                        });
                        
                        // Reset button (in case redirect fails)
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                }
            });
        }

        // Form Validation Function
        function validateForm() {
            let isValid = true;
            
            // Full Name Validation
            if (!fullNameInput.value.trim()) {
                showError(fullNameInput, fullNameError, 'Full name is required');
                isValid = false;
            } else if (fullNameInput.value.trim().length < 3) {
                showError(fullNameInput, fullNameError, 'Full name must be at least 3 characters');
                isValid = false;
            }
            
            // Email Validation
            if (!emailInput.value.trim()) {
                showError(emailInput, emailError, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailInput.value.trim())) {
                showError(emailInput, emailError, 'Please enter a valid email');
                isValid = false;
            }
            
            // Password Validation
            if (!passwordInput.value) {
                showError(passwordInput, passwordError, 'Password is required');
                isValid = false;
            } else if (passwordInput.value.length < 8) {
                showError(passwordInput, passwordError, 'Password must be at least 8 characters');
                isValid = false;
            }
            
            // Confirm Password Validation
            if (!confirmPasswordInput.value) {
                showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
                isValid = false;
            } else if (passwordInput.value !== confirmPasswordInput.value) {
                showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
                isValid = false;
            }
            
            // Terms Agreement Validation
            const termsCheckbox = document.getElementById('terms');
            if (!termsCheckbox.checked) {
                Swal.fire({
                    title: 'Terms Required',
                    text: 'You must agree to the Terms and Conditions to create an account',
                    icon: 'warning',
                    iconColor: '#ffa502',
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#00bcd4',
                    background: '#1a1a2e',
                    color: '#ffffff'
                });
                isValid = false;
            }
            
            return isValid;
        }

        // Helper: Validate email format
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        // Helper: Show error message
        function showError(input, errorElement, message) {
            errorElement.textContent = message;
            input.classList.add('input-error');
            input.focus();
        }

        // Helper: Clear error message
        function clearError(input, errorElement) {
            errorElement.textContent = '';
            input.classList.remove('input-error');
        }

        // --- Local Storage Functions ---

        // Helper: Check if email is already in local storage
        function isEmailRegistered(email) {
            const users = getUsers();
            return users.some(user => user.email === email);
        }

        // Helper: Retrieve all users from local storage
        function getUsers() {
            const usersJSON = localStorage.getItem('users');
            return usersJSON ? JSON.parse(usersJSON) : [];
        }

        // Helper: Save a new user to local storage
        function saveUser(userData) {
            const users = getUsers();
            users.push(userData);
            localStorage.setItem('users', JSON.stringify(users));
        }
    });
