/* ==========================================
   NEXUS AI — Landing Page Scripts
   Smooth Animations, Interactions & Effects
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initRevealAnimations();
    initKnowledgeGraph();
    initStatCounters();
    initSmoothScroll();
    initParallax();
});

/* ==========================================
   NAVBAR
   ========================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // Mobile toggle
    const toggle = document.getElementById('nav-mobile-toggle');
    const links = document.getElementById('nav-links');

    if (toggle) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('mobile-open');
            toggle.classList.toggle('active');
        });
    }
}

/* ==========================================
   REVEAL ANIMATIONS (Intersection Observer)
   ========================================== */
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

/* ==========================================
   KNOWLEDGE GRAPH (Canvas Animation)
   ========================================== */
function initKnowledgeGraph() {
    const canvas = document.getElementById('knowledgeGraphCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    function resize() {
        const parent = canvas.parentElement;
        canvas.width = parent.clientWidth * dpr;
        canvas.height = 320 * dpr;
        canvas.style.width = parent.clientWidth + 'px';
        canvas.style.height = '320px';
        ctx.scale(dpr, dpr);
    }

    resize();
    window.addEventListener('resize', resize);

    const width = () => canvas.width / dpr;
    const height = () => 320;

    // Knowledge nodes
    const nodeLabels = [
        'Product Strategy', 'Q3 Metrics', 'Engineering',
        'Design System', 'API Docs', 'User Research',
        'Roadmap', 'Meetings', 'Competitors',
        'Revenue', 'Growth', 'Onboarding'
    ];

    const nodes = nodeLabels.map((label, i) => {
        const angle = (i / nodeLabels.length) * Math.PI * 2;
        const radius = Math.min(width(), height()) * 0.32;
        const cx = width() / 2;
        const cy = height() / 2;
        // Add some variety
        const r = radius * (0.55 + Math.random() * 0.45);
        return {
            x: cx + Math.cos(angle + Math.random() * 0.3) * r,
            y: cy + Math.sin(angle + Math.random() * 0.3) * r,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: 4 + Math.random() * 4,
            label,
            baseX: cx + Math.cos(angle) * r,
            baseY: cy + Math.sin(angle) * r,
        };
    });

    // Connections (edges)
    const connections = [];
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200 || Math.random() < 0.15) {
                connections.push([i, j]);
            }
        }
    }

    let animFrame;
    let time = 0;

    function draw() {
        time += 0.005;
        const w = width();
        const h = height();
        ctx.clearRect(0, 0, w, h);

        // Update positions (gentle floating)
        nodes.forEach((node, i) => {
            node.x = node.baseX + Math.sin(time * 1.2 + i) * 8;
            node.y = node.baseY + Math.cos(time * 0.9 + i * 1.3) * 6;
        });

        // Draw connections
        connections.forEach(([i, j]) => {
            const a = nodes[i];
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const opacity = Math.max(0, 1 - dist / 220) * 0.25;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 194, 111, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Animated particle on the connection
            const t = (Math.sin(time * 2 + i + j) + 1) / 2;
            const px = a.x + (b.x - a.x) * t;
            const py = a.y + (b.y - a.y) * t;

            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 194, 111, ${opacity * 2})`;
            ctx.fill();
        });

        // Draw nodes
        nodes.forEach((node, i) => {
            // Glow
            const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 4);
            gradient.addColorStop(0, 'rgba(0, 194, 111, 0.2)');
            gradient.addColorStop(1, 'rgba(0, 194, 111, 0)');
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Node circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = i < 3 ? '#00C26F' : i < 6 ? '#16E089' : 'rgba(0, 194, 111, 0.6)';
            ctx.fill();

            // Label
            ctx.font = '11px Inter, sans-serif';
            ctx.fillStyle = 'rgba(176, 183, 181, 0.8)';
            ctx.textAlign = 'center';
            ctx.fillText(node.label, node.x, node.y + node.radius + 16);
        });

        // Central node
        const cx = w / 2;
        const cy = h / 2;

        const centralGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30);
        centralGradient.addColorStop(0, 'rgba(0, 194, 111, 0.15)');
        centralGradient.addColorStop(1, 'rgba(0, 194, 111, 0)');
        ctx.beginPath();
        ctx.arc(cx, cy, 30, 0, Math.PI * 2);
        ctx.fillStyle = centralGradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#00C26F';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 194, 111, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText('Nexus AI', cx, cy + 26);

        animFrame = requestAnimationFrame(draw);
    }

    // Only animate when in view
    const graphObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                draw();
            } else {
                cancelAnimationFrame(animFrame);
            }
        });
    }, { threshold: 0.1 });

    graphObserver.observe(canvas);
}

/* ==========================================
   STAT COUNTERS
   ========================================== */
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    statNumbers.forEach(el => observer.observe(el));
}

function animateCounter(element) {
    const target = parseFloat(element.dataset.target);
    const suffix = element.dataset.suffix || '';
    const isDecimal = element.dataset.decimal === 'true';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        if (isDecimal) {
            element.textContent = current.toFixed(1) + suffix;
        } else if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        } else {
            element.textContent = Math.floor(current) + suffix;
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* ==========================================
   SMOOTH SCROLLING
   ========================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ==========================================
   SUBTLE PARALLAX
   ========================================== */
function initParallax() {
    const heroGlows = document.querySelectorAll('.hero-glow');
    const floatingCards = document.querySelectorAll('.floating-card');

    let ticking = false;

    window.addEventListener('mousemove', (e) => {
        if (ticking) return;
        ticking = true;

        requestAnimationFrame(() => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            heroGlows.forEach((glow, i) => {
                const factor = (i + 1) * 8;
                glow.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });

            floatingCards.forEach((card, i) => {
                const factor = (i + 1) * 3;
                const currentTransform = window.getComputedStyle(card).transform;
                card.style.marginLeft = `${x * factor}px`;
                card.style.marginTop = `${y * factor}px`;
            });

            ticking = false;
        });
    }, { passive: true });
}
