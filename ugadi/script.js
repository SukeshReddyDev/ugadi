document.addEventListener('DOMContentLoaded', () => {
    // === Audio Elements ===
    const bgMusic = document.getElementById('bg-music');
    const typingSound = document.getElementById('typing-sound');
    const popSound = document.getElementById('pop-sound');
    const sparkleSound = document.getElementById('sparkle-sound');

    // === Audio Volumes ===
    bgMusic.volume = 0.6;
    typingSound.volume = 0.4;
    popSound.volume = 0.5;
    sparkleSound.volume = 0.6;

    // === Cinematic Intro ===
    const introScreen = document.getElementById('cinematic-intro');
    const mainContent = document.getElementById('main-content');

    new Typed('#intro-text', {
        strings: ["Take a deep breath...", "Something special is waiting for you..."],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1200, // Medium timing
        showCursor: false,
        onBegin: () => {
            typingSound.play().catch(e => e);
        },
        onStringTyped: (pos) => {
            if (pos === 0) {
                typingSound.pause();
                typingSound.currentTime = 0;
                setTimeout(() => typingSound.play().catch(e => e), 1200);
            }
        },
        onComplete: () => {
            typingSound.pause();
            setTimeout(() => {
                introScreen.style.opacity = '0';
                setTimeout(() => {
                    introScreen.classList.add('hidden');
                    mainContent.classList.remove('hidden');
                    document.getElementById('sec-input').classList.add('visible');
                }, 2000); // Slow emotional fade
            }, 800);
        }
    });

    // === Global State ===
    let userName = ""; // No local storage memory as requested before
    let isMusicPlaying = false;
    let giftOpened = false;

    // === DOM Elements ===
    const nameInput = document.getElementById('name-input');
    const inputGroup = document.querySelector('.input-group');
    const revealBtn = document.getElementById('reveal-btn');
    const scrollContainer = document.getElementById('main-content');
    const screenContainer = document.getElementById('screen-container');

    // === Sound effects for interactive elements ===
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('mouseenter', () => popSound.currentTime = 0);
        btn.addEventListener('click', () => {
            popSound.currentTime = 0;
            popSound.play().catch(e => e);
        });
    });

    initParticles();
    initMagicCursor();

    // === Section 1: First Click Magic ===
    revealBtn.addEventListener('click', () => {
        const val = nameInput.value.trim();
        if (!val) {
            inputGroup.classList.add('error');
            // Error Haptic Feedback
            if (navigator.vibrate) navigator.vibrate(50);
            return;
        }

        userName = val;

        // Vibrate Effect (Mobile compatibility)
        if (navigator.vibrate) navigator.vibrate([15, 30, 15]);

        // Screen Zoom Transition Magic
        screenContainer.classList.add('zoom-in-effect');
        setTimeout(() => screenContainer.classList.remove('zoom-in-effect'), 800); // Remove after medium duration

        // Start Music
        if (!isMusicPlaying) {
            bgMusic.play().then(() => isMusicPlaying = true).catch(e => e);
        }

        // Show scroll hint if they don't scroll immediately
        setTimeout(() => {
            document.getElementById('input-scroll-hint').style.opacity = '0.6';
        }, 1500);

        scrollContainer.classList.add('unlocked');
        // Very slight delay for dramatic effect before scrolling automatically
        setTimeout(() => {
            document.getElementById('sec-nightsky').scrollIntoView({ behavior: 'smooth' });
        }, 300); // Fast timing
    });

    nameInput.addEventListener('input', () => inputGroup.classList.remove('error'));

    // === Intersection Observer Story Logic (With Blur Transitions) ===
    const sections = document.querySelectorAll('.scroll-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                handleStoryBeats(entry.target.id);
            } else {
                // If they scroll far away, softly re-blur to allow re-triggering of blur effect (but not JS typing)
                entry.target.classList.remove('visible');
            }
        });
    }, { threshold: 0.55 });

    sections.forEach(sec => observer.observe(sec));

    let climaxTriggered = false;
    let connectionTriggered = false;
    let signatureTriggered = false;
    let silenceActive = false;

    function handleStoryBeats(sectionId) {

        // SILENCE MOMENT (Pause audio slightly if possible or just visual pause)
        if (sectionId === 'sec-silence' && !silenceActive) {
            silenceActive = true;
            // Dip audio temporarily for emotional silence effect
            if (isMusicPlaying) {
                bgMusic.volume = 0.15;
                setTimeout(() => {
                    bgMusic.volume = 0.6;
                    silenceActive = false;
                }, 3000);
            }
        }

        // CONNECTION
        if (sectionId === 'sec-connection' && !connectionTriggered && userName) {
            connectionTriggered = true;
            setTimeout(() => {
                new Typed('#you-matter-text', {
                    strings: [`<span class="highlight-gold">${userName}</span><br>you truly matter 💫`],
                    typeSpeed: 60,
                    showCursor: false
                });
            }, 800); // Wait medium duration
        }

        // CLIMAX
        if (sectionId === 'sec-climax') {
            if (!climaxTriggered && userName) {
                climaxTriggered = true;
                document.getElementById('greeting-title').textContent = `Happy Ugadi, ${userName}!`;

                setTimeout(() => {
                    fireworksSequence();
                }, 800);
            }
        }

        // SIGNATURE MOMENT
        if (sectionId === 'sec-surprise' && !signatureTriggered && userName) {
            signatureTriggered = true;
            document.getElementById('signature-text').innerHTML = `<span class="highlight-gold">${userName}</span>, this page was made only for you 💖`;
        }
    }

    function fireworksSequence() {
        // Fast burst, then slow floating confetti
        confetti({ startVelocity: 45, spread: 360, ticks: 60, particleCount: 150, zIndex: 100, colors: ['#FF7A18', '#8B5CF6', '#FFD700', '#ffffff'] });
    }

    // === Section 5: Gift Box Logic ===
    const giftBox = document.getElementById('gift-box');
    const giftMessage = document.getElementById('gift-message');
    const finalScroll = document.getElementById('final-scroll-indicator');

    giftBox.addEventListener('click', () => {
        if (giftOpened) return;

        giftBox.classList.add('shake');

        setTimeout(() => {
            giftBox.classList.remove('shake');
            giftBox.classList.add('opened');
            giftMessage.classList.add('visible');
            giftMessage.classList.remove('hidden');
            finalScroll.classList.remove('hidden');

            giftOpened = true;
            sparkleSound.play().catch(e => e);

            // Soft sparkle confetti falling slowly
            confetti({
                particleCount: 80, spread: 100, origin: { y: 0.6 },
                colors: ['#FFD700', '#ffffff', '#FFC0CB'], zIndex: 100,
                gravity: 0.5, ticks: 300 // Float longer
            });
        }, 400); // Fast timing
    });

    // === Setup Magic Cursor ===
    function initMagicCursor() {
        const magicCursor = document.getElementById('magic-cursor');
        if (window.matchMedia("(pointer: fine)").matches) {
            magicCursor.style.display = 'block';

            document.addEventListener('mousemove', (e) => {
                magicCursor.style.left = e.clientX + 'px';
                magicCursor.style.top = e.clientY + 'px';
                createTrailParticle(e.clientX, e.clientY);
            });

            document.addEventListener('mouseover', (e) => {
                if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.closest('.gift-container')) {
                    magicCursor.style.transform = 'translate(-50%, -50%) scale(2)';
                    magicCursor.style.background = 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(139, 92, 246,0) 70%)';
                }
            });
            document.addEventListener('mouseout', (e) => {
                if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.closest('.gift-container')) {
                    magicCursor.style.transform = 'translate(-50%, -50%) scale(1)';
                    magicCursor.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,215,0,0) 70%)';
                }
            });
        }
    }

    function createTrailParticle(x, y) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        setTimeout(() => trail.remove(), 600);
    }

    // === Setup Particles ===
    function initParticles() {
        if (typeof window.particlesJS === 'undefined') return;
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } }, // Less overcrowded
                "color": { "value": ["#FF7A18", "#FFD700", "#FFC0CB", "#8B5CF6", "#ffffff"] },
                "shape": { "type": ["circle", "star"], "stroke": { "width": 0 } },
                "opacity": { "value": 0.3, "random": true, "anim": { "enable": true, "speed": 1 } }, // Softer
                "size": { "value": 3, "random": true, "anim": { "enable": true, "speed": 2 } },
                "line_linked": { "enable": false },
                "move": { "enable": true, "speed": 0.5, "direction": "top", "random": true, "out_mode": "out" } // Slower
            },
            "retina_detect": true
        });
    }
});
