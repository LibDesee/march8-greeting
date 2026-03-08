const content = {
    ru: {
        title: "С 8 Марта!",
        subtitle: "С праздником весны, красоты и женственности!",
        message: "Желаем вам крепкого здоровья, настоящего женского счастья, весеннего настроения и бесконечной радости. Оставайтесь всегда такими же прекрасными, любимыми и неповторимыми! Улыбайтесь чаще, ведь ваша улыбка украшает этот мир!",
        btnText: "Подарить улыбку"
    },
    kk: {
        title: "8 Наурыз<br>құтты болсын!",
        subtitle: "Көктемнің шуақты күнімен, арулар!",
        message: "Сізге зор денсаулық, әйел бақытын, көтеріңкі көңіл-күй және шексіз қуаныш тілейміз. Әрқашан әдемі, сүйікті және бақытты болыңыз! Күлімдеп жүріңіз, өйткені сіздің күлкіңіз әлемді нұрландырады!",
        btnText: "Күлкі сыйлау"
    },
    en: {
        title: "Happy<br>Women's Day!",
        subtitle: "Celebrating beauty, strength, and grace!",
        message: "Wishing you good health, endless happiness, and a heart full of joy. May you always feel loved, appreciated, and empowered. Keep shining and smiling, because your light makes the world a better place!",
        btnText: "Share a smile"
    }
};

// DOM Elements
const titleEl = document.getElementById('titleText');
const subtitleEl = document.getElementById('subtitleText');
const messageEl = document.getElementById('messageText');
const btnTextEl = document.getElementById('btnText');
const langBtns = document.querySelectorAll('.lang-btn');
const playBtn = document.getElementById('playMusicBtn');

// Language Switcher
langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if(btn.classList.contains('active')) return;
        
        // Update active class
        document.querySelector('.lang-btn.active').classList.remove('active');
        btn.classList.add('active');
        
        const lang = btn.getAttribute('data-lang');
        updateContent(lang);
    });
});

function updateContent(lang) {
    const data = content[lang];
    const elements = [titleEl, subtitleEl, messageEl, btnTextEl];
    
    // Animate out
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });

    setTimeout(() => {
        document.documentElement.lang = lang;
        titleEl.innerHTML = data.title;
        subtitleEl.textContent = data.subtitle;
        messageEl.textContent = data.message;
        btnTextEl.textContent = data.btnText;

        // Animate in
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 50 * index); // Staggered fade in
        });
    }, 300);
}

// 3D Tilt Effect on Card
const card = document.getElementById('greetingCard');
const cardContainer = document.querySelector('.card-container');

cardContainer.addEventListener('mousemove', (e) => {
    const rect = cardContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 10 degrees)
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

cardContainer.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    card.style.transition = 'transform 0.5s ease';
});

cardContainer.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease-out';
});

// Floating Petals Generation
const petalsContainer = document.getElementById('petalsContainer');
const petalsCount = 20;

for (let i = 0; i < petalsCount; i++) {
    createPetal();
}

function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    // Random properties
    const size = Math.random() * 15 + 10; // 10px to 25px
    const left = Math.random() * 100; // 0% to 100%
    const duration = Math.random() * 5 + 5; // 5s to 10s
    const delay = Math.random() * 5; // 0s to 5s
    
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${left}vw`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    
    petalsContainer.appendChild(petal);
}

// Interactive hearts effect on button click
playBtn.addEventListener('click', () => {
    // Number of hearts
    for(let i=0; i<120; i++) {
        setTimeout(() => createHeart(playBtn), Math.random() * 800);
    }
});

function createHeart(button) {
    const rect = button.getBoundingClientRect();
    const heart = document.createElement('div');
    
    // Heart SVG as background
    heart.style.position = 'fixed';
    heart.style.width = '24px';
    heart.style.height = '24px';
    heart.style.backgroundImage = 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'%23ff4d6d\'><path d=\'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z\'/></svg>")';
    heart.style.backgroundSize = 'contain';
    heart.style.backgroundRepeat = 'no-repeat';
    heart.style.zIndex = '100';
    
    // Start position (around the button)
    const startX = rect.left + rect.width / 2 + (Math.random() * 40 - 20);
    const startY = rect.top + rect.height / 2;
    
    heart.style.left = `${startX}px`;
    heart.style.top = `${startY}px`;
    heart.style.pointerEvents = 'none';
    heart.style.opacity = '1';
    
    document.body.appendChild(heart);
    
    // Randomize movement
    const tx = (Math.random() - 0.5) * 200; // spread horizontally
    const ty = -Math.random() * 300 - 100;    // float upwards
    const rotate = (Math.random() - 0.5) * 90;
    const scale = Math.random() * 0.8 + 0.5; // size variation
    const duration = 1500 + Math.random() * 1000;
    
    heart.animate([
        { transform: `translate(0, 0) scale(0) rotate(0deg)`, opacity: 0, offset: 0 },
        { transform: `translate(${tx * 0.2}px, ${ty * -0.2}px) scale(${scale}) rotate(${rotate * 0.5}deg)`, opacity: 1, offset: 0.1 },
        { transform: `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rotate}deg)`, opacity: 0, offset: 1 }
    ], {
        duration: duration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'forwards'
    });
    
    setTimeout(() => {
        heart.remove();
    }, duration);
}
