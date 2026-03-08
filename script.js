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

// Interactive confetti effect on button click
playBtn.addEventListener('click', () => {
    for(let i=0; i<30; i++) {
        createConfetti(playBtn);
    }
});

function createConfetti(button) {
    const rect = button.getBoundingClientRect();
    const confetti = document.createElement('div');
    
    const colors = ['#ff758c', '#ff7eb3', '#fecfef', '#ffffff', '#ffd1ff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    confetti.style.position = 'fixed';
    confetti.style.width = '8px';
    confetti.style.height = '8px';
    confetti.style.backgroundColor = color;
    confetti.style.borderRadius = '50%';
    confetti.style.zIndex = '100';
    confetti.style.left = `${rect.left + rect.width / 2}px`;
    confetti.style.top = `${rect.top + rect.height / 2}px`;
    confetti.style.pointerEvents = 'none';
    
    document.body.appendChild(confetti);
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 5 + Math.random() * 10;
    const tx = Math.cos(angle) * velocity * 20;
    const ty = Math.sin(angle) * velocity * 20 - 50;
    
    confetti.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
    ], {
        duration: 800 + Math.random() * 400,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'forwards'
    });
    
    setTimeout(() => {
        confetti.remove();
    }, 1200);
}
