  // Mobile menu toggle
        const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.querySelector('.nav-links');
        
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !mobileMenu.contains(e.target) ){
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
        
        // Add smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    mobileMenu.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            });
        });
        
        // Video background optimization
        window.addEventListener('load', () => {
            const video = document.getElementById('page-background-video');
            if (video) {
                // Mobile devices: lower video quality
                if (window.innerWidth < 768) {
                    // Placeholder for mobile video optimization
                }
            }
        });

        