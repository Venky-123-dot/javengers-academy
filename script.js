// Javengers Academy - Interactive JavaScript

// Global variables
let currentQuoteIndex = 0;
let currentSlideIndex = 0;
let currentSuccessStoryIndex = 0;
let captchaAnswer = 0;

// Superhero quotes array
const superheroQuotes = [
    "Assignments won't kill you… but the deadline might send Thanos.",
    "Don't just code for marks, code like you're saving the multiverse.",
    "Bug today, placement tomorrow.",
    "Behind every bug… is a legend about to be born.",
    "I can do this all night… debugging.",
    "With great code comes great responsibility.",
    "Sometimes you need to run before you can walk... your code.",
    "I am inevitable... said the compiler error.",
    "Perfectly balanced code, as all things should be.",
    "Whatever it takes to fix this bug."
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeLogin();
    initializeDashboard();
    generateCaptcha();
    startQuoteRotation();
    startSliderRotation();
    startSuccessStoryRotation();
});

// Login Page Functions
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    const refreshCaptcha = document.getElementById('refreshCaptcha');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (refreshCaptcha) {
        refreshCaptcha.addEventListener('click', generateCaptcha);
    }
}

function generateCaptcha() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operators = ['+', '-', '*'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    
    let question, answer;
    
    switch(operator) {
        case '+':
            question = `${num1} + ${num2} = ?`;
            answer = num1 + num2;
            break;
        case '-':
            question = `${num1} - ${num2} = ?`;
            answer = num1 - num2;
            break;
        case '*':
            question = `${num1} × ${num2} = ?`;
            answer = num1 * num2;
            break;
    }
    
    document.getElementById('captchaText').textContent = question;
    captchaAnswer = answer;
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const captchaInput = parseInt(document.getElementById('captchaInput').value);
    
    // Basic validation
    if (!username || !password) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }
    
    if (captchaInput !== captchaAnswer) {
        showNotification('Incorrect captcha answer!', 'error');
        generateCaptcha();
        document.getElementById('captchaInput').value = '';
        return;
    }
    
    // Simulate login success
    showNotification('Welcome to Javengers Academy!', 'success');
    
    setTimeout(() => {
        document.getElementById('loginPage').classList.remove('active');
        document.getElementById('dashboardPage').classList.add('active');
        
        // Update user name in dashboard
        document.querySelector('.user-name').textContent = `Welcome, ${username}!`;
    }, 1500);
}

// Quote rotation
function startQuoteRotation() {
    setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % superheroQuotes.length;
        const quoteElement = document.getElementById('rotatingQuote');
        if (quoteElement) {
            quoteElement.style.opacity = '0';
            setTimeout(() => {
                quoteElement.textContent = superheroQuotes[currentQuoteIndex];
                quoteElement.style.opacity = '1';
            }, 300);
        }
    }, 4000);
}

// Student slider
function startSliderRotation() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto rotation
    setInterval(() => {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        showSlide(currentSlideIndex);
    }, 3000);
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (dots[index]) {
        dots[index].classList.add('active');
    }
    
    currentSlideIndex = index;
}

// Dashboard Functions
function initializeDashboard() {
    const menuItems = document.querySelectorAll('.menu-item');
    const logoutBtn = document.getElementById('logoutBtn');
    const sendMessageBtn = document.getElementById('sendMessage');
    const chatInput = document.getElementById('chatInput');
    
    // Menu navigation
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const section = item.getAttribute('data-section');
            showSection(section);
            
            // Update active menu item
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    // Logout functionality
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Chat functionality
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    // Add click events to interactive buttons
    addButtonEvents();
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

function handleLogout() {
    showNotification('Logging out...', 'info');
    
    setTimeout(() => {
        document.getElementById('dashboardPage').classList.remove('active');
        document.getElementById('loginPage').classList.add('active');
        
        // Reset form
        document.getElementById('loginForm').reset();
        generateCaptcha();
    }, 1000);
}

// Success stories rotation
function startSuccessStoryRotation() {
    const stories = document.querySelectorAll('.success-story');
    
    setInterval(() => {
        currentSuccessStoryIndex = (currentSuccessStoryIndex + 1) % stories.length;
        
        stories.forEach(story => story.classList.remove('active'));
        if (stories[currentSuccessStoryIndex]) {
            stories[currentSuccessStoryIndex].classList.add('active');
        }
    }, 5000);
}

// Chat functionality
function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addChatMessage(aiResponse, 'ai');
    }, 1000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = sender === 'ai' ? '🤖' : '🦸‍♂️';
    const bgClass = sender === 'ai' ? 'ai-message' : 'user-message';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const responses = [
        "That's a great question! Let me help you with that coding challenge.",
        "I see you're working on something interesting. Here's what I suggest...",
        "Based on your query, I recommend checking out our Java course materials.",
        "That's a common issue many heroes face. Try debugging step by step.",
        "Excellent! You're thinking like a true Javenger. Keep up the good work!",
        "Remember, every superhero started as a beginner. You're doing great!",
        "That reminds me of a similar problem Tony Stark faced. Here's the solution...",
        "FRIDAY here! I've analyzed your code and found some optimization opportunities.",
        "Your coding skills are evolving! Soon you'll be ready for the advanced missions."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Interactive button events
function addButtonEvents() {
    // Assignment submit buttons
    document.querySelectorAll('.btn-submit').forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Assignment submitted successfully!', 'success');
        });
    });
    
    // Test start buttons
    document.querySelectorAll('.btn-start').forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Test started! Good luck, hero!', 'info');
        });
    });
    
    // Book read buttons
    document.querySelectorAll('.btn-read').forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Opening book in reader mode...', 'info');
        });
    });
    
    // Help cards
    document.querySelectorAll('.help-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            showNotification(`Opening ${title}...`, 'info');
        });
    });
    
    // Course cards
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            showNotification(`Accessing ${title} course...`, 'info');
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        padding: 1rem 1.5rem;
        color: white;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    `;
    
    // Add type-specific styling
    switch(type) {
        case 'success':
            notification.style.borderColor = '#2ed573';
            notification.style.background = 'rgba(46, 213, 115, 0.1)';
            break;
        case 'error':
            notification.style.borderColor = '#ff4757';
            notification.style.background = 'rgba(255, 71, 87, 0.1)';
            break;
        case 'info':
            notification.style.borderColor = '#00d4ff';
            notification.style.background = 'rgba(0, 212, 255, 0.1)';
            break;
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 3000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'info': return 'ℹ️';
        default: return 'ℹ️';
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-icon {
        font-size: 1.2rem;
    }
    
    .notification-message {
        font-weight: 500;
    }
`;
document.head.appendChild(style);

// Add hover effects and animations
document.addEventListener('DOMContentLoaded', function() {
    // Add pulse animation to important elements
    const pulseElements = document.querySelectorAll('.stat-card, .assignment-card.urgent');
    pulseElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.animation = 'pulse 0.6s ease-in-out';
        });
        
        element.addEventListener('animationend', () => {
            element.style.animation = '';
        });
    });
});

// Add pulse animation CSS
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(pulseStyle);

// Progress bar animations
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Call progress animation when courses section is shown
const coursesMenuItem = document.querySelector('[data-section="courses"]');
if (coursesMenuItem) {
    coursesMenuItem.addEventListener('click', () => {
        setTimeout(animateProgressBars, 300);
    });
}

// Add typing effect for quotes
function typeWriter(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Enhanced quote rotation with typing effect
function enhancedQuoteRotation() {
    const quoteElement = document.getElementById('rotatingQuote');
    if (!quoteElement) return;
    
    setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % superheroQuotes.length;
        quoteElement.style.opacity = '0';
        
        setTimeout(() => {
            typeWriter(quoteElement, superheroQuotes[currentQuoteIndex], 30);
            quoteElement.style.opacity = '1';
        }, 300);
    }, 6000);
}

// Initialize enhanced features
document.addEventListener('DOMContentLoaded', function() {
    // Replace basic quote rotation with enhanced version
    setTimeout(enhancedQuoteRotation, 1000);
});

console.log('🚀 Javengers Academy Portal Initialized! Ready to train heroes!');
