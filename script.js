// ================================================================
// FOR AINUL BADRIYAH — ULTRA PINK BUNNY
// By Elvik Janien
// ================================================================

// ================================================================
// 1. FLOATING BUNNIES & HEARTS — LEBIH BANYAK
// ================================================================
const floatingBg = document.getElementById('floatingBg');
const floatItems = ['🐰', '💗', '🌸', '🐇', '💕', '✨', '🌷', '🦋', '🌺', '💖', '🐰', '💗'];

function createFloatItem() {
    const item = document.createElement('div');
    item.className = 'float-item';
    item.textContent = floatItems[Math.floor(Math.random() * floatItems.length)];
    item.style.left = Math.random() * 100 + '%';
    item.style.fontSize = (Math.random() * 2.5 + 1.5) + 'rem';
    item.style.animationDuration = (Math.random() * 22 + 14) + 's';
    item.style.animationDelay = Math.random() * 12 + 's';
    item.style.opacity = Math.random() * 0.2 + 0.08;
    floatingBg.appendChild(item);
    setTimeout(() => item.remove(), 36000);
}

for (let i = 0; i < 40; i++) {
    setTimeout(createFloatItem, i * 180);
}
setInterval(createFloatItem, 600);

// ================================================================
// 2. NAVIGATION DOTS
// ================================================================
const sections = document.querySelectorAll('.section');
const dots = document.querySelectorAll('.dot');

function updateActiveDot() {
    let current = '';
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            current = section.id;
        }
    });
    dots.forEach(dot => {
        dot.classList.toggle('active', dot.dataset.section === current);
    });
}

dots.forEach(dot => {
    dot.addEventListener('click', function() {
        const target = document.getElementById(this.dataset.section);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
});

window.addEventListener('scroll', updateActiveDot);
window.addEventListener('load', updateActiveDot);

// ================================================================
// 3. HERO — QUOTE CHANGER
// ================================================================
const quotes = [
    '"Whatever is worth doing is worth doing well."',
    '"Soft like bunny, strong like pink."',
    '"She carries grace like it was made for her."',
    '"Her heart is pure pink — full of love."',
    '"She is the gentlest soul I have ever known."',
    '"Ainul — the one who makes the world feel softer."',
    '"She is the definition of radiant."',
    '"Her presence is a gift to everyone."',
    '"She walks in boldness and grace."',
    '"Her smile could light up the entire world."',
    '"She is pure magic in human form."',
    '"Her kindness is her superpower."'
];

let quoteIndex = 0;
const quoteEl = document.getElementById('changingQuote');
const quoteBtn = document.getElementById('quoteBtn');

quoteBtn.addEventListener('click', function() {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteEl.style.opacity = '0';
    setTimeout(() => {
        quoteEl.textContent = quotes[quoteIndex];
        quoteEl.style.opacity = '1';
    }, 300);
    this.textContent = '💭 Another ✦';
    setTimeout(() => {
        this.textContent = '💭 Another Thought';
    }, 800);
});

// ================================================================
// 4. SEND A HEART — BANYAK HEART
// ================================================================
const heartBtn = document.getElementById('heartBtn');
const heartResponse = document.getElementById('heartResponse');

heartBtn.addEventListener('click', function() {
    heartResponse.classList.remove('hidden');
    const items = ['💗', '♥', '💕', '💖', '❤️', '💘', '💝', '💓', '💗', '♥'];
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const el = document.createElement('span');
            el.textContent = items[Math.floor(Math.random() * items.length)];
            const size = Math.random() * 3 + 1.8;
            el.style.cssText = `
                position: fixed;
                font-size: ${size}rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 80 + 10}%;
                pointer-events: none;
                z-index: 999;
                animation: floatHeartPink 2.8s ease-out forwards;
                opacity: 0.9;
                font-weight: 700;
                text-shadow: 0 0 30px rgba(255,50,120,0.3);
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 3000);
        }, i * 70);
    }
    if (!document.getElementById('heartPinkStyle')) {
        const style = document.createElement('style');
        style.id = 'heartPinkStyle';
        style.textContent = `
            @keyframes floatHeartPink {
                0% { transform: translateY(0) scale(0.3) rotate(0deg); opacity: 0.9; }
                100% { transform: translateY(-350px) scale(2) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    this.textContent = '💗 Sent! 💗';
    this.style.background = 'rgba(255,50,120,0.15)';
    setTimeout(() => {
        this.textContent = '💗 Send a Heart';
        this.style.background = '';
    }, 1200);
});

// ================================================================
// 5. SEND A BUNNY — BANYAK BUNNY
// ================================================================
const bunnyBtn = document.getElementById('bunnyBtn');
const bunnyResponse = document.getElementById('bunnyResponse');

bunnyBtn.addEventListener('click', function() {
    bunnyResponse.classList.remove('hidden');
    const items = ['🐰', '🐇', '🌸', '💗', '✨', '🌷', '🐰', '💕', '🐇'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const el = document.createElement('span');
            el.textContent = items[Math.floor(Math.random() * items.length)];
            const size = Math.random() * 2.8 + 1.5;
            el.style.cssText = `
                position: fixed;
                font-size: ${size}rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 80 + 10}%;
                pointer-events: none;
                z-index: 999;
                animation: floatBunnyPink 3s ease-out forwards;
                opacity: 0.8;
                font-weight: 700;
                text-shadow: 0 0 30px rgba(255,50,120,0.2);
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 3200);
        }, i * 80);
    }
    if (!document.getElementById('bunnyPinkStyle')) {
        const style = document.createElement('style');
        style.id = 'bunnyPinkStyle';
        style.textContent = `
            @keyframes floatBunnyPink {
                0% { transform: translateY(0) scale(0.3) rotate(0deg); opacity: 0.8; }
                100% { transform: translateY(-380px) scale(1.8) rotate(-360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    this.textContent = '🐰 Sent! 🐰';
    this.style.background = 'rgba(255,50,120,0.1)';
    setTimeout(() => {
        this.textContent = '🐰 Send a Bunny';
        this.style.background = '';
    }, 1200);
});

// ================================================================
// 6. LETTER — READ SLOWLY + RESET
// ================================================================
const letterBtn = document.getElementById('letterBtn');
const letterResetBtn = document.getElementById('letterResetBtn');
const letterContent = document.getElementById('letterContent');

letterBtn.addEventListener('click', function() {
    const paragraphs = letterContent.querySelectorAll('p');
    paragraphs.forEach((p, i) => {
        p.style.opacity = '0';
        p.style.transition = 'opacity 0.8s ease';
        setTimeout(() => {
            p.style.opacity = '1';
        }, i * 400 + 200);
    });
    this.textContent = '📖 Read again';
    setTimeout(() => {
        this.textContent = '📖 Read Slowly';
    }, 2000);
});

letterResetBtn.addEventListener('click', function() {
    const paragraphs = letterContent.querySelectorAll('p');
    paragraphs.forEach((p) => {
        p.style.opacity = '1';
        p.style.transition = 'none';
    });
});

// ================================================================
// 7. PRAISES (12 Cards) — KLIK UNTUK AKUI
// ================================================================
const praiseCards = document.querySelectorAll('.praise-card');
const praiseResponse = document.getElementById('praiseResponse');
let praiseCount = 0;

praiseCards.forEach(card => {
    card.addEventListener('click', function() {
        this.style.background = 'rgba(255,50,120,0.12)';
        this.style.borderColor = 'rgba(255,50,120,0.3)';
        this.style.transform = 'scale(0.97)';
        const icon = this.querySelector('.praise-hover');
        icon.textContent = '🐰💗';
        icon.style.color = '#ff3a7a';
        icon.style.fontSize = '1.5rem';
        praiseCount++;

        if (praiseCount >= 4) {
            praiseResponse.classList.remove('hidden');
            praiseResponse.style.opacity = '1';
        }

        setTimeout(() => {
            this.style.background = '';
            this.style.borderColor = '';
            this.style.transform = '';
        }, 500);
    });
});

// ================================================================
// 8. REASONS (20) + ACKNOWLEDGE ALL
// ================================================================
const reasonCards = document.querySelectorAll('.reason-card');
const reasonCountDisplay = document.getElementById('reasonCount');
const acknowledgeAllBtn = document.getElementById('acknowledgeAllBtn');
let reasonCount = 0;

reasonCards.forEach(card => {
    card.addEventListener('click', function() {
        if (!this.classList.contains('acknowledged')) {
            this.classList.add('acknowledged');
            const check = this.querySelector('.reason-check');
            check.textContent = '🐰';
            check.style.color = '#ff3a7a';
            check.style.transform = 'scale(1.6)';
            reasonCount++;
            reasonCountDisplay.textContent = reasonCount;
            reasonCountDisplay.style.transform = 'scale(1.6)';
            setTimeout(() => {
                reasonCountDisplay.style.transform = 'scale(1)';
            }, 300);
            this.style.background = 'rgba(255,50,120,0.06)';
            setTimeout(() => {
                this.style.background = '';
            }, 400);
        }
    });
});

acknowledgeAllBtn.addEventListener('click', function() {
    reasonCards.forEach(card => {
        if (!card.classList.contains('acknowledged')) {
            card.classList.add('acknowledged');
            const check = card.querySelector('.reason-check');
            check.textContent = '🐰';
            check.style.color = '#ff3a7a';
            reasonCount++;
        }
    });
    reasonCountDisplay.textContent = reasonCount;
    this.textContent = '🐰 All acknowledged! 💗';
    this.style.color = '#ff3a7a';
    this.style.borderColor = 'rgba(255,50,120,0.3)';
    setTimeout(() => {
        this.textContent = '🐰 Acknowledge All';
        this.style.color = '';
        this.style.borderColor = '';
    }, 2000);
});

// ================================================================
// 9. LOVE METER
// ================================================================
const meterFill = document.getElementById('meterFill');
const meterText = document.getElementById('meterText');
const meterBtn = document.getElementById('meterBtn');
const meterResetBtn = document.getElementById('meterResetBtn');
let meterValue = 0;

meterBtn.addEventListener('click', function() {
    if (meterValue < 100) {
        meterValue = Math.min(meterValue + 12, 100);
        meterFill.style.width = meterValue + '%';
        meterText.textContent = meterValue + '%';

        if (meterValue === 100) {
            this.textContent = '💗 Full! 💗';
            this.style.color = '#ff3a7a';
            this.style.borderColor = 'rgba(255,50,120,0.3)';
            // Celebration
            const items = ['🐰', '💗', '🌸', '✨', '🌷', '🦋', '💕', '🐇'];
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    const el = document.createElement('span');
                    el.textContent = items[Math.floor(Math.random() * items.length)];
                    const size = Math.random() * 2.5 + 1.5;
                    el.style.cssText = `
                        position: fixed;
                        font-size: ${size}rem;
                        left: ${Math.random() * 80 + 10}%;
                        top: ${Math.random() * 80 + 10}%;
                        pointer-events: none;
                        z-index: 999;
                        animation: sparkleCelebration 2.5s ease-out forwards;
                        opacity: 0.8;
                        font-weight: 700;
                    `;
                    document.body.appendChild(el);
                    setTimeout(() => el.remove(), 2700);
                }, i * 80);
            }
            if (!document.getElementById('sparkleCelebrationStyle')) {
                const style = document.createElement('style');
                style.id = 'sparkleCelebrationStyle';
                style.textContent = `
                    @keyframes sparkleCelebration {
                        0% { transform: translateY(0) scale(0.3) rotate(0deg); opacity: 0.8; }
                        100% { transform: translateY(-300px) scale(1.8) rotate(360deg); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }
});

meterResetBtn.addEventListener('click', function() {
    meterValue = 0;
    meterFill.style.width = '0%';
    meterText.textContent = '0%';
    meterBtn.textContent = 'Fill with Love';
    meterBtn.style.color = '';
    meterBtn.style.borderColor = '';
});

// ================================================================
// 10. MOOD SELECTOR
// ================================================================
const moodBtns = document.querySelectorAll('.mood-btn');
const moodResponse = document.getElementById('moodResponse');

const moodMessages = {
    soft: '🌸 Soft — like petals at sunrise. You are gentle and warm.',
    radiant: '✨ Radiant — like the morning light. You shine so brightly.',
    calm: '🫧 Calm — like a gentle breeze. You bring peace to everyone.',
    powerful: '🌷 Powerful — like a flower blooming through stone. You are unstoppable.',
    peaceful: '🐰 Peaceful — like a quiet spring morning. You are serenity.',
    brave: '🦋 Brave — you have courage that inspires others.',
    loved: '💗 Loved — because you are, and always will be.'
};

moodBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        moodBtns.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        const mood = this.dataset.mood;
        moodResponse.textContent = moodMessages[mood] || 'You are beautiful. 💗';
        moodResponse.classList.remove('hidden');
        moodResponse.style.opacity = '1';
        moodResponse.style.transform = 'scale(1.06)';
        setTimeout(() => {
            moodResponse.style.transform = 'scale(1)';
        }, 300);
    });
});

// ================================================================
// 11. SECRET BUTTON
// ================================================================
const secretBtn = document.getElementById('secretBtn');
const secretMessage = document.getElementById('secretMessage');

secretBtn.addEventListener('click', function() {
    secretMessage.classList.toggle('hidden');
    if (secretMessage.classList.contains('hidden')) {
        this.textContent = '🔮 Something Special';
        this.style.color = 'rgba(255,50,120,0.3)';
        this.style.borderColor = 'rgba(255,50,120,0.06)';
    } else {
        this.textContent = '💗 Keep it close 💗';
        this.style.color = '#ff3a7a';
        this.style.borderColor = 'rgba(255,50,120,0.2)';
        const heart = document.querySelector('.secret-heart');
        if (heart) {
            heart.style.animation = 'heartBeat 0.6s ease-in-out 3';
        }
    }
});

// ================================================================
// 12. BUNNY CLICKER
// ================================================================
const bunnyClickerBtn = document.getElementById('bunnyClickerBtn');
const bunnyCountDisplay = document.getElementById('bunnyCount');
let bunnyCount = 0;

bunnyClickerBtn.addEventListener('click', function() {
    bunnyCount++;
    bunnyCountDisplay.textContent = bunnyCount;
    // Spawn multiple bunnies
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const el = document.createElement('span');
            el.textContent = '🐰';
            const size = Math.random() * 2.5 + 1.5;
            el.style.cssText = `
                position: fixed;
                font-size: ${size}rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 80 + 10}%;
                pointer-events: none;
                z-index: 999;
                animation: bunnySpawn 1.8s ease-out forwards;
                opacity: 0.8;
                font-weight: 700;
                text-shadow: 0 0 30px rgba(255,50,120,0.2);
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 2000);
        }, i * 100);
    }
    if (!document.getElementById('bunnySpawnStyle')) {
        const style = document.createElement('style');
        style.id = 'bunnySpawnStyle';
        style.textContent = `
            @keyframes bunnySpawn {
                0% { transform: translateY(0) scale(0.2) rotate(0deg); opacity: 0.8; }
                100% { transform: translateY(-180px) scale(1.6) rotate(20deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    this.textContent = '🐰 +1!';
    setTimeout(() => {
        this.textContent = '🐰 Click for a Bunny';
    }, 500);
});

// ================================================================
// 13. COMPLIMENT GENERATOR
// ================================================================
const complimentBtn = document.getElementById('complimentBtn');
const complimentDisplay = document.getElementById('complimentDisplay');

const compliments = [
    '💗 You are absolutely radiant today.',
    '🌸 Your kindness is your superpower.',
    '🐰 You have a heart of gold.',
    '✨ You inspire everyone around you.',
    '🌷 You are so much stronger than you know.',
    '💕 Your smile is contagious in the best way.',
    '🌟 You are beautiful inside and out.',
    '💖 You make the world a better place.',
    '🌺 You are deserving of all the love in the world.',
    '🦋 Your presence is a blessing to those around you.',
    '💗 You are brave, bold, and beautiful.',
    '🌸 You are enough — exactly as you are.',
    '🐰 Your soul is pure magic.',
    '✨ You are a masterpiece in progress.',
    '🌷 You are the definition of grace.',
    '💕 You light up every room you enter.',
    '🌟 You are worthy of everything good.',
    '💖 Your laugh is the most beautiful sound.',
    '🌺 You are so much more than you give yourself credit for.',
    '💗 You are loved beyond measure.'
];

complimentBtn.addEventListener('click', function() {
    const random = compliments[Math.floor(Math.random() * compliments.length)];
    complimentDisplay.textContent = random;
    complimentDisplay.style.transform = 'scale(1.06)';
    setTimeout(() => {
        complimentDisplay.style.transform = 'scale(1)';
    }, 300);
});

// ================================================================
// 14. LOVE COUNTER
// ================================================================
const loveCounterBtn = document.getElementById('loveCounterBtn');
const loveCounterResetBtn = document.getElementById('loveCounterResetBtn');
const loveCounterDisplay = document.getElementById('loveCounterDisplay');
let loveCount = 0;

loveCounterBtn.addEventListener('click', function() {
    loveCount++;
    loveCounterDisplay.textContent = loveCount;
    loveCounterDisplay.style.transform = 'scale(1.8)';
    setTimeout(() => {
        loveCounterDisplay.style.transform = 'scale(1)';
    }, 300);
    const emojis = ['💗', '♥', '🌸', '✨', '🐰', '💕', '💖', '🐇'];
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const el = document.createElement('span');
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            const size = Math.random() * 2 + 1.2;
            el.style.cssText = `
                position: fixed;
                font-size: ${size}rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 80 + 10}%;
                pointer-events: none;
                z-index: 999;
                animation: loveSpark 1.5s ease-out forwards;
                opacity: 0.7;
                font-weight: 700;
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1700);
        }, i * 70);
    }
    if (!document.getElementById('loveSparkStyle')) {
        const style = document.createElement('style');
        style.id = 'loveSparkStyle';
        style.textContent = `
            @keyframes loveSpark {
                0% { transform: translateY(0) scale(0.2); opacity: 0.7; }
                100% { transform: translateY(-150px) scale(1.5); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
});

loveCounterResetBtn.addEventListener('click', function() {
    loveCount = 0;
    loveCounterDisplay.textContent = '0';
});

// ================================================================
// 15. WISHES — SEND ALL WISHES
// ================================================================
const wishBtn = document.getElementById('wishBtn');
const wishResponse = document.getElementById('wishResponse');

wishBtn.addEventListener('click', function() {
    wishResponse.classList.remove('hidden');
    wishResponse.style.opacity = '1';
    this.textContent = '🐰 Sent with love 💗';
    this.style.color = '#ff3a7a';
    this.style.borderColor = 'rgba(255,50,120,0.25)';

    const wishCards = document.querySelectorAll('.wish-card');
    wishCards.forEach((card, i) => {
        setTimeout(() => {
            card.style.background = 'rgba(255,50,120,0.06)';
            card.style.borderRadius = '12px';
            card.style.paddingLeft = '16px';
            card.style.borderLeft = '4px solid rgba(255,50,120,0.25)';
            setTimeout(() => {
                card.style.background = '';
                card.style.paddingLeft = '';
                card.style.borderLeft = '';
            }, 600);
        }, i * 80);
    });
});

// ================================================================
// 16. FINAL HEARTS — CLICK TO SPAWN
// ================================================================
const finalHearts = document.getElementById('finalHearts');

finalHearts.addEventListener('click', function() {
    const items = ['💗', '🐰', '🌸', '💕', '✨', '🌷', '🦋', '🌺', '🐇', '⭐', '💖', '♥'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const el = document.createElement('span');
            el.textContent = items[Math.floor(Math.random() * items.length)];
            const size = Math.random() * 3.5 + 1.8;
            el.style.cssText = `
                position: fixed;
                font-size: ${size}rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 80 + 10}%;
                pointer-events: none;
                z-index: 999;
                animation: floatFinalPink 3.5s ease-out forwards;
                opacity: 0.8;
                font-weight: 700;
                text-shadow: 0 0 40px rgba(255,50,120,0.2);
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 3800);
        }, i * 80);
    }
    if (!document.getElementById('finalPinkStyle')) {
        const style = document.createElement('style');
        style.id = 'finalPinkStyle';
        style.textContent = `
            @keyframes floatFinalPink {
                0% { transform: translateY(0) scale(0.3) rotate(0deg); opacity: 0.8; }
                100% { transform: translateY(-450px) scale(2.2) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Bounce the hearts
    const hearts = this.querySelectorAll('span');
    hearts.forEach((h, i) => {
        setTimeout(() => {
            h.style.transform = 'scale(2)';
            h.style.color = '#ff3a7a';
            setTimeout(() => {
                h.style.transform = 'scale(1)';
                h.style.color = '';
            }, 400);
        }, i * 100);
    });
});

// ================================================================
// 17. FINAL BUTTON — CELEBRATE
// ================================================================
const finalBtn = document.getElementById('finalBtn');

finalBtn.addEventListener('click', function() {
    const items = ['🐰', '💗', '🌸', '✨', '🌷', '🦋', '🌟', '💕', '🎉', '🎊', '💖', '🐇'];
    for (let i = 0; i < 35; i++) {
        setTimeout(() => {
            const el = document.createElement('span');
            el.textContent = items[Math.floor(Math.random() * items.length)];
            const size = Math.random() * 3 + 1.5;
            el.style.cssText = `
                position: fixed;
                font-size: ${size}rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 80 + 10}%;
                pointer-events: none;
                z-index: 999;
                animation: celebrateFinal 3.2s ease-out forwards;
                opacity: 0.9;
                font-weight: 700;
                text-shadow: 0 0 40px rgba(255,50,120,0.2);
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 3500);
        }, i * 70);
    }
    if (!document.getElementById('celebrateFinalStyle')) {
        const style = document.createElement('style');
        style.id = 'celebrateFinalStyle';
        style.textContent = `
            @keyframes celebrateFinal {
                0% { transform: translateY(0) scale(0.2) rotate(0deg); opacity: 0.9; }
                100% { transform: translateY(-400px) scale(2) rotate(540deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    this.textContent = '🎉 Celebrating you! 💗';
    this.style.color = '#ff3a7a';
    this.style.borderColor = 'rgba(255,50,120,0.3)';
    setTimeout(() => {
        this.textContent = '✨ Celebrate ✨';
        this.style.color = '';
        this.style.borderColor = '';
    }, 2500);
});

// ================================================================
// 18. SCROLL REVEAL — SEMUA SECTION MUNCUL PERLAHAN
// ================================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.section, .praise-card, .reason-card, .wish-card, .interactive-block').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
});

// ================================================================
// 19. PARALLAX PHOTO — GERAK IKUT TETIKUS
// ================================================================
const photoFrame = document.getElementById('photoFrame');

window.addEventListener('mousemove', function(e) {
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    if (photoFrame) {
        photoFrame.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
    }
});

window.addEventListener('mouseleave', function() {
    if (photoFrame) {
        photoFrame.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    }
});

// ================================================================
// 20. KEYBOARD NAVIGATION — GUNA ARROW KEYS
// ================================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const current = document.querySelector('.dot.active');
        const next = current?.nextElementSibling || dots[0];
        if (next) next.click();
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const current = document.querySelector('.dot.active');
        const prev = current?.previousElementSibling || dots[dots.length - 1];
        if (prev) prev.click();
    }
});

// ================================================================
// 21. CONSOLE WELCOME — MESEJ BESAR
// ================================================================
console.log('%c 🐰💗 FOR AINUL BADRIYAH 💗🐰 ', 'font-size: 36px; font-weight: 900; color: #ff3a7a; text-shadow: 0 0 40px rgba(255,50,120,0.3);');
console.log('%c 🌸 ULTRA PINK BUNNY EDITION — 50+ FEATURES 🌸', 'font-size: 18px; font-weight: 700; color: rgba(255,50,120,0.6);');
console.log('%c 💗 Made with love by Elvik Janien 💗', 'font-size: 14px; font-weight: 600; color: rgba(255,50,120,0.3);');
console.log('%c 2026', 'font-size: 12px; color: rgba(255,50,120,0.15);');

// ================================================================
// 22. AUTO LOAD — MUNCUL SEGERA
// ================================================================
setTimeout(() => {
    document.querySelectorAll('.section').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
}, 400);