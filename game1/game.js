// ============================================================
// Glubby – Cuida el Agua  |  Game Logic
// ============================================================

(function () {
    'use strict';

    // ---- DOM References ----
    const sceneIntro = document.getElementById('scene-intro');
    const sceneGame  = document.getElementById('scene-game');
    const sceneEnd   = document.getElementById('scene-end');

    const speechText    = document.getElementById('speech-text');
    const speechBubble  = document.getElementById('speech-bubble');
    const btnNext       = document.getElementById('btn-next');

    const progressFill  = document.getElementById('progress-bar-fill');
    const progressCount = document.getElementById('progress-bar-count');

    const speechTextEnd   = document.getElementById('speech-text-end');
    const speechBubbleEnd = document.getElementById('speech-bubble-end');

    // ---- Intro dialogue ----
    const dialogues = [
        'La vida en el bosque depende principalmente de un río sano. El agua limpia es el punto de partida de toda la red alimentaria.',
        'Como ves, el bosque en el que me encuentro está limpio y lleno de vida, pero este no es el caso de todos los bosques.',
        '¿Quieres acompañarme a darle vida a un nuevo bosque?'
    ];

    let currentDialogue = 0;
    let isTyping = false;
    const TOTAL_TRASH = 12;
    let trashRemoved = 0;

    // ============================================================
    // TYPEWRITER EFFECT
    // ============================================================
    function typeText(element, text, speed = 35) {
        return new Promise((resolve) => {
            element.textContent = '';
            element.classList.remove('done');
            isTyping = true;
            let i = 0;
            const interval = setInterval(() => {
                element.textContent += text[i];
                i++;
                if (i >= text.length) {
                    clearInterval(interval);
                    element.classList.add('done');
                    isTyping = false;
                    resolve();
                }
            }, speed);
        });
    }

    // ============================================================
    // SCENE TRANSITIONS
    // ============================================================
    function switchScene(from, to) {
        // Create flash overlay
        const flash = document.createElement('div');
        flash.className = 'flash-overlay';
        document.getElementById('game-container').appendChild(flash);
        setTimeout(() => flash.remove(), 900);

        from.classList.remove('active');
        to.classList.add('active');
    }

    // ============================================================
    // SCENE 1: INTRO
    // ============================================================
    function initIntro() {
        btnNext.style.display = 'none';
        typeText(speechText, dialogues[0]).then(() => {
            btnNext.style.display = '';
        });
    }

    btnNext.addEventListener('click', () => {
        if (isTyping) return; // Don't skip while typing

        currentDialogue++;

        if (currentDialogue < dialogues.length) {
            // Hide button while text types
            btnNext.style.display = 'none';

            // Animate bubble
            speechBubble.style.animation = 'none';
            void speechBubble.offsetHeight; // reflow
            speechBubble.style.animation = 'bubbleAppear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';

            typeText(speechText, dialogues[currentDialogue]).then(() => {
                // On last dialogue, change button text
                if (currentDialogue === dialogues.length - 1) {
                    btnNext.textContent = '¡Vamos!';
                    btnNext.classList.add('pulse');
                }
                btnNext.style.display = '';
            });
        } else {
            // Switch to game scene
            switchScene(sceneIntro, sceneGame);
            initGame();
        }
    });

    // ============================================================
    // SCENE 2: GAME – Drag and Drop
    // ============================================================
    // The river water area covers roughly the centre of the in_game.png
    // We'll place trash bags randomly inside the water area
    const trashPositions = [
        { left: 22, top: 25 },
        { left: 35, top: 32 },
        { left: 48, top: 22 },
        { left: 60, top: 30 },
        { left: 72, top: 26 },
        { left: 28, top: 45 },
        { left: 42, top: 50 },
        { left: 55, top: 42 },
        { left: 68, top: 48 },
        { left: 30, top: 62 },
        { left: 50, top: 65 },
        { left: 63, top: 58 }
    ];

    function initGame() {
        const trashBags = document.querySelectorAll('.trash-bag');
        trashBags.forEach((bag, i) => {
            const pos = trashPositions[i];
            bag.style.left = pos.left + '%';
            bag.style.top  = pos.top + '%';
            makeDraggable(bag);
        });
    }

    function makeDraggable(el) {
        let offsetX = 0, offsetY = 0;
        let isDragging = false;
        let startX = 0, startY = 0;

        // Get the game scene bounding rect
        function getContainerRect() {
            return sceneGame.getBoundingClientRect();
        }

        // ---- MOUSE EVENTS ----
        el.addEventListener('mousedown', (e) => {
            e.preventDefault();
            startDrag(e.clientX, e.clientY, el);
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveDrag(e.clientX, e.clientY, el);
        });

        document.addEventListener('mouseup', () => {
            if (!isDragging) return;
            endDrag(el);
        });

        // ---- TOUCH EVENTS ----
        el.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            startDrag(touch.clientX, touch.clientY, el);
        }, { passive: false });

        document.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const touch = e.touches[0];
            moveDrag(touch.clientX, touch.clientY, el);
        }, { passive: false });

        document.addEventListener('touchend', () => {
            if (!isDragging) return;
            endDrag(el);
        });

        function startDrag(clientX, clientY, element) {
            isDragging = true;
            element.classList.add('dragging');
            const rect = element.getBoundingClientRect();
            offsetX = clientX - rect.left;
            offsetY = clientY - rect.top;
        }

        function moveDrag(clientX, clientY, element) {
            const container = getContainerRect();
            let newLeft = clientX - container.left - offsetX;
            let newTop  = clientY - container.top  - offsetY;

            // Clamp within container
            newLeft = Math.max(0, Math.min(newLeft, container.width - element.offsetWidth));
            newTop  = Math.max(0, Math.min(newTop, container.height - element.offsetHeight));

            element.style.left = newLeft + 'px';
            element.style.top  = newTop  + 'px';

            // Highlight drop zones when near the banks
            const leftZone  = document.getElementById('drop-zone-left');
            const rightZone = document.getElementById('drop-zone-right');
            const elCenterX = newLeft + element.offsetWidth / 2;
            const threshold = container.width * 0.12;

            if (elCenterX < threshold) {
                leftZone.classList.add('highlight');
            } else {
                leftZone.classList.remove('highlight');
            }

            if (elCenterX > container.width - threshold) {
                rightZone.classList.add('highlight');
            } else {
                rightZone.classList.remove('highlight');
            }
        }

        function endDrag(element) {
            isDragging = false;
            element.classList.remove('dragging');

            // Remove zone highlights
            document.getElementById('drop-zone-left').classList.remove('highlight');
            document.getElementById('drop-zone-right').classList.remove('highlight');

            // Check if the bag was dragged to the banks (left or right ~12%)
            const container = getContainerRect();
            const elRect    = element.getBoundingClientRect();
            const elCenterX = elRect.left + elRect.width / 2 - container.left;
            const bankThreshold = container.width * 0.14;

            if (elCenterX < bankThreshold || elCenterX > container.width - bankThreshold) {
                removeTrash(element);
            }
        }
    }

    function removeTrash(element) {
        element.classList.add('removed');
        trashRemoved++;

        // Celebrate particles
        spawnParticles(element);

        // Update progress bar
        const pct = (trashRemoved / TOTAL_TRASH) * 100;
        progressFill.style.height = pct + '%';
        progressCount.textContent = trashRemoved + ' / ' + TOTAL_TRASH;

        if (trashRemoved >= TOTAL_TRASH) {
            progressFill.classList.add('complete');
            // Short delay then transition to end scene
            setTimeout(() => {
                switchScene(sceneGame, sceneEnd);
                initEnd();
            }, 1200);
        }
    }

    function spawnParticles(element) {
        const rect = element.getBoundingClientRect();
        const containerRect = document.getElementById('game-container').getBoundingClientRect();
        const colors = ['#4ab464', '#7ee89a', '#f5a623', '#ffd700', '#4fc3f7', '#fff'];

        for (let i = 0; i < 12; i++) {
            const p = document.createElement('div');
            p.className = 'celebration-particle';
            p.style.left = (rect.left - containerRect.left + rect.width / 2 + (Math.random() - 0.5) * 40) + 'px';
            p.style.top  = (rect.top  - containerRect.top  + rect.height / 2) + 'px';
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            p.style.width  = (6 + Math.random() * 8) + 'px';
            p.style.height = p.style.width;
            p.style.animationDuration = (1.2 + Math.random() * 1.2) + 's';
            sceneGame.appendChild(p);
            setTimeout(() => p.remove(), 2500);
        }
    }

    // ============================================================
    // SCENE 3: ENDING
    // ============================================================
    function initEnd() {
        const endText = 'Felicitaciones, has limpiado el río. Has llenado de vida el nuevo bosque y gracias a ti todos los animales pueden vivir tranquilos.';
        typeText(speechTextEnd, endText, 30);
    }

    // ============================================================
    // INIT
    // ============================================================
    initIntro();

})();
