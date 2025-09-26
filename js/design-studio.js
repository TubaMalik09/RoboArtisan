document.addEventListener('DOMContentLoaded', () => {

    const partsList = document.querySelector('.parts-list');
    const robotPreview = document.getElementById('robot-preview');
    const totalWeightSpan = document.getElementById('total-weight');
    const totalPowerSpan = document.getElementById('total-power');
    const resetBtn = document.getElementById('reset-btn');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const searchInput = document.querySelector('.search-box input');
    
    // Store the currently selected parts
    const currentParts = {
        head: null,
        torso: null,
         arm_left: null, // New
    arm_right: null, // New
    leg_left: null, // New
    leg_right: null, // New
        accessory: null
    };

    // --- Core Functions ---
    // Update the stats display
    function updateStats() {
        let totalWeight = 0;
        let totalPower = 0;

        for (const partType in currentParts) {
            if (currentParts[partType]) {
                totalWeight += parseFloat(currentParts[partType].dataset.weight);
                totalPower += parseFloat(currentParts[partType].dataset.power);
            }
        }
        totalWeightSpan.textContent = `${totalWeight.toFixed(1)} kg`;
        totalPowerSpan.textContent = `${totalPower.toFixed(1)} W`;
    }

    // Function to add a part to the canvas
    function addPartToCanvas(partData) {
        const { src, partType, weight, power } = partData;

        // Remove existing part of the same type
        const existingPart = robotPreview.querySelector(`.robot-part[data-part-type="${partType}"]`);
        if (existingPart) {
            existingPart.remove();
            currentParts[partType] = null;
        }

        const newPart = document.createElement('img');
        newPart.src = src;
        newPart.classList.add('robot-part', `part-${partType}`);
        newPart.dataset.partType = partType;
        newPart.dataset.weight = weight;
        newPart.dataset.power = power;

        robotPreview.appendChild(newPart);
        currentParts[partType] = newPart;
        updateStats();
    }
    
    // Handle drag start
    partsList.addEventListener('dragstart', (e) => {
        const partItem = e.target.closest('.part-item');
        if (partItem) {
            const partData = {
                src: partItem.dataset.src,
                partType: partItem.dataset.partType,
                weight: partItem.dataset.weight,
                power: partItem.dataset.power
            };
            e.dataTransfer.setData('application/json', JSON.stringify(partData));
            e.dataTransfer.effectAllowed = 'copy';
        }
    });

    // Handle drag over
    robotPreview.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    });

    // Handle drop
    robotPreview.addEventListener('drop', (e) => {
        e.preventDefault();
        try {
            const partData = JSON.parse(e.dataTransfer.getData('application/json'));
            addPartToCanvas(partData);
        } catch (error) {
            console.error("Invalid data dropped:", error);
        }
    });

    // Handle double-click
    partsList.addEventListener('dblclick', (e) => {
        const partItem = e.target.closest('.part-item');
        if (partItem) {
            const partData = {
                src: partItem.dataset.src,
                partType: partItem.dataset.partType,
                weight: partItem.dataset.weight,
                power: partItem.dataset.power
            };
            addPartToCanvas(partData);
        }
    });
    
    // Handle reset button
    resetBtn.addEventListener('click', () => {
        const robotParts = robotPreview.querySelectorAll('.robot-part');
        robotParts.forEach(part => part.remove());
        for (const partType in currentParts) {
            currentParts[partType] = null;
        }
        updateStats();
    });

    // --- Filter and Search Functionality ---
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            const allParts = document.querySelectorAll('.parts-list .part-item');

            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            allParts.forEach(part => {
                const partCategory = part.dataset.category;
                if (category === 'all' || partCategory === category) {
                    part.style.display = 'flex';
                } else {
                    part.style.display = 'none';
                }
            });
        });
    });

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const allParts = document.querySelectorAll('.parts-list .part-item');
        
        allParts.forEach(part => {
            const partName = part.querySelector('h4').textContent.toLowerCase();
            const partDescription = part.querySelector('p').textContent.toLowerCase();
            if (partName.includes(searchTerm) || partDescription.includes(searchTerm)) {
                part.style.display = 'flex';
            } else {
                part.style.display = 'none';
            }
        });
    });

    // --- AI Chat Functionality ---
    const chatContainer = document.querySelector('.ai-chat-container');
    const inputField = document.getElementById('ai-input-field');
    const sendBtn = document.getElementById('ai-send-btn');
    const aiStatus = document.querySelector('.ai-status');

    function displayMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('ai-message');
        if (sender === 'user') {
            messageDiv.classList.add('user-message');
        }
        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('message-bubble');
        bubbleDiv.textContent = text;
        messageDiv.appendChild(bubbleDiv);
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        return messageDiv;
    }

    function getLanguage(message) {
        const romanKeywords = ['kesy ho', 'kese ho', 'tum kon ho', 'shukriya', 'yeh website kia hai', 'kaise kam karega', 'drag kro', 'kitne parts hain', 'robot bna do', 'insan jesa robot'];
        const lowerCaseMessage = message.toLowerCase();
        for (let keyword of romanKeywords) {
            if (lowerCaseMessage.includes(keyword)) {
                return 'roman';
            }
        }
        return 'english';
    }

    function getReply(message) {
        const lowerCaseMessage = message.toLowerCase();
        const lang = getLanguage(lowerCaseMessage);

        const englishReplies = {
            greetings: 'Hi there! How can I help you design the perfect robotic companion?',
            wellbeing: 'I am an AI, designed to help you. I am working perfectly! How are you today?',
            identity: 'I am the Robo-Artisan AI assistant, here to guide you through your robot design process.',
            thanks: 'You\'re welcome! I\'m happy to help.',
            basicIdea: 'Robo-Artisan is a unique web platform where you can design your own custom robots using a simple drag-and-drop interface. Our main purpose is to make robot creation fun and accessible for everyone, whether you are a hobbyist or a professional.',
            howToUse: 'You can drag and drop parts from the left "Parts Library" onto the canvas to create your robot. You can also customize them with the controls below the canvas.',
            dragDrop: 'Yes! Simply click and hold a part from the library and drag it onto the "Your Design" area in the middle.',
            partsInfo: 'We have several categories: Heads, Torsos, Arms, Legs, and Accessories. You can select them using the category buttons above the parts list.',
            designRobot: 'Sure! Tell me what kind of robot you want to build (e.g., a drone, a car, a humanoid) and I can suggest parts.',
            humanoid: 'For a humanoid robot, I recommend a "Basic Torso," "Basic Arms," and "All-Terrain Legs" to start with. You can find these in the Parts Library.',
            drone: 'To build a drone, you will need a lightweight chassis (torso) and powerful propulsion systems. Check the "Accessories" for suitable parts.',
            export: 'Once your design is complete, click the "Export" button below the canvas to save it as an image or a 3D model.',
            default: 'Sorry, I am still learning. Please ask me about robot design or how to use the website. For example, "How do I add a part?"'
        };

        const romanReplies = {
            greetings: 'Assalam-o-Alaikum! Main aap ki robot design main kaise madad kar sakta hoon?',
            wellbeing: 'Main aik AI hoon jo aap ki madad ke liye banaya gaya hai. Main theek kaam kar raha hoon! Aap kaise hain?',
            identity: 'Main Robo-Artisan ka AI assistant hoon, jo aap ko aap ka robot design karne main guide karne ke liye hai.',
            thanks: 'Khush Amdeed! Main aap ki madad kar ke khush hoon.',
            basicIdea: 'Robo-Artisan aik anokha web platform hai jahan aap aik simple drag-and-drop interface ke zariye apne custom robots design kar sakte hain. Hamara maqsad robot banana sab ke liye asaan aur mazedar banana hai, chahe aap aik hobbyist hon ya professional.',
            howToUse: 'Aap "Parts Library" se parts ko canvas par drag aur drop kar ke apna robot bana sakte hain. Aap unhein canvas ke neeche diye gaye controls se customize bhi kar sakte hain.',
            dragDrop: 'Jee! Sirf library se aik part par click aur hold karen aur use beech wale "Your Design" area par drag kar dein.',
            partsInfo: 'Hamare paas kai categories hain: Heads, Torsos, Arms, Legs, aur Accessories. Aap unhein parts list ke oopar diye gaye category buttons se select kar sakte hain.',
            designRobot: 'Jee zaroor! Batayen aap kis tarah ka robot banana chahte hain (maslan, aik drone, aik car, ya aik insaan jesa robot) aur main aap ko parts suggest kar sakta hoon.',
            humanoid: 'Aik insaan jese robot ke liye, main shuruat main "Basic Torso," "Basic Arms," aur "All-Terrain Legs" suggest karunga. Ye aap ko Parts Library main mil jayenge.',
            drone: 'Drone banane ke liye, aap ko aik halki phulki chassis (torso) aur taqatwar propulsion systems ki zaroorat hogi. "Accessories" main munasib parts check karen.',
            export: 'Jab aap ka design complete ho jaye, canvas ke neeche diye gaye "Export" button par click kar ke use image ya 3D model ke taur par save kar sakte hain.',
            default: 'Maazrat, main abhi seekh raha hoon. Barah-e-meherbani robot design ya website ke use ke bare main poochain. Maslan, "Main aik part kaise add karun?"'
        };

        const replies = lang === 'roman' ? romanReplies : englishReplies;

        if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi') || lowerCaseMessage.includes('salam')) {
            return replies.greetings;
        } else if (lowerCaseMessage.includes('kesy ho') || lowerCaseMessage.includes('kese ho') || lowerCaseMessage.includes('how are you')) {
            return replies.wellbeing;
        } else if (lowerCaseMessage.includes('tum kon ho') || lowerCaseMessage.includes('who are you')) {
            return replies.identity;
        } else if (lowerCaseMessage.includes('thank you') || lowerCaseMessage.includes('shukriya')) {
            return replies.thanks;
        } else if (lowerCaseMessage.includes('basic idea') || lowerCaseMessage.includes('yeh website kia hai') || lowerCaseMessage.includes('purpose kia hai') || lowerCaseMessage.includes('ye use kia h') || lowerCaseMessage.includes('what is this website')) {
            return replies.basicIdea;
        } else if (lowerCaseMessage.includes('ye work kesy kry ga') || lowerCaseMessage.includes('kaise kam karega') || lowerCaseMessage.includes('how to use')) {
            return replies.howToUse;
        } else if (lowerCaseMessage.includes('drag and drop') || lowerCaseMessage.includes('drag kro')) {
            return replies.dragDrop;
        } else if (lowerCaseMessage.includes('kitne parts hain') || lowerCaseMessage.includes('parts categories')) {
            return replies.partsInfo;
        } else if (lowerCaseMessage.includes('robot bna do') || lowerCaseMessage.includes('design a robot')) {
            return replies.designRobot;
        } else if (lowerCaseMessage.includes('humanoid robot') || lowerCaseMessage.includes('insan jesa robot')) {
            return replies.humanoid;
        } else if (lowerCaseMessage.includes('drone') || lowerCaseMessage.includes('flying robot')) {
            return replies.drone;
        } else if (lowerCaseMessage.includes('export') || lowerCaseMessage.includes('download')) {
            return replies.export;
        } else {
            return replies.default;
        }
    }

    sendBtn.addEventListener('click', () => {
        const userMessage = inputField.value.trim();
        if (userMessage === '') return;

        displayMessage(userMessage, 'user');
        inputField.value = '';

        aiStatus.innerHTML = '<span class="status-indicator"></span> Typing...';
        setTimeout(() => {
            const reply = getReply(userMessage);
            displayMessage(reply, 'ai');
            aiStatus.innerHTML = '<span class="status-indicator"></span> Online';
        }, 500);
    });

    inputField.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            sendBtn.click();
        }
    });

    // --- Nav Bar Toggle Functionality ---
    const navToggleBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const authButtons = document.querySelector('.auth-buttons'); 

    if (navToggleBtn && navLinks) {
        navToggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (authButtons) {
                authButtons.classList.toggle('active'); 
            }
        });
    }
});

 // Scroll animation observer
    document.addEventListener('DOMContentLoaded', function() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        // Create intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    // Unobserve after animation to prevent retriggering
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // Trigger when 15% of element is visible
            rootMargin: '0px 0px -50px 0px' // Adjust trigger point slightly upward
        });
        
        // Observe all animated elements
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    });