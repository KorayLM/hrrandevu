// ─── PARAMETRIC HEART EQUATIONS ──────────────────────
function xt(t) {
    return 16 * Math.pow(Math.sin(t), 3);
}

function yt(t) {
    return 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
}

// ─── DRAW PARAMETRIC HEART ───────────────────────────
function drawParametricHeart() {
    const canvas = document.getElementById('heart-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const W = canvas.width;
    const H = canvas.height;
    const centerX = W / 2;
    const centerY = H / 2 - 10;
    const scale = 16; 
    
    const totalLines = 485;
    const step = (2 * Math.PI) / totalLines;
    let currentLine = 0;
    
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, W, H);
    
    function drawNextLine() {
        if (currentLine >= totalLines) {
            addHeartGlow(ctx, W, H, centerX, centerY, scale);
            return;
        }
        
        const t = currentLine * step;
        const x = xt(t) * scale;
        const y = -yt(t) * scale;
        
        const progress = currentLine / totalLines;
        const hue = 340 + progress * 30;
        const lightness = 45 + (Math.sin(currentLine * 0.05) * 10);
        
        ctx.save();
        ctx.shadowColor = 'rgba(255, 30, 80, 0.5)';
        ctx.shadowBlur = 6;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + x, centerY + y);
        ctx.strokeStyle = `hsla(${hue}, 100%, ${lightness}%, 0.9)`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.restore();
        
        currentLine++;
        setTimeout(drawNextLine, 35); // Slow turtle draw
    }
    
    setTimeout(drawNextLine, 800);
}

function addHeartGlow(ctx, W, H, centerX, centerY, scale) {
    const pulse = () => {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, scale * 20);
        gradient.addColorStop(0, 'rgba(255, 23, 68, 0.15)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
    };
    pulse();
}

// ─── FLOATING HEARTS ────────────────────────────────
function createFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    if (!container) return;
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.duration = (Math.random() * 3 + 2) + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }, 600);
}

// ─── BOOK SLIDER LOGIC ────────────────────────────────
let currentPage = 0;
const totalPages = 10;

function initBookSlider() {
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const indicator = document.getElementById('page-indicator');
    const pages = document.querySelectorAll('.book-page');
    
    if (!prevBtn || !nextBtn || !indicator) return;

    function updateSlider() {
        pages.forEach((page, index) => {
            page.classList.remove('active', 'prev');
            if (index === currentPage) {
                page.classList.add('active');
            } else if (index < currentPage) {
                page.classList.add('prev');
            }
        });
        indicator.textContent = `${currentPage + 1} / ${totalPages}`;
    }

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages - 1) {
            currentPage++;
            updateSlider();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            updateSlider();
        }
    });

    let touchStartX = 0;
    const bookContainer = document.getElementById('book-container');
    if (bookContainer) {
        bookContainer.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, false);
        bookContainer.addEventListener('touchend', e => {
            let touchEndX = e.changedTouches[0].screenX;
            if (touchEndX < touchStartX - 50) nextBtn.click();
            if (touchEndX > touchStartX + 50) prevBtn.click();
        }, false);
    }
}

// ─── FINAL SECTION HEARTS ────────────────────────────
function createFinalHearts() {
    const container = document.getElementById('final-hearts');
    if (!container) return;
    const hearts = ['💕', '❤️', '💗', '💖', '💝'];
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('span');
        heart.className = 'final-mini-heart';
        heart.textContent = hearts[i % hearts.length];
        heart.style.animationDelay = `${i * 0.2}s`;
        container.appendChild(heart);
    }
}

// ─── SCROLL REVEAL ────────────────────────────────────
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── MOUSE SPARKLE ──────────────────────────────────
function initMouseTrail() {
    let lastSparkle = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkle < 80) return;
        lastSparkle = now;
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.setProperty('--tx', `${(Math.random() - 0.5) * 60}px`);
        sparkle.style.setProperty('--ty', `${(Math.random() - 0.5) * 60}px`);
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    });
}

// ─── INIT ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    drawParametricHeart();
    createFloatingHearts();
    initBookSlider();
    createFinalHearts();
    initScrollReveal();
    initMouseTrail();
});
