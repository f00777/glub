// ============================================================
// Glubby – Estados de la Materia  |  Game Logic (Pure CSS Layout)
// ============================================================

(function () {
    'use strict';

    const STATES = {
        solid: {
            name: 'solid',
            storyTitle: 'Estado Sólido',
            storyBody: 'Este no es mi estado natural, si sigo aquí mucho tiempo me voy a congelar',
            moleculeText: 'En el estado sólido, las moléculas se encuentran muy juntas, lo suficiente para crear una estructura con una forma determinada',
            dotId: 'dot-solid'
        },
        liquid: {
            name: 'liquid',
            storyTitle: 'Estado Líquido',
            storyBody: 'Estoy flotando, este es mi estado natural, el estado líquido ¡Me gusta!',
            moleculeText: 'Aquí las moléculas se encuentran ligeramente separadas, lo suficiente para que en este estado, la materia se adapte a su recipiente',
            dotId: 'dot-liquid'
        },
        gas: {
            name: 'gas',
            storyTitle: 'Estado Gaseoso',
            storyBody: 'Este no es mi estado natural, si sigo aquí mucho tiempo me voy a evaporar',
            moleculeText: 'En este estado las moléculas están muy separadas entre ellas, de esta forma pueden moverse libremente ocupando todo el espacio disponible, por eso los gases se expanden para llenar cualquier recipiente',
            dotId: 'dot-gas'
        }
    };

    // DOM Elements
    const storyTitle    = document.getElementById('story-title');
    const storyBody     = document.getElementById('story-body');
    const moleculeText  = document.getElementById('molecule-text');
    const glubbySprite  = document.getElementById('glubby-sprite');
    const glassBowl     = document.getElementById('glass-bowl');
    
    const tempKnob      = document.getElementById('temp-knob');
    const tempTrack     = document.getElementById('temp-track');
    const playBtn       = document.getElementById('play-btn');

    const dotSolid  = document.getElementById('dot-solid');
    const dotLiquid = document.getElementById('dot-liquid');
    const dotGas    = document.getElementById('dot-gas');

    const moleculeContainer = document.getElementById('molecule-container');

    // State Variables
    let currentState = 'liquid';
    let selectedState = 'liquid';
    let knobValue = 0.5;

    // ============================================================
    // CSS MOLECULES SYSTEM
    // ============================================================
    const numParticles = 40;
    const particles = [];

    function initMolecules() {
        moleculeContainer.innerHTML = '';
        for (let i = 0; i < numParticles; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            moleculeContainer.appendChild(p);
            
            // Give them random starting positions
            particles.push({
                element: p,
                x: 50,
                y: 50,
                vx: 0,
                vy: 0,
                targetX: 50,
                targetY: 50,
                id: i
            });
        }
        
        // Start animation loop
        requestAnimationFrame(updateMolecules);
        arrangeMolecules('liquid');
    }

    function arrangeMolecules(state) {
        const rows = 5;
        const cols = 8;
        
        particles.forEach((p, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;
            
            if (state === 'solid') {
                // Tightly packed crystal structure
                p.targetX = 25 + (col * 8);
                p.targetY = 25 + (row * 12) + (col % 2 === 0 ? 6 : 0); // Hexagonal packing
            } 
            else if (state === 'liquid') {
                // Loosely clumped at the bottom
                p.targetX = 20 + Math.random() * 60;
                p.targetY = 50 + Math.random() * 40;
            }
            else if (state === 'gas') {
                // Spread out completely
                p.targetX = 5 + Math.random() * 90;
                p.targetY = 5 + Math.random() * 90;
            }
        });
    }

    function updateMolecules() {
        particles.forEach(p => {
            // Apply different physics based on state
            if (currentState === 'solid') {
                // Vibrate slightly in place
                const vibrX = (Math.random() - 0.5) * 1;
                const vibrY = (Math.random() - 0.5) * 1;
                
                // Move towards target
                p.x += (p.targetX - p.x) * 0.1 + vibrX;
                p.y += (p.targetY - p.y) * 0.1 + vibrY;
            } 
            else if (currentState === 'liquid') {
                // Gently flow and slide
                p.vx += (Math.random() - 0.5) * 0.2;
                p.vy += (Math.random() - 0.5) * 0.2;
                
                // Pull towards bottom center
                p.vx += (50 - p.x) * 0.001;
                p.vy += (80 - p.y) * 0.005;
                
                // Friction
                p.vx *= 0.95;
                p.vy *= 0.95;
                
                p.x += p.vx;
                p.y += p.vy;
                
                // Boundaries
                if (p.x < 10 || p.x > 90) p.vx *= -1;
                if (p.y < 30 || p.y > 90) p.vy *= -1;
                
                // Enforce container loosely
                p.x = Math.max(10, Math.min(90, p.x));
                p.y = Math.max(30, Math.min(90, p.y));
            } 
            else if (currentState === 'gas') {
                // High energy bouncing
                p.vx += (Math.random() - 0.5) * 1.5;
                p.vy += (Math.random() - 0.5) * 1.5;
                
                p.x += p.vx;
                p.y += p.vy;
                
                // Hard boundaries with bounce
                if (p.x <= 2 || p.x >= 90) { p.vx *= -1; p.x = p.x <= 2 ? 2 : 90; }
                if (p.y <= 2 || p.y >= 90) { p.vy *= -1; p.y = p.y <= 2 ? 2 : 90; }
            }

            // Apply to DOM
            p.element.style.left = p.x + '%';
            p.element.style.top = p.y + '%';
        });
        
        requestAnimationFrame(updateMolecules);
    }


    // ============================================================
    // STATE MANAGEMENT
    // ============================================================
    function applyState(stateName) {
        const state = STATES[stateName];
        if (!state) return;

        currentState = stateName;

        // Update texts
        storyTitle.textContent = state.storyTitle;
        storyBody.textContent = state.storyBody;
        moleculeText.textContent = state.moleculeText;

        // Text animation
        storyBody.style.animation = 'none';
        void storyBody.offsetHeight;
        storyBody.style.animation = 'fadeInText 0.5s ease';

        // Update classes
        moleculeContainer.className = 'molecule-container state-' + stateName;
        glubbySprite.className = 'glubby-sprite state-' + stateName;
        glassBowl.className = 'glass-bowl state-' + stateName;

        // Update molecules target positions
        arrangeMolecules(stateName);

        // Update dots
        dotSolid.classList.toggle('active', stateName === 'solid');
        dotLiquid.classList.toggle('active', stateName === 'liquid');
        dotGas.classList.toggle('active', stateName === 'gas');

        playBtn.classList.remove('pending');
    }

    // ============================================================
    // SLIDER LOGIC
    // ============================================================
    function getStateFromVal(val) {
        if (val < 0.3) return 'solid';
        if (val > 0.7) return 'gas';
        return 'liquid';
    }

    function snapVal(val) {
        if (val < 0.3) return 0;
        if (val > 0.7) return 1;
        return 0.5;
    }

    function updateKnob(val) {
        knobValue = val;
        tempKnob.style.left = (val * 100) + '%';

        const st = getStateFromVal(val);
        tempKnob.className = 'temp-knob state-' + st;
        selectedState = st;

        if (selectedState !== currentState) {
            playBtn.classList.add('pending');
        } else {
            playBtn.classList.remove('pending');
        }
    }

    let isDragging = false;

    function handleDrag(e) {
        const bounds = tempTrack.getBoundingClientRect();
        // Handle both mouse and touch events
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const raw = (clientX - bounds.left) / bounds.width;
        updateKnob(Math.max(0, Math.min(1, raw)));
    }

    tempKnob.addEventListener('mousedown', () => { isDragging = true; });
    document.addEventListener('mousemove', (e) => { if (isDragging) handleDrag(e); });
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            updateKnob(snapVal(knobValue));
        }
    });

    tempKnob.addEventListener('touchstart', () => { isDragging = true; }, { passive: true });
    document.addEventListener('touchmove', (e) => { if (isDragging) handleDrag(e); }, { passive: true });
    document.addEventListener('touchend', () => {
        if (isDragging) {
            isDragging = false;
            updateKnob(snapVal(knobValue));
        }
    });

    tempTrack.addEventListener('click', (e) => {
        if (isDragging) return;
        handleDrag(e);
        updateKnob(snapVal(knobValue));
    });

    playBtn.addEventListener('click', () => {
        if (selectedState !== currentState) applyState(selectedState);
    });

    // ============================================================
    // INITIALIZATION
    // ============================================================
    const style = document.createElement('style');
    style.textContent = `@keyframes fadeInText { 0% { opacity: 0; transform: translateY(5px); } 100% { opacity: 1; transform: translateY(0); } }`;
    document.head.appendChild(style);

    initMolecules();
    applyState('liquid');
    updateKnob(0.5);

})();
