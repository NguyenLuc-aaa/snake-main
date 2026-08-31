
const MAP_WORLDS = {
    cyber_city: {
        id: 'cyber_city',
        name: 'Cyber City',
        icon: '🏙️',
        tag: 'NEON MATRIX',
        desc: 'Thành phố tương lai với mạng lưới ánh sáng neon xanh ngọc và tím đậm chất Cyberpunk.',
        bgColor: '#0b0e1b',
        gridColor: 'rgba(0, 255, 170, 0.05)',
        borderColor: 'rgba(0, 255, 170, 0.5)',
        borderGlow: 'rgba(0, 255, 170, 0.25)',
        wallColor: '#00ffaa',
        wallGlow: '#00ffaa',
        wallFill: 'rgba(0, 255, 170, 0.35)',
        ambientColor: '#00ffaa',
        thumbBg: 'linear-gradient(135deg, #0b0e1b, #00ffaa33, #00e5ff33)'
    },
    inferno_volcano: {
        id: 'inferno_volcano',
        name: 'Inferno Volcano',
        icon: '🌋',
        tag: 'HỎA NGỤC LỬA',
        desc: 'Nền đá núi lửa nóng chảy với vết nứt nham thạch rực sáng và tàn tro bay lượn.',
        bgColor: '#170705',
        gridColor: 'rgba(255, 68, 0, 0.09)',
        borderColor: 'rgba(255, 68, 0, 0.65)',
        borderGlow: 'rgba(255, 68, 0, 0.35)',
        wallColor: '#ff4400',
        wallGlow: '#ff2200',
        wallFill: 'rgba(255, 68, 0, 0.4)',
        ambientColor: '#ff5500',
        thumbBg: 'linear-gradient(135deg, #170705, #ff440055, #ffd70033)'
    },
    cosmic_space: {
        id: 'cosmic_space',
        name: 'Cosmic Space',
        icon: '🌌',
        tag: 'VŨ TRỤ VÔ TẬN',
        desc: 'Không gian vũ trụ sâu thẳm với hàng triệu vì sao nhấp nháy và dải ngân hà lung linh.',
        bgColor: '#050614',
        gridColor: 'rgba(181, 55, 242, 0.07)',
        borderColor: 'rgba(181, 55, 242, 0.6)',
        borderGlow: 'rgba(181, 55, 242, 0.3)',
        wallColor: '#b537f2',
        wallGlow: '#e056fd',
        wallFill: 'rgba(181, 55, 242, 0.4)',
        ambientColor: '#b537f2',
        thumbBg: 'linear-gradient(135deg, #050614, #b537f244, #00e5ff33)'
    },
    arctic_tundra: {
        id: 'arctic_tundra',
        name: 'Arctic Tundra',
        icon: '❄️',
        tag: 'BĂNG BẮC CỰC',
        desc: 'Mặt hồ băng pha lê rạn nứt tuyệt đẹp với ánh sáng cực quang xanh lam và bụi tuyết lơ lửng.',
        bgColor: '#030f1c',
        gridColor: 'rgba(0, 229, 255, 0.09)',
        borderColor: 'rgba(0, 229, 255, 0.65)',
        borderGlow: 'rgba(0, 229, 255, 0.35)',
        wallColor: '#00e5ff',
        wallGlow: '#00ffff',
        wallFill: 'rgba(0, 229, 255, 0.4)',
        ambientColor: '#00e5ff',
        thumbBg: 'linear-gradient(135deg, #030f1c, #00e5ff44, #ffffff33)'
    },
    desert_temple: {
        id: 'desert_temple',
        name: 'Desert Temple',
        icon: '🏜️',
        tag: 'KIM TỰ THÁP CỔ',
        desc: 'Khu đền sa mạc cổ đại ngập tràn cát vàng lấp lánh và hoa văn cổ tự sa thạch vàng ươm.',
        bgColor: '#1a1208',
        gridColor: 'rgba(255, 215, 0, 0.08)',
        borderColor: 'rgba(255, 215, 0, 0.6)',
        borderGlow: 'rgba(255, 215, 0, 0.3)',
        wallColor: '#ffd700',
        wallGlow: '#ffaa00',
        wallFill: 'rgba(255, 215, 0, 0.4)',
        ambientColor: '#ffd700',
        thumbBg: 'linear-gradient(135deg, #1a1208, #ffd70044, #ff8f0033)'
    },
    bio_forest: {
        id: 'bio_forest',
        name: 'Bio Forest',
        icon: '🌿',
        tag: 'RỪNG DẠ QUANG',
        desc: 'Khu rừng nguyên sinh công nghệ với thảm rêu phát quang sinh học và đom đóm dạ quang.',
        bgColor: '#04130a',
        gridColor: 'rgba(0, 255, 100, 0.08)',
        borderColor: 'rgba(0, 255, 100, 0.6)',
        borderGlow: 'rgba(0, 255, 100, 0.3)',
        wallColor: '#00ff66',
        wallGlow: '#00ffaa',
        wallFill: 'rgba(0, 255, 100, 0.4)',
        ambientColor: '#00ff66',
        thumbBg: 'linear-gradient(135deg, #04130a, #00ff6644, #00e5ff33)'
    }
};

// ==========================================
// 2. SNAKE SKINS DEFINITIONS
// ==========================================
const SNAKE_SKINS = {
    neon_cyber: {
        id: 'neon_cyber',
        name: 'Neon Cyber',
        tag: 'CYBERPUNK CLASSIC',
        desc: 'Đầu xanh lục bảo với thân gradient tím hồng chuyển sắc neon công nghệ tương lai.',
        headColor: '#00ffaa',
        headGlow: '#00ffaa',
        eyeColor: '#080a14',
        eyeGlow: null,
        particleColor: '#00ffaa',
        avatarBg: 'linear-gradient(135deg, #00ffaa, #00e5ff, #b537f2)',
        getBodyColor: (ratio, segIdx, time) => {
            const r = Math.round(0 + ratio * 181);
            const g = Math.round(255 - ratio * 150);
            const b = Math.round(170 + ratio * 85);
            return `rgb(${r}, ${g}, ${b})`;
        }
    },
    magma_dragon: {
        id: 'magma_dragon',
        name: 'Magma Dragon',
        tag: 'LỬA DUNG NHAM 🔥',
        desc: 'Đầu rồng lửa rực đỏ, thân nham thạch vàng cam rực cháy cùng hiệu ứng tàn tro lửa.',
        headColor: '#ff2a00',
        headGlow: '#ff5500',
        eyeColor: '#ffd700',
        eyeGlow: '#ffaa00',
        particleColor: '#ff6600',
        avatarBg: 'linear-gradient(135deg, #ff2a00, #ff6600, #ffd700)',
        getBodyColor: (ratio, segIdx, time) => {
            const r = Math.round(255 - ratio * 40);
            const g = Math.round(90 + (1 - ratio) * 140);
            const b = Math.round(0);
            return `rgb(${r}, ${g}, ${b})`;
        }
    },
    galaxy_cosmic: {
        id: 'galaxy_cosmic',
        name: 'Galaxy Cosmic',
        tag: 'VŨ TRỤ TINH VÂN 🌌',
        desc: 'Đầu tím huyền bí với thân dải ngân hà lấp lánh bụi sao và cực quang tím hồng.',
        headColor: '#b537f2',
        headGlow: '#e056fd',
        eyeColor: '#00ffff',
        eyeGlow: '#00e5ff',
        particleColor: '#b537f2',
        avatarBg: 'linear-gradient(135deg, #b537f2, #e056fd, #4834d4)',
        getBodyColor: (ratio, segIdx, time) => {
            const r = Math.round(181 - ratio * 110);
            const g = Math.round(55 + ratio * 120);
            const b = Math.round(242 - ratio * 30);
            return `rgb(${r}, ${g}, ${b})`;
        }
    },
    ice_blizzard: {
        id: 'ice_blizzard',
        name: 'Ice Blizzard',
        tag: 'BĂNG TUYẾT LAM ❄️',
        desc: 'Tinh thể băng bắc cực xanh lam giá lạnh phát ra hơi sương băng tuyết thanh khiết.',
        headColor: '#00e5ff',
        headGlow: '#00ffff',
        eyeColor: '#ffffff',
        eyeGlow: '#00e5ff',
        particleColor: '#00e5ff',
        avatarBg: 'linear-gradient(135deg, #ffffff, #00e5ff, #0984e3)',
        getBodyColor: (ratio, segIdx, time) => {
            const r = Math.round(0 + ratio * 80);
            const g = Math.round(229 - ratio * 80);
            const b = Math.round(255);
            return `rgb(${r}, ${g}, ${b})`;
        }
    },
    golden_emperor: {
        id: 'golden_emperor',
        name: 'Golden Emperor',
        tag: 'HOÀNG KIM 24K 👑',
        desc: 'Bộ giáp vàng ròng 24K hoàng gia lấp lánh ánh kim lộng lẫy và vương giả quý phái.',
        headColor: '#ffd700',
        headGlow: '#ffe066',
        eyeColor: '#ff2200',
        eyeGlow: '#ffd700',
        particleColor: '#ffd700',
        avatarBg: 'linear-gradient(135deg, #ffd700, #ffb300, #ff8f00)',
        getBodyColor: (ratio, segIdx, time) => {
            const r = 255;
            const g = Math.round(215 - ratio * 110);
            const b = Math.round(0 + ratio * 30);
            return `rgb(${r}, ${g}, ${b})`;
        }
    },
    chroma_rainbow: {
        id: 'chroma_rainbow',
        name: 'Chroma Rainbow',
        tag: 'CẦU VỒNG RGB 🌈',
        desc: 'Dải quang phổ 7 màu liên tục chuyển động đổi sắc theo thời gian thực như LED RGB Gaming.',
        headColor: '#ff0077',
        headGlow: '#ff0077',
        eyeColor: '#ffffff',
        eyeGlow: '#00ffff',
        particleColor: '#ff00aa',
        avatarBg: 'linear-gradient(135deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff)',
        getBodyColor: (ratio, segIdx, time) => {
            const hue = (time * 0.15 - segIdx * 12) % 360;
            return `hsl(${hue}, 100%, 55%)`;
        }
    },
    matrix_hacker: {
        id: 'matrix_hacker',
        name: 'Matrix Hacker',
        tag: 'KẺ XÂM NHẬP 👾',
        desc: 'Mã số xanh lá ma trận Hacker Terminal công nghệ kỹ thuật số tốc độ cao.',
        headColor: '#00ff41',
        headGlow: '#00ff41',
        eyeColor: '#021808',
        eyeGlow: '#00ff41',
        particleColor: '#00ff41',
        avatarBg: 'linear-gradient(135deg, #00ff41, #008f11, #003b00)',
        getBodyColor: (ratio, segIdx, time) => {
            const alpha = 1 - ratio * 0.65;
            return `rgba(0, 255, 65, ${alpha})`;
        }
    },
    shadow_phantom: {
        id: 'shadow_phantom',
        name: 'Shadow Phantom',
        tag: 'BÓNG MA BÓNG TỐI 🌑',
        desc: 'Bóng ma bóng đêm ma mị với vệt đen huyền bí và ánh mắt hồng ngọc sắc bén.',
        headColor: '#ff0055',
        headGlow: '#ff0055',
        eyeColor: '#000000',
        eyeGlow: '#ff0055',
        particleColor: '#ff0055',
        avatarBg: 'linear-gradient(135deg, #ff0055, #4a0e4e, #1a0826)',
        getBodyColor: (ratio, segIdx, time) => {
            const r = Math.round(255 - ratio * 190);
            const g = Math.round(0 + ratio * 20);
            const b = Math.round(85 + ratio * 80);
            return `rgb(${r}, ${g}, ${b})`;
        }
    }
};

// ==========================================
// 3. AUDIO SYNTHESIZER ENGINE (Web Audio API)
// ==========================================
class SoundController {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(frequency, type = 'sine', duration = 0.1, gainVal = 0.15) {
        if (!this.enabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);

            gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
            console.warn('Audio error:', e);
        }
    }

    playEat() {
        if (!this.enabled || !this.ctx) return;
        this.playTone(587.33, 'triangle', 0.08, 0.2); // D5
        setTimeout(() => this.playTone(880, 'sine', 0.12, 0.25), 60); // A5
    }

    playSpecialEat() {
        if (!this.enabled || !this.ctx) return;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
            setTimeout(() => this.playTone(freq, 'triangle', 0.1, 0.2), idx * 50);
        });
    }

    playFreezeEat() {
        if (!this.enabled || !this.ctx) return;
        this.playTone(800, 'sine', 0.2, 0.2);
        setTimeout(() => this.playTone(400, 'sine', 0.25, 0.2), 80);
    }

    playDie() {
        if (!this.enabled || !this.ctx) return;
        this.playTone(250, 'sawtooth', 0.2, 0.3);
        setTimeout(() => this.playTone(180, 'sawtooth', 0.25, 0.3), 150);
        setTimeout(() => this.playTone(90, 'sawtooth', 0.4, 0.4), 300);
    }

    playLevelUp() {
        if (!this.enabled || !this.ctx) return;
        const notes = [440, 554.37, 659.25, 880];
        notes.forEach((f, i) => setTimeout(() => this.playTone(f, 'sine', 0.15, 0.2), i * 70));
    }
}

// ==========================================
// 4. PARTICLE ENGINE
// ==========================================
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.ambientParticles = [];
    }

    createBurst(x, y, color, count = 20) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4.5 + 1.5;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: Math.random() * 3.5 + 2,
                color: color,
                alpha: 1,
                decay: Math.random() * 0.03 + 0.02
            });
        }
    }

    createTrail(x, y, color) {
        this.particles.push({
            x: x + (Math.random() - 0.5) * 6,
            y: y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            size: Math.random() * 2.5 + 1.5,
            color: color,
            alpha: 0.65,
            decay: 0.04
        });
    }

    // Ambient Environmental Particles (e.g. fire embers, snow, fireflies)
    spawnAmbient(canvasWidth, canvasHeight, mapId) {
        if (this.ambientParticles.length >= 25) return;

        let p = {
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            alpha: Math.random() * 0.7 + 0.3,
            size: Math.random() * 2.5 + 1.5
        };

        if (mapId === 'inferno_volcano') {
            p.vx = (Math.random() - 0.5) * 0.8;
            p.vy = -(Math.random() * 1.2 + 0.5); // Float upwards
            p.color = Math.random() < 0.5 ? '#ff5500' : '#ffd700';
            p.decay = 0.008;
            p.y = canvasHeight + 5;
        } else if (mapId === 'arctic_tundra') {
            p.vx = (Math.random() - 0.5) * 0.6;
            p.vy = Math.random() * 1.0 + 0.4; // Fall downwards
            p.color = '#00ffff';
            p.decay = 0.007;
            p.y = -5;
        } else if (mapId === 'cosmic_space') {
            p.vx = (Math.random() - 0.5) * 0.2;
            p.vy = (Math.random() - 0.5) * 0.2;
            p.color = Math.random() < 0.5 ? '#ffffff' : '#e056fd';
            p.decay = 0.005;
        } else if (mapId === 'bio_forest') {
            p.vx = Math.sin(Date.now() * 0.002) * 0.8;
            p.vy = (Math.random() - 0.5) * 0.6;
            p.color = '#00ff66';
            p.decay = 0.006;
        } else {
            p.vx = (Math.random() - 0.5) * 0.4;
            p.vy = (Math.random() - 0.5) * 0.4;
            p.color = '#00ffaa';
            p.decay = 0.01;
        }

        this.ambientParticles.push(p);
    }

    update(canvasWidth, canvasHeight, mapId) {
        // Spawn ambient particles periodically
        if (Math.random() < 0.3) {
            this.spawnAmbient(canvasWidth, canvasHeight, mapId);
        }

        // Update burst / trail particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }

        // Update ambient particles
        for (let i = this.ambientParticles.length - 1; i >= 0; i--) {
            const ap = this.ambientParticles[i];
            ap.x += ap.vx;
            ap.y += ap.vy;
            ap.alpha -= ap.decay;
            if (ap.alpha <= 0 || ap.x < -10 || ap.x > canvasWidth + 10 || ap.y < -10 || ap.y > canvasHeight + 10) {
                this.ambientParticles.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        ctx.save();
        // Ambient background particles
        for (const ap of this.ambientParticles) {
            ctx.globalAlpha = Math.max(0, ap.alpha);
            ctx.shadowBlur = 6;
            ctx.shadowColor = ap.color;
            ctx.fillStyle = ap.color;
            ctx.beginPath();
            ctx.arc(ap.x, ap.y, ap.size, 0, Math.PI * 2);
            ctx.fill();
        }

        // Game particles
        for (const p of this.particles) {
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// ==========================================
// 5. FLOATING SCORE & POPUP TEXTS
// ==========================================
class FloatingText {
    constructor() {
        this.texts = [];
    }

    add(x, y, text, color) {
        this.texts.push({
            x, y, text, color,
            alpha: 1,
            vy: -1.2
        });
    }

    update() {
        for (let i = this.texts.length - 1; i >= 0; i--) {
            const t = this.texts[i];
            t.y += t.vy;
            t.alpha -= 0.025;
            if (t.alpha <= 0) {
                this.texts.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.font = 'bold 16px "Orbitron", sans-serif';
        ctx.textAlign = 'center';
        for (const t of this.texts) {
            ctx.globalAlpha = Math.max(0, t.alpha);
            ctx.shadowBlur = 10;
            ctx.shadowColor = t.color;
            ctx.fillStyle = t.color;
            ctx.fillText(t.text, t.x, t.y);
        }
        ctx.restore();
    }
}

// ==========================================
// 6. MAIN SNAKE GAME ENGINE
// ==========================================
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.wrapper = document.getElementById('canvas-wrapper');

        // Map Size Profiles: Large (600x600 - 30x30), XL (640x640 - 32x32), Medium (480x480 - 24x24)
        this.sizeProfiles = [
            { id: 'large', label: 'RỘNG (600x600)', dim: 600, gridSize: 20 },
            { id: 'xlarge', label: 'SIÊU RỘNG (640x640)', dim: 640, gridSize: 20 },
            { id: 'medium', label: 'VỪA (480x480)', dim: 480, gridSize: 20 }
        ];

        const savedSizeIndex = parseInt(localStorage.getItem('neon_snake_size_idx')) || 0;
        this.currentSizeIndex = (savedSizeIndex >= 0 && savedSizeIndex < this.sizeProfiles.length) ? savedSizeIndex : 0;

        this.applyCanvasSize(this.sizeProfiles[this.currentSizeIndex]);

        // Controllers
        this.sound = new SoundController();
        this.particles = new ParticleSystem();
        this.floatingTexts = new FloatingText();

        // Selected Map World
        const savedMap = localStorage.getItem('neon_snake_selected_map');
        this.selectedMapId = (savedMap && MAP_WORLDS[savedMap]) ? savedMap : 'cyber_city';

        // Selected Skin
        const savedSkin = localStorage.getItem('neon_snake_selected_skin');
        this.selectedSkinId = (savedSkin && SNAKE_SKINS[savedSkin]) ? savedSkin : 'neon_cyber';

        // Selected Terrain Layout
        const savedLayout = localStorage.getItem('neon_snake_selected_layout');
        this.selectedLayout = (savedLayout && ['open', 'pillars', 'cross', 'barriers'].includes(savedLayout)) ? savedLayout : 'open';

        // Difficulty Speed Profiles
        this.difficultyProfiles = {
            chill: { baseSpeed: 155, minSpeed: 75, name: 'THƯ GIÃN' },
            normal: { baseSpeed: 120, minSpeed: 50, name: 'TIÊU CHUẨN' },
            nitro: { baseSpeed: 80, minSpeed: 35, name: 'SIÊU TỐC' }
        };
        this.currentDifficulty = 'normal';

        // Game Configuration
        this.hasWallCollision = true;
        this.baseSpeed = this.difficultyProfiles[this.currentDifficulty].baseSpeed;
        this.minSpeed = this.difficultyProfiles[this.currentDifficulty].minSpeed;
        this.currentSpeed = this.baseSpeed;

        // State
        this.isRunning = false;
        this.isPaused = false;
        this.isGameOver = false;
        this.score = 0;
        this.highScore = parseInt(localStorage.getItem('neon_snake_high_score')) || 0;
        this.level = 1;
        this.foodEatenCount = 0;

        // Freeze Slowdown effect
        this.freezeUntil = 0;

        // Obstacles Array
        this.obstacles = [];

        // Snake Representation
        this.snake = [];
        this.direction = { x: 1, y: 0 };
        this.inputQueue = [];

        // Foods
        this.food = { x: 5, y: 5, type: 'normal' };
        this.specialFood = null;

        // Timing
        this.lastTickTime = 0;
        this.animationFrameId = null;

        // Cache DOM Elements
        this.dom = {
            currentScore: document.getElementById('current-score'),
            highScore: document.getElementById('high-score'),
            currentLevel: document.getElementById('current-level'),
            currentMapBadge: document.getElementById('current-map-badge'),
            toolbarMapName: document.getElementById('toolbar-map-name'),
            toolbarSkinName: document.getElementById('toolbar-skin-name'),
            soundStatus: document.getElementById('sound-status'),
            modeStatus: document.getElementById('mode-status'),
            sizeStatus: document.getElementById('size-status'),
            btnSound: document.getElementById('btn-sound'),
            btnMode: document.getElementById('btn-mode'),
            btnSize: document.getElementById('btn-size'),
            btnPause: document.getElementById('btn-pause'),
            btnStart: document.getElementById('btn-start'),
            btnResume: document.getElementById('btn-resume'),
            btnRestart: document.getElementById('btn-restart'),
            btnMapModal: document.getElementById('btn-map-modal'),
            btnSkinModal: document.getElementById('btn-skin-modal'),
            btnPauseMap: document.getElementById('btn-pause-map'),
            btnPauseSkin: document.getElementById('btn-pause-skin'),
            btnGameoverMap: document.getElementById('btn-gameover-map'),
            btnGameoverSkin: document.getElementById('btn-gameover-skin'),
            btnOpenMapFull: document.getElementById('btn-open-map-full'),
            btnOpenSkinFull: document.getElementById('btn-open-skin-full'),
            btnCloseMapModal: document.getElementById('btn-close-map-modal'),
            btnConfirmMap: document.getElementById('btn-confirm-map'),
            btnCloseSkinModal: document.getElementById('btn-close-skin-modal'),
            btnConfirmSkin: document.getElementById('btn-confirm-skin'),
            mapModal: document.getElementById('map-modal'),
            skinModal: document.getElementById('skin-modal'),
            mapGridContainer: document.getElementById('map-grid-container'),
            skinGridContainer: document.getElementById('skin-grid-container'),
            quickMapList: document.getElementById('quick-map-list'),
            quickSkinList: document.getElementById('quick-skin-list'),
            startOverlay: document.getElementById('start-overlay'),
            pauseOverlay: document.getElementById('pause-overlay'),
            gameOverOverlay: document.getElementById('game-over-overlay'),
            finalScore: document.getElementById('final-score'),
            newRecordMsg: document.getElementById('new-record-msg')
        };

        this.initUI();
        this.renderMapPickers();
        this.renderSkinPickers();
        this.bindEvents();
        this.applyMapThemeStyles();
        this.generateObstacles();
        this.renderInitialCanvas();
    }

    applyCanvasSize(profile) {
        this.canvas.width = profile.dim;
        this.canvas.height = profile.dim;
        this.wrapper.style.width = `${profile.dim}px`;
        this.wrapper.style.height = `${profile.dim}px`;
        this.gridSize = profile.gridSize;
        this.tileCount = profile.dim / profile.gridSize;
    }

    initUI() {
        this.dom.highScore.textContent = this.highScore;
        this.dom.currentScore.textContent = '0';
        this.dom.currentLevel.textContent = '1';
        this.updateMapAndSkinBadges();
        this.dom.sizeStatus.textContent = this.sizeProfiles[this.currentSizeIndex].label;

        // Set active terrain button
        const terrainBtns = document.querySelectorAll('#terrain-buttons .seg-btn');
        terrainBtns.forEach(btn => {
            if (btn.dataset.layout === this.selectedLayout) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    updateMapAndSkinBadges() {
        const map = MAP_WORLDS[this.selectedMapId] || MAP_WORLDS.cyber_city;
        const skin = SNAKE_SKINS[this.selectedSkinId] || SNAKE_SKINS.neon_cyber;

        this.dom.currentMapBadge.textContent = `${map.icon} ${map.name}`;
        this.dom.toolbarMapName.textContent = `${map.icon} ${map.name}`;
        this.dom.toolbarSkinName.textContent = skin.name;
    }

    applyMapThemeStyles() {
        const map = MAP_WORLDS[this.selectedMapId] || MAP_WORLDS.cyber_city;
        this.canvas.style.backgroundColor = map.bgColor;
        this.wrapper.style.borderColor = map.borderColor;
        this.wrapper.style.boxShadow = `0 0 30px ${map.borderGlow}, inset 0 0 20px rgba(0,0,0,0.85)`;
    }

    // --- Generate Obstacles based on Terrain Layout ---
    generateObstacles() {
        this.obstacles = [];
        if (this.selectedLayout === 'open') return;

        const N = this.tileCount;
        const mid = Math.floor(N / 2);

        if (this.selectedLayout === 'pillars') {
            // 4 Corner Pillars
            const offset = 4;
            const size = 3;
            const corners = [
                { x: offset, y: offset },
                { x: N - offset - size, y: offset },
                { x: offset, y: N - offset - size },
                { x: N - offset - size, y: N - offset - size }
            ];
            corners.forEach(c => {
                for (let dx = 0; dx < size; dx++) {
                    for (let dy = 0; dy < size; dy++) {
                        this.obstacles.push({ x: c.x + dx, y: c.y + dy });
                    }
                }
            });
        } else if (this.selectedLayout === 'cross') {
            // Central Cross
            const armLen = Math.floor(N * 0.22);
            for (let i = -armLen; i <= armLen; i++) {
                if (Math.abs(i) > 2) {
                    this.obstacles.push({ x: mid + i, y: mid });
                    this.obstacles.push({ x: mid, y: mid + i });
                }
            }
        } else if (this.selectedLayout === 'barriers') {
            // Two parallel barrier lines with central gateway opening
            const row1 = Math.floor(N * 0.28);
            const row2 = Math.floor(N * 0.72);
            for (let x = 4; x < N - 4; x++) {
                if (Math.abs(x - mid) > 3) {
                    this.obstacles.push({ x: x, y: row1 });
                    this.obstacles.push({ x: x, y: row2 });
                }
            }
        }
    }

    // --- Map World Pickers ---
    renderMapPickers() {
        // 1. Quick Map Selector in Start Overlay
        this.dom.quickMapList.innerHTML = '';
        Object.values(MAP_WORLDS).forEach(map => {
            const chip = document.createElement('div');
            chip.className = `chip-item ${map.id === this.selectedMapId ? 'active' : ''}`;
            chip.dataset.mapId = map.id;
            chip.innerHTML = `
                <span>${map.icon}</span>
                <span>${map.name}</span>
            `;
            chip.addEventListener('click', () => {
                this.selectMap(map.id);
            });
            this.dom.quickMapList.appendChild(chip);
        });

        // 2. Full Map Modal Cards
        this.dom.mapGridContainer.innerHTML = '';
        Object.values(MAP_WORLDS).forEach(map => {
            const card = document.createElement('div');
            card.className = `card-item ${map.id === this.selectedMapId ? 'selected' : ''}`;
            card.dataset.mapId = map.id;

            card.innerHTML = `
                <div class="card-header-box">
                    <div class="card-preview-thumb" style="background: ${map.thumbBg}; box-shadow: 0 0 12px ${map.wallColor}40;">
                        <span>${map.icon}</span>
                    </div>
                    <div class="card-info">
                        <span class="card-name">${map.name}</span>
                        <span class="card-tag">${map.tag}</span>
                    </div>
                </div>
                <p class="card-desc">${map.desc}</p>
                <div class="card-btn">${map.id === this.selectedMapId ? '✓ ĐANG CHỌN' : 'CHỌN BẢN ĐỒ NÀY'}</div>
            `;

            card.addEventListener('click', () => {
                this.selectMap(map.id);
            });

            this.dom.mapGridContainer.appendChild(card);
        });
    }

    selectMap(mapId) {
        if (!MAP_WORLDS[mapId]) return;
        this.selectedMapId = mapId;
        localStorage.setItem('neon_snake_selected_map', mapId);
        this.updateMapAndSkinBadges();
        this.applyMapThemeStyles();
        this.renderMapPickers();

        // Particles feedback
        const map = MAP_WORLDS[mapId];
        const mid = this.canvas.width / 2;
        this.particles.createBurst(mid, mid, map.wallColor, 30);
        this.floatingTexts.add(mid, mid, `THẾ GIỚI ${map.name.toUpperCase()}!`, map.wallColor);

        if (!this.isRunning) {
            this.renderInitialCanvas();
        }
    }

    // --- Snake Skins Pickers ---
    renderSkinPickers() {
        // 1. Quick Skin Selector
        this.dom.quickSkinList.innerHTML = '';
        Object.values(SNAKE_SKINS).forEach(skin => {
            const chip = document.createElement('div');
            chip.className = `chip-item ${skin.id === this.selectedSkinId ? 'active' : ''}`;
            chip.dataset.skinId = skin.id;
            chip.innerHTML = `
                <span class="chip-dot" style="background: ${skin.headColor}; color: ${skin.headColor};"></span>
                <span>${skin.name}</span>
            `;
            chip.addEventListener('click', () => {
                this.selectSkin(skin.id);
            });
            this.dom.quickSkinList.appendChild(chip);
        });

        // 2. Full Skin Modal Cards
        this.dom.skinGridContainer.innerHTML = '';
        Object.values(SNAKE_SKINS).forEach(skin => {
            const card = document.createElement('div');
            card.className = `card-item ${skin.id === this.selectedSkinId ? 'selected' : ''}`;
            card.dataset.skinId = skin.id;

            card.innerHTML = `
                <div class="card-header-box">
                    <div class="card-preview-thumb" style="background: ${skin.avatarBg}; box-shadow: 0 0 12px ${skin.headColor}40;">
                        <span>🐍</span>
                    </div>
                    <div class="card-info">
                        <span class="card-name">${skin.name}</span>
                        <span class="card-tag">${skin.tag}</span>
                    </div>
                </div>
                <p class="card-desc">${skin.desc}</p>
                <div class="card-btn">${skin.id === this.selectedSkinId ? '✓ ĐANG DÙNG' : 'CHỌN MẪU NÀY'}</div>
            `;

            card.addEventListener('click', () => {
                this.selectSkin(skin.id);
            });

            this.dom.skinGridContainer.appendChild(card);
        });
    }

    selectSkin(skinId) {
        if (!SNAKE_SKINS[skinId]) return;
        this.selectedSkinId = skinId;
        localStorage.setItem('neon_snake_selected_skin', skinId);
        this.updateMapAndSkinBadges();
        this.renderSkinPickers();

        // Particles feedback
        const skin = SNAKE_SKINS[skinId];
        const mid = this.canvas.width / 2;
        this.particles.createBurst(mid, mid, skin.particleColor, 30);
        this.floatingTexts.add(mid, mid, `ĐÃ CHỌN ${skin.name.toUpperCase()}!`, skin.headColor);
    }

    selectTerrainLayout(layoutId) {
        this.selectedLayout = layoutId;
        localStorage.setItem('neon_snake_selected_layout', layoutId);
        this.generateObstacles();

        const terrainBtns = document.querySelectorAll('#terrain-buttons .seg-btn');
        terrainBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.layout === layoutId);
        });

        if (!this.isRunning) {
            this.renderInitialCanvas();
        } else {
            this.startGame();
        }
    }

    openMapModal() { this.dom.mapModal.classList.add('active'); }
    closeMapModal() { this.dom.mapModal.classList.remove('active'); }
    openSkinModal() { this.dom.skinModal.classList.add('active'); }
    closeSkinModal() { this.dom.skinModal.classList.remove('active'); }

    cycleMapSize() {
        this.currentSizeIndex = (this.currentSizeIndex + 1) % this.sizeProfiles.length;
        localStorage.setItem('neon_snake_size_idx', this.currentSizeIndex);
        const profile = this.sizeProfiles[this.currentSizeIndex];
        this.dom.sizeStatus.textContent = profile.label;
        this.applyCanvasSize(profile);
        this.generateObstacles();

        if (!this.isRunning) {
            this.renderInitialCanvas();
        } else {
            this.startGame();
        }
    }

    bindEvents() {
        // Keyboard controls
        window.addEventListener('keydown', (e) => this.handleKeyDown(e));

        // Start / Resume / Restart buttons
        this.dom.btnStart.addEventListener('click', () => {
            this.sound.init();
            this.startGame();
        });
        this.dom.btnResume.addEventListener('click', () => this.togglePause());
        this.dom.btnRestart.addEventListener('click', () => {
            this.sound.init();
            this.startGame();
        });

        // Map Modal Buttons
        this.dom.btnMapModal.addEventListener('click', () => this.openMapModal());
        this.dom.btnPauseMap.addEventListener('click', () => this.openMapModal());
        this.dom.btnGameoverMap.addEventListener('click', () => this.openMapModal());
        this.dom.btnOpenMapFull.addEventListener('click', () => this.openMapModal());
        this.dom.btnCloseMapModal.addEventListener('click', () => this.closeMapModal());
        this.dom.btnConfirmMap.addEventListener('click', () => this.closeMapModal());

        // Skin Modal Buttons
        this.dom.btnSkinModal.addEventListener('click', () => this.openSkinModal());
        this.dom.btnPauseSkin.addEventListener('click', () => this.openSkinModal());
        this.dom.btnGameoverSkin.addEventListener('click', () => this.openSkinModal());
        this.dom.btnOpenSkinFull.addEventListener('click', () => this.openSkinModal());
        this.dom.btnCloseSkinModal.addEventListener('click', () => this.closeSkinModal());
        this.dom.btnConfirmSkin.addEventListener('click', () => this.closeSkinModal());

        // Close modal on outside click
        this.dom.mapModal.addEventListener('click', (e) => {
            if (e.target === this.dom.mapModal) this.closeMapModal();
        });
        this.dom.skinModal.addEventListener('click', (e) => {
            if (e.target === this.dom.skinModal) this.closeSkinModal();
        });

        // Toolbar buttons
        this.dom.btnSound.addEventListener('click', () => {
            this.sound.init();
            this.sound.enabled = !this.sound.enabled;
            this.dom.soundStatus.textContent = this.sound.enabled ? 'BẬT' : 'TẮT';
        });

        this.dom.btnMode.addEventListener('click', () => {
            this.hasWallCollision = !this.hasWallCollision;
            this.dom.modeStatus.textContent = this.hasWallCollision ? 'VA CHẠM' : 'XUYÊN TƯỜNG';
        });

        this.dom.btnSize.addEventListener('click', () => {
            this.cycleMapSize();
        });

        this.dom.btnPause.addEventListener('click', () => {
            if (this.isRunning && !this.isGameOver) {
                this.togglePause();
            }
        });

        // Terrain buttons
        const terrainBtns = document.querySelectorAll('#terrain-buttons .seg-btn');
        terrainBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectTerrainLayout(btn.dataset.layout);
            });
        });

        // Difficulty Buttons
        const diffButtons = document.querySelectorAll('.diff-btn');
        diffButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                diffButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const speedKey = btn.dataset.speed;
                if (this.difficultyProfiles[speedKey]) {
                    this.currentDifficulty = speedKey;
                    this.baseSpeed = this.difficultyProfiles[speedKey].baseSpeed;
                    this.minSpeed = this.difficultyProfiles[speedKey].minSpeed;
                    this.currentSpeed = this.baseSpeed;
                }
            });
        });

        // Virtual D-pad
        const setupDpad = (id, dx, dy) => {
            const btn = document.getElementById(id);
            const trigger = (e) => {
                e.preventDefault();
                this.sound.init();
                this.enqueueDirection(dx, dy);
            };
            btn.addEventListener('touchstart', trigger, { passive: false });
            btn.addEventListener('mousedown', trigger);
        };

        setupDpad('dpad-up', 0, -1);
        setupDpad('dpad-down', 0, 1);
        setupDpad('dpad-left', -1, 0);
        setupDpad('dpad-right', 1, 0);
    }

    handleKeyDown(e) {
        this.sound.init();

        switch (e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.enqueueDirection(0, -1);
                e.preventDefault();
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.enqueueDirection(0, 1);
                e.preventDefault();
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.enqueueDirection(-1, 0);
                e.preventDefault();
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.enqueueDirection(1, 0);
                e.preventDefault();
                break;
            case ' ':
            case 'p':
            case 'P':
                if (this.isRunning && !this.isGameOver) {
                    this.togglePause();
                }
                e.preventDefault();
                break;
            case 'r':
            case 'R':
                if (this.isGameOver) {
                    this.startGame();
                }
                break;
            case 'm':
            case 'M':
                this.dom.btnSound.click();
                break;
            case 't':
            case 'T':
                this.dom.btnMode.click();
                break;
        }
    }

    enqueueDirection(x, y) {
        if (!this.isRunning || this.isPaused || this.isGameOver) return;

        const lastDir = this.inputQueue.length > 0 ? this.inputQueue[this.inputQueue.length - 1] : this.direction;

        // Prevent reversing onto self
        if (x !== -lastDir.x && y !== -lastDir.y) {
            if (this.inputQueue.length < 2) {
                this.inputQueue.push({ x, y });
            }
        }
    }

    startGame() {
        this.hideAllOverlays();
        this.closeMapModal();
        this.closeSkinModal();
        this.isRunning = true;
        this.isPaused = false;
        this.isGameOver = false;
        this.score = 0;
        this.level = 1;
        this.foodEatenCount = 0;
        this.baseSpeed = this.difficultyProfiles[this.currentDifficulty].baseSpeed;
        this.minSpeed = this.difficultyProfiles[this.currentDifficulty].minSpeed;
        this.currentSpeed = this.baseSpeed;
        this.freezeUntil = 0;

        this.generateObstacles();

        // Initialize snake centered (find clear spot)
        const mid = Math.floor(this.tileCount / 2);
        let startX = mid;
        let startY = mid;

        // If center is blocked by obstacle, shift down
        while (this.obstacles.some(ob => ob.x === startX && ob.y === startY)) {
            startY++;
        }

        this.snake = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY },
            { x: startX - 2, y: startY }
        ];
        this.direction = { x: 1, y: 0 };
        this.inputQueue = [];

        this.spawnFood();
        this.specialFood = null;

        this.updateStatsUI();

        this.lastTickTime = performance.now();
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
        this.gameLoop(performance.now());
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.dom.pauseOverlay.classList.add('active');
        } else {
            this.dom.pauseOverlay.classList.remove('active');
            this.lastTickTime = performance.now();
        }
    }

    hideAllOverlays() {
        this.dom.startOverlay.classList.remove('active');
        this.dom.pauseOverlay.classList.remove('active');
        this.dom.gameOverOverlay.classList.remove('active');
    }

    gameOver() {
        this.isRunning = false;
        this.isGameOver = true;
        this.sound.playDie();

        const isNewRecord = this.score > this.highScore;
        if (isNewRecord) {
            this.highScore = this.score;
            localStorage.setItem('neon_snake_high_score', this.highScore);
            this.dom.highScore.textContent = this.highScore;
        }

        this.dom.finalScore.textContent = this.score;
        this.dom.newRecordMsg.classList.toggle('hidden', !isNewRecord);
        this.dom.gameOverOverlay.classList.add('active');
    }

    spawnFood() {
        let newX, newY, collision;
        do {
            newX = Math.floor(Math.random() * this.tileCount);
            newY = Math.floor(Math.random() * this.tileCount);
            collision = this.snake.some(segment => segment.x === newX && segment.y === newY) ||
                this.obstacles.some(ob => ob.x === newX && ob.y === newY);
            if (this.specialFood && this.specialFood.x === newX && this.specialFood.y === newY) {
                collision = true;
            }
        } while (collision);

        this.food = { x: newX, y: newY, type: 'normal' };

        // Chance to spawn special food every 4 normal foods
        if (this.foodEatenCount > 0 && this.foodEatenCount % 4 === 0 && !this.specialFood) {
            this.spawnSpecialFood();
        }
    }

    spawnSpecialFood() {
        let newX, newY, collision;
        do {
            newX = Math.floor(Math.random() * this.tileCount);
            newY = Math.floor(Math.random() * this.tileCount);
            collision = this.snake.some(seg => seg.x === newX && seg.y === newY) ||
                this.obstacles.some(ob => ob.x === newX && ob.y === newY) ||
                (this.food.x === newX && this.food.y === newY);
        } while (collision);

        const type = Math.random() < 0.6 ? 'gold' : 'freeze';
        this.specialFood = {
            x: newX,
            y: newY,
            type: type,
            spawnTime: performance.now(),
            duration: 8500 // 8.5s expiration
        };
    }

    update() {
        if (!this.isRunning || this.isPaused || this.isGameOver) return;

        // Apply input queue
        if (this.inputQueue.length > 0) {
            this.direction = this.inputQueue.shift();
        }

        // Calculate next head position
        let newHeadX = this.snake[0].x + this.direction.x;
        let newHeadY = this.snake[0].y + this.direction.y;

        // Wall collisions / Wrap around
        if (this.hasWallCollision) {
            if (newHeadX < 0 || newHeadX >= this.tileCount || newHeadY < 0 || newHeadY >= this.tileCount) {
                this.gameOver();
                return;
            }
        } else {
            newHeadX = (newHeadX + this.tileCount) % this.tileCount;
            newHeadY = (newHeadY + this.tileCount) % this.tileCount;
        }

        // Obstacle Collision
        if (this.obstacles.some(ob => ob.x === newHeadX && ob.y === newHeadY)) {
            this.gameOver();
            return;
        }

        // Self-collision
        for (let i = 0; i < this.snake.length - 1; i++) {
            if (this.snake[i].x === newHeadX && this.snake[i].y === newHeadY) {
                this.gameOver();
                return;
            }
        }

        const newHead = { x: newHeadX, y: newHeadY };
        this.snake.unshift(newHead);

        const skin = SNAKE_SKINS[this.selectedSkinId] || SNAKE_SKINS.neon_cyber;

        // Pixel center coords for effects
        const headPixelX = newHead.x * this.gridSize + this.gridSize / 2;
        const headPixelY = newHead.y * this.gridSize + this.gridSize / 2;

        // Add subtle trail particle
        this.particles.createTrail(headPixelX, headPixelY, skin.particleColor);

        let ateFood = false;

        // Check Normal Food
        if (newHead.x === this.food.x && newHead.y === this.food.y) {
            this.score += 10;
            this.foodEatenCount++;
            ateFood = true;
            this.sound.playEat();
            this.particles.createBurst(headPixelX, headPixelY, '#ff0055', 20);
            this.floatingTexts.add(headPixelX, headPixelY, '+10', '#ff0055');
            this.checkLevelProgress();
            this.spawnFood();
        }

        // Check Special Food
        if (this.specialFood && newHead.x === this.specialFood.x && newHead.y === this.specialFood.y) {
            if (this.specialFood.type === 'gold') {
                this.score += 50;
                this.sound.playSpecialEat();
                this.particles.createBurst(headPixelX, headPixelY, '#ffd700', 30);
                this.floatingTexts.add(headPixelX, headPixelY, '+50 ★', '#ffd700');
            } else if (this.specialFood.type === 'freeze') {
                this.score += 20;
                this.freezeUntil = performance.now() + 5500; // 5.5s freeze
                this.sound.playFreezeEat();
                this.particles.createBurst(headPixelX, headPixelY, '#00e5ff', 24);
                this.floatingTexts.add(headPixelX, headPixelY, '❄️ CHẬM LẠI', '#00e5ff');
            }
            this.specialFood = null;
            this.updateStatsUI();
        }

        if (!ateFood) {
            this.snake.pop();
        }

        // Handle Special Food Expiration
        if (this.specialFood && (performance.now() - this.specialFood.spawnTime > this.specialFood.duration)) {
            this.specialFood = null;
        }

        this.updateStatsUI();
    }

    checkLevelProgress() {
        const newLevel = Math.floor(this.score / 60) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.sound.playLevelUp();
            const headPixelX = this.snake[0].x * this.gridSize + this.gridSize / 2;
            const headPixelY = this.snake[0].y * this.gridSize + this.gridSize / 2;
            this.floatingTexts.add(headPixelX, headPixelY - 20, `CẤP ${this.level}!`, '#00ffaa');
        }
        // Calculate new speed
        this.currentSpeed = Math.max(this.minSpeed, this.baseSpeed - (this.level - 1) * 7);
    }

    updateStatsUI() {
        this.dom.currentScore.textContent = this.score;
        this.dom.currentLevel.textContent = this.level;
    }

    // --- Main Game Loop ---
    gameLoop(timestamp) {
        const effectiveSpeed = (timestamp < this.freezeUntil) ? this.currentSpeed * 1.6 : this.currentSpeed;

        if (timestamp - this.lastTickTime >= effectiveSpeed) {
            this.update();
            this.lastTickTime = timestamp;
        }

        // Update visuals at 60fps
        this.particles.update(this.canvas.width, this.canvas.height, this.selectedMapId);
        this.floatingTexts.update();
        this.render(timestamp);

        this.animationFrameId = requestAnimationFrame((t) => this.gameLoop(t));
    }

    // --- Rendering Functions ---
    render(timestamp = performance.now()) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawMapBackground(timestamp);
        this.drawGrid();
        this.drawObstacles();
        this.drawFood();
        this.drawSpecialFood();
        this.drawSnake(timestamp);
        this.particles.draw(this.ctx);
        this.floatingTexts.draw(this.ctx);
    }

    renderInitialCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawMapBackground(performance.now());
        this.drawGrid();
        this.drawObstacles();
    }

    drawMapBackground(timestamp) {
        const map = MAP_WORLDS[this.selectedMapId] || MAP_WORLDS.cyber_city;

        // Base fill
        this.ctx.fillStyle = map.bgColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Dynamic Environmental effects per map
        if (map.id === 'cosmic_space') {
            // Subtle distant twinkling nebulae
            const pulse = (Math.sin(timestamp * 0.001) + 1) * 0.5;
            const grad = this.ctx.createRadialGradient(
                this.canvas.width * 0.5, this.canvas.height * 0.5, 20,
                this.canvas.width * 0.5, this.canvas.height * 0.5, this.canvas.width * 0.7
            );
            grad.addColorStop(0, `rgba(181, 55, 242, ${0.08 * pulse})`);
            grad.addColorStop(1, 'transparent');
            this.ctx.fillStyle = grad;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        } else if (map.id === 'inferno_volcano') {
            // Pulsing lava glow at the bottom
            const pulse = (Math.sin(timestamp * 0.002) + 1) * 0.5;
            const grad = this.ctx.createLinearGradient(0, this.canvas.height, 0, 0);
            grad.addColorStop(0, `rgba(255, 68, 0, ${0.12 + 0.06 * pulse})`);
            grad.addColorStop(1, 'transparent');
            this.ctx.fillStyle = grad;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        } else if (map.id === 'arctic_tundra') {
            // Aurora borealis wave
            const pulse = (Math.sin(timestamp * 0.0015) + 1) * 0.5;
            const grad = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
            grad.addColorStop(0, `rgba(0, 229, 255, ${0.07 * pulse})`);
            grad.addColorStop(1, 'transparent');
            this.ctx.fillStyle = grad;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    drawGrid() {
        const map = MAP_WORLDS[this.selectedMapId] || MAP_WORLDS.cyber_city;
        this.ctx.strokeStyle = map.gridColor;
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= this.canvas.width; i += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, 0);
            this.ctx.lineTo(i, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i);
            this.ctx.lineTo(this.canvas.width, i);
            this.ctx.stroke();
        }
    }

    drawObstacles() {
        if (this.obstacles.length === 0) return;

        const map = MAP_WORLDS[this.selectedMapId] || MAP_WORLDS.cyber_city;
        this.ctx.save();
        this.ctx.fillStyle = map.wallFill;
        this.ctx.strokeStyle = map.wallColor;
        this.ctx.lineWidth = 1.5;
        this.ctx.shadowColor = map.wallGlow;
        this.ctx.shadowBlur = 8;

        for (const ob of this.obstacles) {
            const px = ob.x * this.gridSize + 2;
            const py = ob.y * this.gridSize + 2;
            const sz = this.gridSize - 4;

            this.ctx.beginPath();
            this.ctx.roundRect(px, py, sz, sz, 4);
            this.ctx.fill();
            this.ctx.stroke();

            // Inner cross pattern for high-tech obstacle aesthetic
            this.ctx.beginPath();
            this.ctx.moveTo(px + 4, py + 4);
            this.ctx.lineTo(px + sz - 4, py + sz - 4);
            this.ctx.moveTo(px + sz - 4, py + 4);
            this.ctx.lineTo(px + 4, py + sz - 4);
            this.ctx.stroke();
        }

        this.ctx.restore();
    }

    drawSnake(timestamp) {
        if (this.snake.length === 0) return;

        const skin = SNAKE_SKINS[this.selectedSkinId] || SNAKE_SKINS.neon_cyber;
        const len = this.snake.length;

        // Dynamic Head Color for Chroma Rainbow
        let headColor = skin.headColor;
        let headGlow = skin.headGlow;
        if (skin.id === 'chroma_rainbow') {
            const hue = (timestamp * 0.2) % 360;
            headColor = `hsl(${hue}, 100%, 60%)`;
            headGlow = `hsl(${hue}, 100%, 60%)`;
        }

        for (let i = len - 1; i >= 0; i--) {
            const seg = this.snake[i];
            const px = seg.x * this.gridSize;
            const py = seg.y * this.gridSize;
            const size = this.gridSize - 2;

            this.ctx.save();

            if (i === 0) {
                // Head
                this.ctx.fillStyle = headColor;
                this.ctx.shadowColor = headGlow;
                this.ctx.shadowBlur = 14;
                this.drawRoundedRect(px + 1, py + 1, size, size, 5);
                this.ctx.fill();

                // Eyes
                this.drawSnakeEyes(px, py, size, skin);
            } else {
                // Body
                const ratio = i / len;
                const bodyColor = skin.getBodyColor(ratio, i, timestamp);

                this.ctx.fillStyle = bodyColor;
                this.ctx.shadowColor = bodyColor;
                this.ctx.shadowBlur = 7;
                this.drawRoundedRect(px + 1, py + 1, size, size, 4);
                this.ctx.fill();
            }

            this.ctx.restore();
        }
    }

    drawSnakeEyes(px, py, size, skin) {
        this.ctx.fillStyle = skin.eyeColor;
        if (skin.eyeGlow) {
            this.ctx.shadowColor = skin.eyeGlow;
            this.ctx.shadowBlur = 6;
        } else {
            this.ctx.shadowBlur = 0;
        }

        const eyeRadius = 2.4;
        let eye1X, eye1Y, eye2X, eye2Y;
        const offset = 4;

        if (this.direction.x === 1) { // Right
            eye1X = px + size - offset; eye1Y = py + offset;
            eye2X = px + size - offset; eye2Y = py + size - offset;
        } else if (this.direction.x === -1) { // Left
            eye1X = px + offset; eye1Y = py + offset;
            eye2X = px + offset; eye2Y = py + size - offset;
        } else if (this.direction.y === -1) { // Up
            eye1X = px + offset; eye1Y = py + offset;
            eye2X = px + size - offset; eye2Y = py + offset;
        } else { // Down
            eye1X = px + offset; eye1Y = py + size - offset;
            eye2X = px + size - offset; eye2Y = py + size - offset;
        }

        this.ctx.beginPath();
        this.ctx.arc(eye1X, eye1Y, eyeRadius, 0, Math.PI * 2);
        this.ctx.arc(eye2X, eye2Y, eyeRadius, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawFood() {
        const px = this.food.x * this.gridSize + this.gridSize / 2;
        const py = this.food.y * this.gridSize + this.gridSize / 2;
        const radius = (this.gridSize / 2) - 2;

        this.ctx.save();
        this.ctx.fillStyle = '#ff0055';
        this.ctx.shadowColor = '#ff0055';
        this.ctx.shadowBlur = 14;

        this.ctx.beginPath();
        this.ctx.arc(px, py, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Stem highlight
        this.ctx.fillStyle = '#00ffaa';
        this.ctx.beginPath();
        this.ctx.arc(px, py - 4, 2, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();
    }

    drawSpecialFood() {
        if (!this.specialFood) return;

        const px = this.specialFood.x * this.gridSize + this.gridSize / 2;
        const py = this.specialFood.y * this.gridSize + this.gridSize / 2;
        const timeLeft = this.specialFood.duration - (performance.now() - this.specialFood.spawnTime);
        const pulse = Math.sin(performance.now() / 140) * 2.2;

        this.ctx.save();

        if (this.specialFood.type === 'gold') {
            // Golden Star
            this.ctx.fillStyle = '#ffd700';
            this.ctx.shadowColor = '#ffd700';
            this.ctx.shadowBlur = 16;
            this.drawStar(px, py, 5, 8 + pulse, 4);
            this.ctx.fill();
        } else if (this.specialFood.type === 'freeze') {
            // Freeze Orb
            this.ctx.fillStyle = '#00e5ff';
            this.ctx.shadowColor = '#00e5ff';
            this.ctx.shadowBlur = 16;
            this.ctx.beginPath();
            this.ctx.arc(px, py, 7.5 + pulse, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Circular Timer Arc Indicator
        const timerRatio = Math.max(0, timeLeft / this.specialFood.duration);
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        this.ctx.lineWidth = 1.6;
        this.ctx.beginPath();
        this.ctx.arc(px, py, this.gridSize / 2 + 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * timerRatio);
        this.ctx.stroke();

        this.ctx.restore();
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            this.ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            this.ctx.lineTo(x, y);
            rot += step;
        }
        this.ctx.lineTo(cx, cy - outerRadius);
        this.ctx.closePath();
    }

    drawRoundedRect(x, y, width, height, radius) {
        this.ctx.beginPath();
        this.ctx.roundRect(x, y, width, height, radius);
    }
}

// Instantiate Game on DOM load
window.addEventListener('DOMContentLoaded', () => {
    window.snakeGameInstance = new SnakeGame();
});

// --- Register Service Worker for 100% Offline Play ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => {
            console.log('Service Worker not registered in file protocol:', err);
        });
    });
}

// --- PWA Windows Desktop Install Button Handler ---
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const installBtn = document.getElementById('btn-install-app');
    if (installBtn) {
        installBtn.style.display = 'inline-block';
        installBtn.addEventListener('click', async () => {
            if (deferredInstallPrompt) {
                deferredInstallPrompt.prompt();
                const { outcome } = await deferredInstallPrompt.userChoice;
                if (outcome === 'accepted') {
                    installBtn.style.display = 'none';
                }
                deferredInstallPrompt = null;
            }
        });
    }
});
