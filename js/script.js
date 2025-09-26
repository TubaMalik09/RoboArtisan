document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const authButtons = document.querySelector('.auth-buttons');
    const dropdown = document.querySelector('.navbar .nav-links .dropdown');
    const dropbtn = document.querySelector('.navbar .nav-links .dropdown .dropbtn');

    // --- Mobile Menu Toggle (for the hamburger icon) ---
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active'); // Toggle menu icon animation
            navLinks.classList.toggle('active'); // Show/hide navigation links

            if (authButtons) {
                authButtons.classList.toggle('active'); // Show/hide auth buttons

                // Dynamically set authButtons position based on navLinks height
                if (navLinks.classList.contains('active')) {
                    // Use a small timeout to ensure navLinks has rendered its full height
                    // after the 'active' class is applied.
                    setTimeout(() => {
                        // Calculate the top position for authButtons.
                        // It's the top offset of navLinks relative to its parent,
                        // plus the full scrollable height of navLinks, plus a small margin (20px).
                        const authButtonsTopOffset = navLinks.offsetTop + navLinks.scrollHeight + 20;
                        // Set a CSS custom property (variable) on authButtons for its top position
                        authButtons.style.setProperty('--auth-buttons-top-offset', `${authButtonsTopOffset}px`);
                    }, 50);
                } else {
                    // Remove the custom property when the menu is closed to reset positioning
                    authButtons.style.removeProperty('--auth-buttons-top-offset');
                    // Also ensure dropdown is closed if the main mobile menu closes
                    if (dropdown && dropdown.classList.contains('active')) {
                        dropdown.classList.remove('active');
                    }
                }
            }
            // Close dropdown if mobile menu is closed by clicking the toggle
            if (!navLinks.classList.contains('active') && dropdown && dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            }
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default jump behavior

            const targetId = this.getAttribute('href');
            if (targetId === '#') return; // Skip if href is just '#'

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed navbar height
                    behavior: 'smooth'
                });

                // Close mobile menu if it's open after clicking an anchor link
                if (window.innerWidth <= 992 && menuToggle.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    if (authButtons) {
                        authButtons.classList.remove('active');
                        authButtons.style.removeProperty('--auth-buttons-top-offset'); // Reset
                    }
                    if (dropdown && dropdown.classList.contains('active')) {
                        dropdown.classList.remove('active');
                    }
                }
            }
        });
    });

    // --- Handle Dropdown Click (for both Desktop & Mobile) ---
    if (dropdown && dropbtn) {
        dropbtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior for the dropdown button

            // Toggle the 'active' class on the dropdown parent element
            dropdown.classList.toggle('active');

            // If on mobile and nav menu is open, recalculate auth buttons position
            // after the dropdown state might change the navLinks height
            if (window.innerWidth <= 992 && navLinks.classList.contains('active') && authButtons) {
                setTimeout(() => {
                    const authButtonsTopOffset = navLinks.offsetTop + navLinks.scrollHeight + 20;
                    authButtons.style.setProperty('--auth-buttons-top-offset', `${authButtonsTopOffset}px`);
                }, 50);
            }
        });

        // Close dropdown if clicking outside (for both desktop and mobile)
        document.addEventListener('click', (e) => {
            // Check if dropdown is active and the click is outside the dropdown itself,
            // not on the dropbtn, and not on the main mobile menu toggle.
            if (dropdown.classList.contains('active') &&
                !dropdown.contains(e.target) &&
                !dropbtn.contains(e.target) &&
                (!menuToggle || !menuToggle.contains(e.target))
            ) {
                dropdown.classList.remove('active');

                // If on mobile and nav menu is open, recalculate auth buttons position
                // after the dropdown closes
                if (window.innerWidth <= 992 && navLinks.classList.contains('active') && authButtons) {
                    setTimeout(() => {
                        const authButtonsTopOffset = navLinks.offsetTop + navLinks.scrollHeight + 20;
                        authButtons.style.setProperty('--auth-buttons-top-offset', `${authButtonsTopOffset}px`);
                    }, 50);
                }
            }
        });
    }

    // --- Add Scroll Animation Class (if you have corresponding CSS for .animate) ---
    function animateOnScroll() {
        const elements = document.querySelectorAll('.feature-card, .testimonial-card, .preview-container, .category-card');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3; // When 70% of the element is visible

            if (elementPosition < screenPosition) {
                element.classList.add('animate');
            } else {
                // Optional: remove 'animate' class if element scrolls back out of view
                // element.classList.remove('animate');
            }
        });
    }

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on page load to animate elements already in view

    // --- Handle Window Resize ---
    // This function will reset mobile-specific classes when resizing to desktop.
    // This prevents layout issues if the menu is open when resizing from mobile to desktop.
    function handleResize() {
        if (window.innerWidth > 992) {
            // Reset mobile-specific classes
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            if (authButtons) {
                authButtons.classList.remove('active');
                authButtons.style.removeProperty('--auth-buttons-top-offset'); // Remove the dynamic property
            }
            // Always close dropdown on desktop resize to prevent lingering open state
            if (dropdown) {
                dropdown.classList.remove('active');
            }
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize(); // Call on load in case the window is already wide
});
 // Wait for the DOM to be fully loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Register ScrollTrigger plugin
            gsap.registerPlugin(ScrollTrigger);
            
            // Set default animation preferences
            gsap.defaults({
                opacity: 0,
                ease: "power2.out",
                duration: 1
            });
            
            // Hero section animation
            gsap.to('.hero-content', {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: '.hero',
                    start: "top center",
                    toggleActions: "play none none none"
                }
            });
            
            // Section headings animation
            gsap.to('.section-title', {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: '.section-title',
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
            
            // Features section animation
            gsap.to('.feature-card', {
                y: 0,
                opacity: 1,
                rotation: 0,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.features-grid',
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
            
            // Design preview section animation
            gsap.to('.preview-image', {
                x: 0,
                opacity: 1,
                duration: 1.2,
                scrollTrigger: {
                    trigger: '.preview-container',
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
            
            gsap.to('.preview-content', {
                x: 0,
                opacity: 1,
                duration: 1.2,
                scrollTrigger: {
                    trigger: '.preview-container',
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
            
            // Robot categories animation
            gsap.to('.category-card', {
                y: 0,
                opacity: 1,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: '.categories-grid',
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
            
            // Testimonials animation
            gsap.to('.testimonial-card', {
                y: 0,
                opacity: 1,
                scale: 1,
                stagger: 0.3,
                scrollTrigger: {
                    trigger: '.testimonial-grid',
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
            
            // Footer animation
            gsap.to('.footer-about', {
                x: 0,
                opacity: 1,
                scrollTrigger: {
                    trigger: '.footer-content',
                    start: "top 90%",
                    toggleActions: "play none none none"
                }
            });
            
            gsap.to('.footer-links', {
                x: 0,
                opacity: 1,
                scrollTrigger: {
                    trigger: '.footer-content',
                    start: "top 90%",
                    toggleActions: "play none none none"
                }
            });
            
            gsap.to('.footer-bottom', {
                y: 0,
                opacity: 1,
                scrollTrigger: {
                    trigger: '.footer-bottom',
                    start: "top 90%",
                    toggleActions: "play none none none"
                }
            });
        });
