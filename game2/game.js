// ============================================================
// Glubby – Archivo Tierra  |  Game Logic
// ============================================================

(function () {
    'use strict';

    // ---- DOM References ----
    const sceneSpace = document.getElementById('scene-space');
    const sceneNave  = document.getElementById('scene-nave');
    const sceneEnd   = document.getElementById('scene-end');

    const spaceText      = document.getElementById('space-text');
    const btnNextSpace   = document.getElementById('btn-next-space');

    const scoreValue     = document.getElementById('score-value');
    const levelValue     = document.getElementById('level-value');
    const bubbleGlubby   = document.getElementById('bubble-glubby');
    const bubbleGlubbyTx = document.getElementById('bubble-glubby-text');
    const bubbleAura     = document.getElementById('bubble-aura');
    const bubbleAuraTx   = document.getElementById('bubble-aura-text');
    const btnNextNave    = document.getElementById('btn-next-nave');
    const optionsContainer = document.getElementById('options-container');
    const optionsGrid    = document.getElementById('options-grid');
    const feedbackOverlay = document.getElementById('feedback-overlay');
    const feedbackIcon   = document.getElementById('feedback-icon');
    const feedbackText   = document.getElementById('feedback-text');

    const endTitle       = document.getElementById('end-title');
    const endText        = document.getElementById('end-text');
    const endScoreValue  = document.getElementById('end-score-value');

    // ---- State ----
    let score = 0;
    let currentStep = 0;
    let isTyping = false;

    // ============================================================
    // GAME SCRIPT – Dialogue steps & riddles
    // ============================================================
    // Types: 'glubby', 'aura', 'riddle'
    // For riddles: options array, correctIndex (0-based)
    const gameScript = [
        // === NIVEL 1: Sistema Vital ===
        { type: 'level', level: 1 },
        {
            type: 'glubby',
            text: '¡Atención, Tripulantes! Hemos alcanzado la órbita estable. Mi misión es compilar el "Archivo Tierra", pero los escáneres de la nave están encriptados. AURA, inicializa el sistema.'
        },
        {
            type: 'aura',
            text: 'Bienvenido, Glubby. Para reactivar la telemetría, los Tripulantes deben resolver el encriptado del Sistema Vital. Activando Secuencia de Seguridad.'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'Soy un escudo de gas que a los meteoros hace frenar, un gran manto líquido donde la vida aprendió a nadar, y una base de roca dura sobre la cual puedes caminar. Tripulantes, ¿cuáles son nuestros tres nombres formales?',
            options: [
                'Atmósfera, Hidrósfera, Litósfera',
                'Estratósfera, Océano, Corteza',
                'Ionósfera, Acuífero, Magma',
                'Troposfera, Biosfera, Geósfera'
            ],
            correctIndex: 0
        },
        {
            type: 'glubby',
            text: '¡Bien hecho, equipo! Identificaron las tres capas correctamente.'
        },
        {
            type: 'aura',
            text: 'Capas identificadas. Pero el análisis muestra daños en su estructura. Activando clave de protección.'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'Si me llenas de humo, el planeta entero se calentará. Si llenas mis aguas de plástico, la vida se ahogará. Si excavas sin límite mi roca, el suelo colapsará. ¿Qué "medidas" deben tomar los humanos para podernos salvar?',
            options: [
                'Construir más fábricas y ciudades',
                'Reducir emisiones, reciclar, usar energías limpias, no contaminar el agua',
                'Extraer más recursos naturales rápidamente',
                'Enviar la contaminación al espacio'
            ],
            correctIndex: 1
        },
        {
            type: 'glubby',
            text: '¡Excelentes soluciones, Tripulantes! Cada acción cuenta para proteger nuestras capas.'
        },
        {
            type: 'aura',
            text: 'Medidas de protección registradas en la base de datos. Nivel 1 completado.'
        },

        // === NIVEL 2: Los Secretos del Valle (OA 17) ===
        { type: 'level', level: 2 },
        {
            type: 'glubby',
            text: '¡Miren esos bosques inmersivos! Es el Sector Umbra Nativa. Necesitamos escanear de qué está hecha esa corteza donde crecen los árboles, pero el escáner exige entender su origen primero.'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'No nací en un día, tardé miles de años en mi creación. Soy hijo del frío, del sol y de la roca en destrucción. Me mezclo con hojas muertas y bichos en descomposición. ¿Qué material formo bajo tus pies con tanta precisión?',
            options: [
                'El cemento natural',
                'El suelo y su formación',
                'La lava volcánica solidificada',
                'Las rocas sedimentarias'
            ],
            correctIndex: 1
        },
        {
            type: 'glubby',
            text: '¡Correcto! El suelo tarda miles de años en formarse. Es un recurso muy valioso.'
        },
        {
            type: 'aura',
            text: 'Correcto. Analizando componentes del suelo. Se requiere ajuste de calibración hídrica.'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'Si soy de granos grandes y amarillos, el agua se escapa de mis bolsillos. Si soy fina y pegajosa como masa, el agua se estanca y no pasa. Si tengo la mezcla perfecta y oscura, doy a las plantas vida segura. ¿Qué "capacidad" estoy midiendo con tanta soltura?',
            options: [
                'La capacidad de fotosíntesis del suelo',
                'La velocidad de crecimiento de las raíces',
                'La capacidad de retención de agua / Textura del suelo',
                'La temperatura interna del planeta'
            ],
            correctIndex: 2
        },
        {
            type: 'glubby',
            text: '¡Muy bien! La textura del suelo determina cuánta agua pueden aprovechar las plantas.'
        },
        {
            type: 'aura',
            text: 'Retención hídrica estabilizada. Alerta roja detectada en los filtros subterráneos.'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'Soy el filtro natural más grande, limpiando la lluvia que baja. Pero si viertes veneno y químicos, rompes mi caja. Lo que dejas en mi superficie, a los acuíferos subterráneos viaja. ¿Por qué es vital protegerme de la contaminación que encaja?',
            options: [
                'Porque los acuíferos son indestructibles',
                'Porque contamina las aguas subterráneas y daña las reservas hídricas',
                'Porque el suelo necesita químicos para crecer',
                'Porque la lluvia limpia todo automáticamente'
            ],
            correctIndex: 1
        },
        {
            type: 'glubby',
            text: '¡Exacto! Lo que contaminamos en la superficie llega hasta el agua subterránea. ¡Hay que cuidar cada gota!'
        },
        {
            type: 'aura',
            text: 'Peligro de contaminación comprendido. Sector Umbra Nativa escaneado con éxito.'
        },

        // === NIVEL 3: Los Devoradores de Mapas (OA 18) ===
        { type: 'level', level: 3 },
        {
            type: 'glubby',
            text: '¡El mapa se está deformando! La tierra fértil está siendo arrancada y empujada hacia el océano. ¿Quién está haciendo esto?'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'No tengo manos ni palas, pero arranco los cerros a mi antojo. A veces soplo invisible y levanto polvo rojo. A veces fluyo furioso y dejo la ladera en un despojo. Y a veces, uso grandes máquinas humanas que causan mi enojo. ¿Quiénes son mis tres agentes que causan este desalojo?',
            options: [
                'El sol, la luna y las estrellas',
                'Los terremotos, los volcanes y los tsunamis',
                'El viento, el agua y las actividades humanas',
                'La gravedad, el magnetismo y la radiación'
            ],
            correctIndex: 2
        },
        {
            type: 'glubby',
            text: '¡Exacto! El viento, el agua y nosotros mismos somos los tres agentes erosivos principales.'
        },
        {
            type: 'aura',
            text: 'Agentes erosivos confirmados. Iniciando Desafío Final. Nivel de encriptación: Máximo.'
        },
        {
            type: 'glubby',
            text: 'Tripulantes, esta es la última clave. AURA va a preguntar por la consecuencia final de este proceso. Es compleja. ¡Concéntrense en todo lo que hemos aprendido!'
        },
        {
            type: 'riddle',
            speaker: 'aura',
            text: 'Soy el fantasma de un bosque que ya no está, donde antes hubo verde, hoy solo roca quedará. Nazco cuando el "agente" arranca la capa vital sin piedad, y me llevo los nutrientes, dejando atrás la sequedad. No soy el viento, no soy el agua, soy su cruel resultado final. ¿Cómo se llama mi proceso de desgaste y cuál es mi consecuencia fatal?',
            options: [
                'Sedimentación – Se forman nuevas montañas',
                'Erosión – Pérdida de suelo fértil y desertificación',
                'Evaporación – El agua desaparece para siempre',
                'Petrificación – Las plantas se convierten en piedra'
            ],
            correctIndex: 1
        },

        // === ENDING dialogues ===
        {
            type: 'aura',
            text: 'Clave Maestra aceptada. Encriptación anulada. Archivo Tierra 100% completado. Descarga de datos hídricos y terrestres finalizada.'
        },
        {
            type: 'glubby',
            text: '¡Lo logramos! Tripulantes, gracias a ustedes descubrimos que todo está conectado. Si cuidamos el agua de la hidrósfera, el suelo de la litósfera actuará como filtro, y si plantamos árboles, el viento de la atmósfera no nos robará la tierra fértil. ¡Misión cumplida, guardianes del planeta!'
        },
        { type: 'end' }
    ];

    // ============================================================
    // TYPEWRITER EFFECT
    // ============================================================
    let currentTypingInterval = null;

    function typeText(element, text, speed = 30) {
        return new Promise((resolve) => {
            // Clear any previous interval
            if (currentTypingInterval) {
                clearInterval(currentTypingInterval);
                currentTypingInterval = null;
            }

            element.textContent = '';
            element.classList.remove('done');
            isTyping = true;
            let i = 0;

            currentTypingInterval = setInterval(() => {
                element.textContent += text[i];
                i++;
                if (i >= text.length) {
                    clearInterval(currentTypingInterval);
                    currentTypingInterval = null;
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
        const flash = document.createElement('div');
        flash.className = 'flash-overlay';
        document.getElementById('game-container').appendChild(flash);
        setTimeout(() => flash.remove(), 900);

        from.classList.remove('active');
        to.classList.add('active');
    }

    // ============================================================
    // SCENE 1: SPACE INTRO
    // ============================================================
    function initSpace() {
        typeText(spaceText, 'En algún lugar del sistema solar...').then(() => {
            btnNextSpace.classList.remove('hidden');
        });
    }

    btnNextSpace.addEventListener('click', () => {
        switchScene(sceneSpace, sceneNave);
        startDialogue();
    });

    // ============================================================
    // SCORE MANAGEMENT
    // ============================================================
    function updateScore(delta) {
        score += delta;
        if (score < 0) score = 0;
        scoreValue.textContent = score;

        // Bump animation
        scoreValue.classList.remove('bump', 'positive', 'negative');
        void scoreValue.offsetHeight; // reflow
        scoreValue.classList.add('bump');
        scoreValue.classList.add(delta > 0 ? 'positive' : 'negative');

        setTimeout(() => {
            scoreValue.classList.remove('positive', 'negative');
        }, 800);
    }

    // ============================================================
    // DIALOGUE ENGINE
    // ============================================================
    function startDialogue() {
        currentStep = 0;
        playStep();
    }

    function playStep() {
        if (currentStep >= gameScript.length) return;

        const step = gameScript[currentStep];

        // Hide everything first
        hideAllBubbles();
        optionsContainer.classList.add('hidden');
        btnNextNave.classList.add('hidden');

        switch (step.type) {
            case 'level':
                levelValue.textContent = step.level;
                currentStep++;
                playStep();
                break;

            case 'glubby':
                showGlubbyDialogue(step.text);
                break;

            case 'aura':
                showAuraDialogue(step.text);
                break;

            case 'riddle':
                showRiddle(step);
                break;

            case 'end':
                goToEnding();
                break;
        }
    }

    function hideAllBubbles() {
        bubbleGlubby.classList.add('hidden');
        bubbleAura.classList.add('hidden');
    }

    function showGlubbyDialogue(text) {
        bubbleAura.classList.add('hidden');
        bubbleGlubby.classList.remove('hidden');

        // Re-trigger animation
        bubbleGlubby.style.animation = 'none';
        void bubbleGlubby.offsetHeight;
        bubbleGlubby.style.animation = 'bubblePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';

        typeText(bubbleGlubbyTx, text).then(() => {
            btnNextNave.classList.remove('hidden');
        });
    }

    function showAuraDialogue(text) {
        bubbleGlubby.classList.add('hidden');
        bubbleAura.classList.remove('hidden');

        bubbleAura.style.animation = 'none';
        void bubbleAura.offsetHeight;
        bubbleAura.style.animation = 'bubblePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';

        typeText(bubbleAuraTx, text).then(() => {
            btnNextNave.classList.remove('hidden');
        });
    }

    function showRiddle(step) {
        // Show AURA bubble with the riddle text
        bubbleGlubby.classList.add('hidden');
        bubbleAura.classList.remove('hidden');

        bubbleAura.style.animation = 'none';
        void bubbleAura.offsetHeight;
        bubbleAura.style.animation = 'bubblePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';

        typeText(bubbleAuraTx, step.text).then(() => {
            // Show options after text finishes
            showOptions(step.options, step.correctIndex);
        });
    }

    function showOptions(options, correctIndex) {
        optionsGrid.innerHTML = '';
        optionsContainer.classList.remove('hidden');

        options.forEach((optText, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = optText;
            btn.style.animationDelay = (i * 0.1) + 's';

            btn.addEventListener('click', () => {
                handleAnswer(i, correctIndex, btn);
            });

            optionsGrid.appendChild(btn);
        });
    }

    function handleAnswer(selectedIndex, correctIndex, selectedBtn) {
        // Disable all buttons
        const allBtns = optionsGrid.querySelectorAll('.option-btn');
        allBtns.forEach(b => b.style.pointerEvents = 'none');

        // Highlight the correct answer
        allBtns[correctIndex].classList.add('correct');

        if (selectedIndex === correctIndex) {
            // Correct!
            updateScore(10);
            selectedBtn.classList.add('correct');
            showFeedback(true, '¡Correcto! +10 puntos');
        } else {
            // Incorrect
            updateScore(-5);
            selectedBtn.classList.add('incorrect');
            showFeedback(false, 'Incorrecto. -5 puntos');
        }

        // After feedback, advance to next step
        setTimeout(() => {
            hideFeedback();
            optionsContainer.classList.add('hidden');
            currentStep++;
            playStep();
        }, 2000);
    }

    function showFeedback(isCorrect, message) {
        feedbackOverlay.classList.remove('hidden', 'feedback-correct', 'feedback-incorrect');
        feedbackOverlay.classList.add(isCorrect ? 'feedback-correct' : 'feedback-incorrect');
        feedbackIcon.textContent = isCorrect ? '✅' : '❌';
        feedbackText.textContent = message;

        // Spawn particles on correct
        if (isCorrect) {
            spawnCelebration();
        }
    }

    function hideFeedback() {
        feedbackOverlay.classList.add('hidden');
    }

    // Next button for nave dialogues
    btnNextNave.addEventListener('click', () => {
        if (isTyping) return; // Don't skip while typing
        btnNextNave.classList.add('hidden');
        currentStep++;
        playStep();
    });

    // ============================================================
    // CELEBRATION PARTICLES
    // ============================================================
    function spawnCelebration() {
        const container = document.getElementById('game-container');
        const colors = ['#7ee89a', '#4a8ff7', '#ffd700', '#a29bfe', '#ff6b6b', '#00e5ff'];

        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.className = 'celebration-particle';
            p.style.left = (20 + Math.random() * 60) + '%';
            p.style.top = (10 + Math.random() * 30) + '%';
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            p.style.width = (6 + Math.random() * 10) + 'px';
            p.style.height = p.style.width;
            p.style.animationDuration = (1.2 + Math.random() * 1.5) + 's';
            container.appendChild(p);
            setTimeout(() => p.remove(), 3000);
        }
    }

    // ============================================================
    // SCENE 3: ENDING
    // ============================================================
    function goToEnding() {
        switchScene(sceneNave, sceneEnd);
        initEnd();
    }

    function initEnd() {
        endScoreValue.textContent = score;

        typeText(endTitle, '¡Misión Cumplida!', 50).then(() => {
            typeText(endText, 'Tripulantes, gracias a ustedes descubrimos que todo está conectado. Si cuidamos el agua de la hidrósfera, el suelo de la litósfera actuará como filtro, y si plantamos árboles, el viento de la atmósfera no nos robará la tierra fértil. ¡Guardianes del planeta!', 25);
        });

        // Big celebration
        setTimeout(() => spawnCelebration(), 500);
        setTimeout(() => spawnCelebration(), 1500);
        setTimeout(() => spawnCelebration(), 2500);
    }

    // ============================================================
    // INIT
    // ============================================================
    initSpace();

})();
