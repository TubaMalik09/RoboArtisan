 document.querySelector('.scroll-link').addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - document.querySelector('.navbar').offsetHeight,
                    behavior: 'smooth'
                });
            }
        });

        // --- Demo Button Functionality ---
        const applyChangesBtn = document.getElementById('apply-changes-btn');
        const aiSuggestionBtn = document.getElementById('ai-suggestion-btn');
        const demoRobotIcon = document.getElementById('demo-robot-icon');
        const robotColorInput = document.getElementById('robot-color');
        const robotTypeSelect = document.getElementById('robot-type');
        const robotDescription = document.getElementById('robot-description');
        const demoMessage = document.getElementById('demo-message');

        function showDemoMessage(message, type = 'info') {
            demoMessage.textContent = message;
            demoMessage.className = 'demo-message ' + type; // Apply type class for styling (e.g., success, info, warning)
            demoMessage.style.display = 'block';
            setTimeout(() => {
                demoMessage.style.display = 'none';
            }, 3000); // Hide message after 3 seconds
        }

        // Event Listener for "Apply Changes (Demo)" button
        applyChangesBtn.addEventListener('click', () => {
            const selectedColor = robotColorInput.value;
            const selectedType = robotTypeSelect.value;

            // Change robot icon color
            demoRobotIcon.style.color = selectedColor;

            // Update robot description based on type
            let descriptionText = "";
            switch(selectedType) {
                case 'humanoid':
                    descriptionText = "A humanoid robot ready for interaction.";
                    demoRobotIcon.className = 'fas fa-robot fa-5x'; // Default robot icon
                    break;
                case 'quadruped':
                    descriptionText = "A four-legged robot, great for exploration.";
                    demoRobotIcon.className = 'fas fa-spider fa-5x'; // Example icon change
                    break;
                case 'drone':
                    descriptionText = "A flying drone, perfect for aerial tasks.";
                    demoRobotIcon.className = 'fas fa-drone fa-5x'; // Example icon change
                    break;
                default:
                    descriptionText = "Your awesome robot will appear here!";
                    demoRobotIcon.className = 'fas fa-robot fa-5x';
            }
            robotDescription.textContent = descriptionText;


            showDemoMessage('Changes applied successfully! Check out your customized robot.', 'success');
        });

        // Event Listener for "Generate AI Suggestion (Demo)" button
        aiSuggestionBtn.addEventListener('click', () => {
            const suggestions = [
                "AI suggests optimizing the locomotion system for better energy efficiency.",
                "AI recommends a lighter chassis material for increased agility.",
                "AI proposes adding an extra sensor array for enhanced environmental awareness.",
                "AI thinks a modular arm attachment would increase versatility for this model.",
                "AI suggests a more aerodynamic design to reduce drag for drone types."
            ];
            const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];

            // Simulate a slight visual change for AI suggestion (e.g., smaller icon)
            demoRobotIcon.style.transform = 'scale(0.9)';
            setTimeout(() => {
                demoRobotIcon.style.transform = 'scale(1)'; // Reset after a short delay
            }, 500);

            showDemoMessage('AI Suggestion: ' + randomSuggestion, 'info');
        });

        // Initialize icon color on load based on default input value
        demoRobotIcon.style.color = robotColorInput.value;
