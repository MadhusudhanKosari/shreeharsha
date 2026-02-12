document.addEventListener('DOMContentLoaded', function() {
    // ========== LOGIN SYSTEM ==========
    const loginPage = document.getElementById('loginPage');
    const mainPage = document.getElementById('mainPage');
    const loginBtn = document.getElementById('loginBtn');
    const passwordInput = document.getElementById('passwordInput');
    const loginError = document.getElementById('loginError');
    const mainContent = document.getElementById('mainContent');
    const birthdayPopup = document.getElementById('birthdayPopup');
    const closePopup = document.getElementById('closePopup');
    const popupBtn = document.getElementById('popupBtn');

    // Demo login - "chinnu"
    loginBtn.addEventListener('click', function() {
        const enteredName = passwordInput.value.trim().toLowerCase();
        
        if (enteredName === 'venky') {
            // Successful login
            loginPage.classList.remove('active');
            mainPage.classList.add('active');
            
            // Show popup automatically
            birthdayPopup.style.display = 'flex';
            mainContent.classList.add('hidden');
        } else {
            // Wrong name
            loginError.classList.remove('hidden');
            passwordInput.style.borderColor = '#ff6b6b';
        }
    });

    // Enter key also works
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loginBtn.click();
        }
    });

    // ========== POPUP HANDLING ==========
    function closePopupAndShowContent() {
        birthdayPopup.style.display = 'none';
        mainContent.classList.remove('hidden');
    }

    closePopup.addEventListener('click', closePopupAndShowContent);
    popupBtn.addEventListener('click', closePopupAndShowContent);

    // ========== SURPRISE BUTTON - SHOW MAGICAL CAKE ==========
    const surpriseRevealBtn = document.getElementById('surpriseRevealBtn');
    const magicalCakeSection = document.getElementById('magicalCakeSection');
    const fireworksPage = document.getElementById('fireworksPage');
    const envelopeSection = document.getElementById('envelopeSection');

    surpriseRevealBtn.addEventListener('click', function() {
        // Hide surprise button section? Keep it but show cake below
        magicalCakeSection.classList.remove('hidden');
        // Scroll to cake smoothly
        magicalCakeSection.scrollIntoView({ behavior: 'smooth' });
        
        // Add some sparkle effect
        createSparkles();
    });

    // Sparkle effect helper
    function createSparkles() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'fixed';
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.top = Math.random() * 100 + '%';
                sparkle.style.fontSize = (Math.random() * 20 + 20) + 'px';
                sparkle.style.opacity = Math.random();
                sparkle.style.zIndex = '9999';
                sparkle.style.animation = 'float 1s ease-out';
                document.body.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 100);
        }
    }

    // ========== BEGIN WISH BUTTON - SHOW FIREWORKS ==========
    const beginWishBtn = document.getElementById('beginWishBtn');
    
    beginWishBtn.addEventListener('click', function() {
        // Hide cake section, show fireworks page
        magicalCakeSection.classList.add('hidden');
        fireworksPage.classList.remove('hidden');
        
        // Start fireworks
        startFireworks();
        
        // Scroll to fireworks
        fireworksPage.scrollIntoView({ behavior: 'smooth' });
    });

    // ========== FIREWORKS CANVAS ==========
    const canvas = document.getElementById('fireworksCanvas');
    let ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrame;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6; // Upper 60% of screen
        const colors = ['#ff4d6d', '#ff8cae', '#ffb3c6', '#ffd966', '#b5e6c3', '#c084fc'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        for (let i = 0; i < 50; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 2;
            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: Math.random() * 3 + 2,
                color: color,
                alpha: 1,
                life: 1,
                decay: Math.random() * 0.015 + 0.01
            });
        }
    }

    function animateFireworks() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05; // gravity
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.life -= p.decay;
            p.alpha = p.life;
            
            if (p.life <= 0 || p.y > canvas.height || p.x < 0 || p.x > canvas.width) {
                particles.splice(i, 1);
                continue;
            }
            
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        }
        
        // Randomly create new fireworks
        if (fireworksPage.classList.contains('hidden') === false) {
            if (Math.random() < 0.1) {
                createFirework();
            }
        }
        
        animationFrame = requestAnimationFrame(animateFireworks);
    }

    function startFireworks() {
        // Clear existing particles and start fresh
        particles = [];
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animateFireworks();
        
        // Create initial burst
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createFirework(), i * 200);
        }
    }

    function stopFireworks() {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
        particles = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    // ========== CELEBRATE OUR LOVE BUTTON - SHOW ENVELOPE ==========
    const celebrateLoveBtn = document.getElementById('celebrateLoveBtn');
    
    celebrateLoveBtn.addEventListener('click', function() {
        // Stop fireworks, hide fireworks page, show envelope
        stopFireworks();
        fireworksPage.classList.add('hidden');
        envelopeSection.classList.remove('hidden');
        
        // Scroll to envelope
        envelopeSection.scrollIntoView({ behavior: 'smooth' });
    });

    // ========== ENVELOPE CLICK - OPEN LETTER ==========
    const envelope = document.getElementById('envelope');
    const envelopeFlap = document.getElementById('envelopeFlap');
    const loveLetter = document.getElementById('loveLetter');
    const backBtn = document.getElementById('backToStartBtn');

    envelope.addEventListener('click', function() {
        envelope.classList.add('open');
        loveLetter.classList.remove('hidden');
        envelopeFlap.style.pointerEvents = 'none'; // Can't click again
        backBtn.classList.remove('hidden');
        
        // Add heart confetti
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('span');
                heart.innerHTML = '❤️';
                heart.style.position = 'fixed';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = '50%';
                heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
                heart.style.animation = 'float 1.5s ease-out';
                heart.style.zIndex = '9999';
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 1500);
            }, i * 100);
        }
    });

    // ========== BACK BUTTON - RESTART JOURNEY ==========
    backBtn.addEventListener('click', function() {
        // Reset to main content with cake
        envelopeSection.classList.add('hidden');
        magicalCakeSection.classList.remove('hidden');
        
        // Reset envelope
        envelope.classList.remove('open');
        loveLetter.classList.add('hidden');
        backBtn.classList.add('hidden');
        envelopeFlap.style.pointerEvents = 'auto';
        
        // Scroll to cake
        magicalCakeSection.scrollIntoView({ behavior: 'smooth' });
    });

    // ========== CLEANUP ON PAGE HIDE ==========
    // Stop fireworks when leaving fireworks page
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                if (fireworksPage.classList.contains('hidden')) {
                    stopFireworks();
                }
            }
        });
    });
    
    observer.observe(fireworksPage, { attributes: true });
});