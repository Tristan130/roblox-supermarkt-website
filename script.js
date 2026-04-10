// ========== Floating Hearts Background ==========
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    const hearts = ['\u2665', '\u2764', '\u2661', '\u2763'];

    function spawnHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 30 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 10 + 8) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);

        setTimeout(() => heart.remove(), 20000);
    }

    // Spawn initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(spawnHeart, i * 400);
    }

    // Continue spawning
    setInterval(spawnHeart, 1500);
}

// ========== Scroll Animations (IntersectionObserver) ==========
function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in, .slide-in, .slide-in-left, .slide-in-right');

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(function(el) {
        observer.observe(el);
    });
}

// ========== Counter Animation ==========
function animateCounters() {
    const counters = [
        { id: 'heartbeats', target: 999999 },
        { id: 'kisses', target: 52340 },
        { id: 'stars', target: 10000 }
    ];

    function formatNumber(n) {
        return n.toLocaleString('de-DE');
    }

    counters.forEach(function(counter) {
        const el = document.getElementById(counter.id);
        if (!el) return;

        let started = false;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting && !started) {
                    started = true;
                    let current = 0;
                    const increment = Math.ceil(counter.target / 80);
                    const duration = 2000;
                    const stepTime = duration / 80;

                    const timer = setInterval(function() {
                        current += increment;
                        if (current >= counter.target) {
                            current = counter.target;
                            clearInterval(timer);
                        }
                        el.textContent = formatNumber(current);
                    }, stepTime);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(el);
    });
}

// ========== Click Hearts ==========
function initClickHearts() {
    document.addEventListener('click', function(e) {
        createClickHeart(e.clientX, e.clientY);
    });
}

function createClickHeart(x, y) {
    const container = document.getElementById('loveExplosion');
    const heartSymbols = ['\u2665', '\u2764', '\u2763', '\u2661'];
    const colors = ['#ff6b9d', '#c44569', '#e74c3c', '#f8a5c2', '#ff4757'];

    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('span');
        heart.classList.add('click-heart');
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
        heart.style.top = (y + (Math.random() - 0.5) * 40) + 'px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);

        setTimeout(function() { heart.remove(); }, 1500);
    }
}

// ========== Love Button Explosion ==========
function initLoveButton() {
    var btn = document.getElementById('loveBtn');
    if (!btn) return;

    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var rect = btn.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;

        for (var i = 0; i < 25; i++) {
            (function(index) {
                setTimeout(function() {
                    var angle = (index / 25) * Math.PI * 2;
                    var distance = Math.random() * 150 + 50;
                    var x = cx + Math.cos(angle) * distance;
                    var y = cy + Math.sin(angle) * distance;
                    createClickHeart(x, y);
                }, index * 30);
            })(i);
        }

        // Show text
        var text = document.createElement('div');
        text.textContent = '\u2665 Ich liebe dich \u2665';
        text.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);' +
            'font-family:Dancing Script,cursive;font-size:3rem;color:#c44569;' +
            'text-shadow:0 0 30px rgba(255,107,157,0.6);pointer-events:none;z-index:1001;' +
            'animation:clickHeartAnim 2s ease-out forwards;white-space:nowrap;';
        document.body.appendChild(text);
        setTimeout(function() { text.remove(); }, 2000);
    });
}

// ========== Sparkle effect on hero ==========
function initSparkles() {
    var hero = document.querySelector('.hero');
    if (!hero) return;

    setInterval(function() {
        var sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        hero.appendChild(sparkle);
        setTimeout(function() { sparkle.remove(); }, 1000);
    }, 300);
}

// ========== Init ==========
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    initScrollAnimations();
    animateCounters();
    initClickHearts();
    initLoveButton();
    initSparkles();
});
