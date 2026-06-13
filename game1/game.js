// ============================================================
// Glubby – Cuida el Agua  |  Game Logic
// ============================================================

(function () {
    'use strict';

    // ---- DOM References ----
    const sceneIntro = document.getElementById('scene-intro');
    const sceneGame  = document.getElementById('scene-game');
    const sceneEnd   = document.getElementById('scene-end');

    // Mission 2 scenes
    const sceneM2Intro   = document.getElementById('scene-m2-intro');
    const sceneM2Game    = document.getElementById('scene-m2-game');
    const sceneFinalEnd  = document.getElementById('scene-final-end');

    const speechText    = document.getElementById('speech-text');
    const speechBubble  = document.getElementById('speech-bubble');
    const btnNext       = document.getElementById('btn-next');

    const progressFill  = document.getElementById('progress-bar-fill');
    const progressCount = document.getElementById('progress-bar-count');

    const speechTextEnd   = document.getElementById('speech-text-end');
    const speechBubbleEnd = document.getElementById('speech-bubble-end');
    const btnNextM2       = document.getElementById('btn-next-m2');

    // Mission 2 intro
    const speechTextM2Intro   = document.getElementById('speech-text-m2-intro');
    const speechBubbleM2Intro = document.getElementById('speech-bubble-m2-intro');
    const btnNextM2Intro      = document.getElementById('btn-next-m2-intro');

    // Mission 2 game
    const m2TrashArea      = document.getElementById('m2-trash-area');
    const m2ProgressFill   = document.getElementById('m2-progress-fill');
    const m2ProgressCount  = document.getElementById('m2-progress-count');

    // Final ending
    const speechTextFinalEnd = document.getElementById('speech-text-final-end');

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
    // SCENE 3: ENDING (Mission 1 – now transitions to Mission 2)
    // ============================================================
    function initEnd() {
        const endText = 'Felicitaciones, has limpiado el río. Has llenado de vida el nuevo bosque y gracias a ti todos los animales pueden vivir tranquilos.';
        typeText(speechTextEnd, endText, 30).then(() => {
            // Show "Siguiente Misión" button after text finishes
            btnNextM2.style.display = '';
            btnNextM2.classList.add('pulse');
        });
    }

    // Transition from end scene to Mission 2 intro
    btnNextM2.addEventListener('click', () => {
        if (isTyping) return;
        btnNextM2.style.display = 'none';
        switchScene(sceneEnd, sceneM2Intro);
        initM2Intro();
    });

    // ============================================================
    // SCENE 4: MISSION 2 INTRO – Landscape, Rabbit & Acorns
    // ============================================================
    const m2Dialogues = [
        'Los animales deben alimentarse de plantas sanas para sobrevivir',
        'Pero también deben hidratarse para recuperar totalmente su energía',
        'El problema es que el agua está bajo ataque constante',
        'En la siguiente misión, deberás evitar que los deshechos lleguen al agua que consumen los animales'
    ];

    let m2CurrentDialogue = 0;
    let rabbitAnimInterval = null;
    let acornSpawnInterval = null;

    function initM2Intro() {
        m2CurrentDialogue = 0;

        // Start rabbit animation (alternating frames)
        startRabbitAnimation();

        // Start acorns falling from tree
        startAcornsFalling();

        // Start dialogue
        btnNextM2Intro.style.display = 'none';
        typeText(speechTextM2Intro, m2Dialogues[0]).then(() => {
            btnNextM2Intro.style.display = '';
        });
    }

    function startRabbitAnimation() {
        const frame1 = document.getElementById('rabbit-frame-1');
        const frame2 = document.getElementById('rabbit-frame-2');
        let showFrame1 = true;

        rabbitAnimInterval = setInterval(() => {
            showFrame1 = !showFrame1;
            frame1.style.opacity = showFrame1 ? '1' : '0';
            frame2.style.opacity = showFrame1 ? '0' : '1';
        }, 500);
    }

    function startAcornsFalling() {
        const container = document.getElementById('acorns-container');

        function spawnAcorn() {
            const acorn = document.createElement('img');
            acorn.src = 'mision2/bellota.png';
            acorn.alt = 'Bellota';
            acorn.className = 'acorn';

            // Random horizontal position around the tree trunk area (35%-60%)
            const leftPos = 35 + Math.random() * 25;
            acorn.style.left = leftPos + '%';

            // Start from tree canopy area (~10%-20% from top)
            acorn.style.top = (8 + Math.random() * 12) + '%';

            // Random fall duration
            const duration = 2.5 + Math.random() * 2;
            acorn.style.animationDuration = duration + 's';

            container.appendChild(acorn);

            // Remove after animation
            setTimeout(() => {
                if (acorn.parentNode) acorn.remove();
            }, duration * 1000 + 200);
        }

        // Spawn acorns periodically
        spawnAcorn();
        acornSpawnInterval = setInterval(spawnAcorn, 1200);
    }

    function stopM2IntroAnimations() {
        if (rabbitAnimInterval) {
            clearInterval(rabbitAnimInterval);
            rabbitAnimInterval = null;
        }
        if (acornSpawnInterval) {
            clearInterval(acornSpawnInterval);
            acornSpawnInterval = null;
        }
    }

    btnNextM2Intro.addEventListener('click', () => {
        if (isTyping) return;

        m2CurrentDialogue++;

        if (m2CurrentDialogue < m2Dialogues.length) {
            btnNextM2Intro.style.display = 'none';

            // Animate bubble
            speechBubbleM2Intro.style.animation = 'none';
            void speechBubbleM2Intro.offsetHeight;
            speechBubbleM2Intro.style.animation = 'bubbleAppear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';

            typeText(speechTextM2Intro, m2Dialogues[m2CurrentDialogue]).then(() => {
                if (m2CurrentDialogue === m2Dialogues.length - 1) {
                    btnNextM2Intro.textContent = '¡Vamos!';
                    btnNextM2Intro.classList.add('pulse');
                }
                btnNextM2Intro.style.display = '';
            });
        } else {
            // Transition to Mission 2 Game
            stopM2IntroAnimations();
            switchScene(sceneM2Intro, sceneM2Game);
            initM2Game();
        }
    });

    // ============================================================
    // SCENE 5: MISSION 2 GAME – Falling Trash Click Game
    // ============================================================
    const M2_TOTAL_SCORE = 10;
    let m2Score = 0;
    let m2GameActive = false;
    let m2SpawnInterval = null;
    let m2FallingTrash = [];

    function initM2Game() {
        m2Score = 0;
        m2GameActive = true;
        m2FallingTrash = [];
        updateM2Progress();

        // Start spawning trash
        m2SpawnInterval = setInterval(spawnFallingTrash, 1200);

        // Spawn first piece immediately
        spawnFallingTrash();
    }

    function spawnFallingTrash() {
        if (!m2GameActive) return;

        const containerRect = sceneM2Game.getBoundingClientRect();

        const trash = document.createElement('img');
        trash.src = 'mision2/basura_sprite.png';
        trash.alt = 'Desecho';
        trash.className = 'm2-falling-trash';

        // Random horizontal position (leaving margins for the progress bar on left)
        // The waterfall takes up most of the image, so allow trash across 15%-90%
        const leftPercent = 15 + Math.random() * 70;
        trash.style.left = leftPercent + '%';

        // Start from about 25% from the top (after the top of the waterfall)
        trash.style.top = '20%';

        // Fall speed — challenging but manageable
        const fallDuration = 3000 + Math.random() * 1500; // 3-4.5 seconds

        m2TrashArea.appendChild(trash);

        // Animate falling using requestAnimationFrame for smooth movement
        const startTime = Date.now();
        const startTop = 20; // starting at 20% from top
        const endTop = 100;  // falls to bottom

        const trashData = {
            element: trash,
            startTime: startTime,
            fallDuration: fallDuration,
            startTop: startTop,
            endTop: endTop,
            removed: false
        };

        m2FallingTrash.push(trashData);

        // Click handler
        function onTrashClick(e) {
            e.preventDefault();
            e.stopPropagation();
            if (trashData.removed) return;
            trashData.removed = true;

            trash.classList.add('popped');

            // Spawn celebration particles
            spawnM2Particles(trash);

            // Increment score
            m2Score++;
            if (m2Score > M2_TOTAL_SCORE) m2Score = M2_TOTAL_SCORE;
            updateM2Progress();

            // Remove after pop animation
            setTimeout(() => {
                if (trash.parentNode) trash.remove();
            }, 400);

            // Check win
            if (m2Score >= M2_TOTAL_SCORE) {
                endM2Game();
            }

            trash.removeEventListener('click', onTrashClick);
            trash.removeEventListener('touchstart', onTrashTouch);
        }

        function onTrashTouch(e) {
            e.preventDefault();
            onTrashClick(e);
        }

        trash.addEventListener('click', onTrashClick);
        trash.addEventListener('touchstart', onTrashTouch, { passive: false });
    }

    // Animation loop for falling trash
    function m2AnimationLoop() {
        if (!m2GameActive) return;

        const now = Date.now();

        for (let i = m2FallingTrash.length - 1; i >= 0; i--) {
            const td = m2FallingTrash[i];
            if (td.removed) continue;

            const elapsed = now - td.startTime;
            const progress = Math.min(elapsed / td.fallDuration, 1);
            const currentTop = td.startTop + (td.endTop - td.startTop) * progress;

            td.element.style.top = currentTop + '%';

            // If reached the bottom
            if (progress >= 1) {
                td.removed = true;

                // Penalty: lose a point (but never below 0)
                m2Score = Math.max(0, m2Score - 1);
                updateM2Progress();

                // Fade out at bottom
                td.element.style.transition = 'opacity 0.3s ease';
                td.element.style.opacity = '0';
                td.element.style.pointerEvents = 'none';

                setTimeout(() => {
                    if (td.element.parentNode) td.element.remove();
                }, 300);
            }
        }

        // Clean up removed items from array periodically
        if (m2FallingTrash.length > 20) {
            m2FallingTrash = m2FallingTrash.filter(td => !td.removed);
        }

        requestAnimationFrame(m2AnimationLoop);
    }

    // Start the animation loop when M2 game starts
    const origInitM2Game = initM2Game;
    initM2Game = function() {
        origInitM2Game();
        requestAnimationFrame(m2AnimationLoop);
    };

    function updateM2Progress() {
        const pct = Math.max(0, (m2Score / M2_TOTAL_SCORE) * 100);
        m2ProgressFill.style.height = pct + '%';
        m2ProgressCount.textContent = m2Score + ' / ' + M2_TOTAL_SCORE;

        if (m2Score >= M2_TOTAL_SCORE) {
            m2ProgressFill.classList.add('complete');
        } else {
            m2ProgressFill.classList.remove('complete');
        }
    }

    function endM2Game() {
        m2GameActive = false;

        if (m2SpawnInterval) {
            clearInterval(m2SpawnInterval);
            m2SpawnInterval = null;
        }

        // Clear remaining trash
        m2FallingTrash.forEach(td => {
            if (!td.removed && td.element.parentNode) {
                td.element.style.transition = 'opacity 0.3s ease';
                td.element.style.opacity = '0';
                setTimeout(() => {
                    if (td.element.parentNode) td.element.remove();
                }, 300);
            }
        });
        m2FallingTrash = [];

        // Transition to final ending
        setTimeout(() => {
            switchScene(sceneM2Game, sceneFinalEnd);
            initFinalEnd();
        }, 1200);
    }

    function spawnM2Particles(element) {
        const rect = element.getBoundingClientRect();
        const containerRect = document.getElementById('game-container').getBoundingClientRect();
        const colors = ['#4ab464', '#7ee89a', '#4fc3f7', '#ffd700', '#ff6b6b', '#fff'];

        for (let i = 0; i < 8; i++) {
            const p = document.createElement('div');
            p.className = 'celebration-particle';
            p.style.left = (rect.left - containerRect.left + rect.width / 2 + (Math.random() - 0.5) * 30) + 'px';
            p.style.top  = (rect.top  - containerRect.top  + rect.height / 2) + 'px';
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            p.style.width  = (5 + Math.random() * 7) + 'px';
            p.style.height = p.style.width;
            p.style.animationDuration = (1 + Math.random() * 1) + 's';
            sceneM2Game.appendChild(p);
            setTimeout(() => p.remove(), 2200);
        }
    }

    // ============================================================
    // SCENE 6: FINAL ENDING – "Felicidades" + Siguiente button
    // ============================================================
    const btnNextGifEnd = document.getElementById('btn-next-gif-end');

    function initFinalEnd() {
        const text = 'Felicidades, has completado ambas misiones';
        typeText(speechTextFinalEnd, text, 30).then(() => {
            btnNextGifEnd.style.display = '';
            btnNextGifEnd.classList.add('pulse');
        });
    }

    btnNextGifEnd.addEventListener('click', () => {
        if (isTyping) return;
        btnNextGifEnd.style.display = 'none';
        switchScene(sceneFinalEnd, sceneGifEnd);
        initGifEnd();
    });

    // ============================================================
    // SCENE 7: GIF EPILOGUE – Decomposer dialogues
    // ============================================================
    const sceneGifEnd          = document.getElementById('scene-gif-end');
    const speechTextGifEnd     = document.getElementById('speech-text-gif-end');
    const speechBubbleGifEnd   = document.getElementById('speech-bubble-gif-end');
    const btnNextGifDialogue   = document.getElementById('btn-next-gif-dialogue');
    const gifEndBg             = document.getElementById('gif-end-bg');

    const gifDialogues = [
        'Miren con atención el suelo... allí entre las hojas y los restos que dejaron los animales',
        'Miles de hongos y bacterias están despertando bajo nuestros pies para realizar la limpieza final',
        'Ellos son los encargados de transformar esos restos orgánicos en nutrientes nuevos para que la tierra vuelva a ser fértil',
        'Para que estos diminutos héroes puedan trabajar, necesitan que el suelo mantenga su humedad',
        'Sin el agua que cuidamos y filtramos juntos, ellos no podrían reciclar la vida. Gracias a que protegimos cada gota, hoy los descomponedores pueden cerrar el ciclo perfecto, devolviéndole a las plantas de la primera misión toda la energía necesaria para volver a brotar.',
        '¡Recuerden siempre que en la naturaleza nada se pierde, todo se transforma gracias al agua!'
    ];

    let gifCurrentDialogue = 0;

    function initGifEnd() {
        gifCurrentDialogue = 0;

        // Force the GIF to play once by reloading its src and
        // preventing loop via a canvas freeze after it finishes.
        // GIF will play through naturally; we just reload it fresh.
        const gifSrc = gifEndBg.src;
        gifEndBg.src = '';
        gifEndBg.src = gifSrc;

        // Start first dialogue
        btnNextGifDialogue.style.display = 'none';
        typeText(speechTextGifEnd, gifDialogues[0]).then(() => {
            btnNextGifDialogue.style.display = '';
        });
    }

    btnNextGifDialogue.addEventListener('click', () => {
        if (isTyping) return;

        gifCurrentDialogue++;

        if (gifCurrentDialogue < gifDialogues.length) {
            btnNextGifDialogue.style.display = 'none';

            // Animate bubble
            speechBubbleGifEnd.style.animation = 'none';
            void speechBubbleGifEnd.offsetHeight;
            speechBubbleGifEnd.style.animation = 'bubbleAppear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';

            typeText(speechTextGifEnd, gifDialogues[gifCurrentDialogue]).then(() => {
                // On the last dialogue, hide the button (game is over)
                if (gifCurrentDialogue === gifDialogues.length - 1) {
                    // Don't show button – game ends here
                } else {
                    btnNextGifDialogue.style.display = '';
                }
            });
        }
    });

    // ============================================================
    // INIT
    // ============================================================
    initIntro();

})();
