/* --- SHARED PORTFOLIO UTILITIES, DUAL-MODE CONTROLLER & PIXELATE TRANSITION --- */
(function () {
    const ICONS = {
        facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.15 5.96C15.21 5.96 16.12 6.04 16.38 6.07V8.7H14.85C13.63 8.7 13.39 9.28 13.39 10.13V12.06H16.31L15.84 14.96H13.39V21.96C18.17 21.21 21.83 17.06 21.83 12.06C21.83 6.53 17.33 2.04 12 2.04Z"/></svg>',
        whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
        email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
        resume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',
        github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
        creative: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.35 6.15L20.5 10.5l-6.15 2.35L12 19l-2.35-6.15L3.5 10.5l6.15-2.35L12 2zm7 13l1.15 2.85L23 19l-2.85 1.15L19 23l-1.15-2.85L15 19l2.85-1.15L19 15zM5 14l.9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9L5 14z"/></svg>',
        code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.7 15.9L4.8 12l3.9-3.9a1 1 0 10-1.4-1.4l-4.6 4.6a1 1 0 000 1.4l4.6 4.6a1 1 0 001.4-1.4zm6.6 0l3.9-3.9-3.9-3.9a1 1 0 011.4-1.4l4.6 4.6a1 1 0 010 1.4l-4.6 4.6a1 1 0 01-1.4-1.4zM13.7 5.2a1 1 0 00-1.2.7l-3 11.4a1 1 0 001.9.5l3-11.4a1 1 0 00-.7-1.2z"/></svg>',
        external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg>'
    };

    window.AZY_ICONS = ICONS;

    /* --- CUSTOM DUOTONE-STROKE VECTOR ICON LIBRARY (NO EMOJIS) --- */
    const UI_ICONS = {
        // Creative Services
        'film-strip': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.12"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4M10.5 9.5l4 2.5-4 2.5v-5z"/></svg>',
        'bolt-frame': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="currentColor" fill-opacity="0.12"/><path d="M13 7.5l-3.5 5h3l-1 4 3.5-5h-3l1-4z" fill="currentColor" fill-opacity="0.28"/></svg>',
        'clapper': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9z" fill="currentColor" fill-opacity="0.12"/><path d="M3.6 10l15.8-4.2a1.5 1.5 0 0 1 1.8 1.1l.6 2.1L4 10z"/><path d="M7.5 8.9l1.8-3.4M13 7.5l1.8-3.4"/></svg>',
        'camera-aperture': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.6-2h4.8L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9z" fill="currentColor" fill-opacity="0.12"/><circle cx="12" cy="13" r="3.5"/><circle cx="17.2" cy="9.2" r="0.6" fill="currentColor"/></svg>',

        // Achievements
        'rocket': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 9.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/><path d="M5 19c1.5-3.5 3.5-5.5 7-7l5.5-5.5A7.5 7.5 0 0 1 20 4a7.5 7.5 0 0 1-2.5 2.5L12 12c-1.5 3.5-3.5 5.5-7 7z" fill="currentColor" fill-opacity="0.14"/><path d="M9 11l-4 1-1.5 3 3.5-.5M13 15l-1 4-3 1.5.5-3.5"/></svg>',
        'leaf-award': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 4.5C13 4.5 6.5 8 5.5 16.5c4.5 1 12.5-.5 14-12z" fill="currentColor" fill-opacity="0.15"/><path d="M4.5 20.5c2.5-3.5 6-7 11-10"/></svg>',
        'award-trophy': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="currentColor" fill-opacity="0.14"/><path d="M7 6H4.5a1.5 1.5 0 0 0-1.5 1.5V8a3.5 3.5 0 0 0 3.5 3.5H7M17 6h2.5A1.5 1.5 0 0 1 21 7.5V8a3.5 3.5 0 0 1-3.5 3.5H17M12 14v5M8.5 19h7"/></svg>',
        'flask-vfx': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v5.5L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.5V3" fill="currentColor" fill-opacity="0.12"/><path d="M7.5 15h9"/></svg>',
        'sliders': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2.2" fill="currentColor" fill-opacity="0.28"/><circle cx="15.5" cy="12" r="2.2" fill="currentColor" fill-opacity="0.28"/><circle cx="10.5" cy="18" r="2.2" fill="currentColor" fill-opacity="0.28"/></svg>',
        'video-cam': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="13" height="11" rx="2.5" fill="currentColor" fill-opacity="0.14"/><path d="M16 10.5l4.5-2.7a.8.8 0 0 1 1.2.7v7a.8.8 0 0 1-1.2.7L16 13.5"/></svg>',

        // Dev Tools & Capabilities
        'file-image': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l5 5v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4.5A1.5 1.5 0 0 1 6 3z" fill="currentColor" fill-opacity="0.12"/><path d="M14 3v5h5"/><rect x="8.5" y="11" width="7" height="6" rx="1"/><circle cx="10.7" cy="13.2" r="0.8" fill="currentColor"/><path d="M9 16.5l2-1.8 1.5 1.2 1.8-1.8 1.2 2.4"/></svg>',
        'terminal-bolt': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.12"/><path d="M7.5 9.5l3 2.5-3 2.5M12.5 14.5h4"/><path d="M16 7.5l-1.5 2.5h2l-1 2.2"/></svg>',
        'wifi-router': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="14" width="18" height="6" rx="2" fill="currentColor" fill-opacity="0.14"/><path d="M7 17h.01M11 17h.01M17 14v-3.5M8.2 9.2a5.5 5.5 0 0 1 7.6 0M5.5 6.5a9.2 9.2 0 0 1 13 0"/><circle cx="12" cy="11.5" r="1" fill="currentColor"/></svg>',
        'layout-spark': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.12"/><path d="M3 9h18M9 9v11"/><path d="M15.5 12.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" fill="currentColor" fill-opacity="0.3"/></svg>',
        'cpu-cog': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" fill-opacity="0.14"/><rect x="10" y="10" width="4" height="4" rx="0.8"/><path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5"/></svg>',
        'network-node': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5.5" r="2.5" fill="currentColor" fill-opacity="0.18"/><circle cx="5.5" cy="18" r="2.5" fill="currentColor" fill-opacity="0.18"/><circle cx="18.5" cy="18" r="2.5" fill="currentColor" fill-opacity="0.18"/><path d="M12 8v4M12 12l-4.8 4.2M12 12l4.8 4.2"/></svg>',
        'broadcast-screen': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12.5" rx="2.5" fill="currentColor" fill-opacity="0.12"/><path d="M8.5 20h7M12 17v3"/><circle cx="12" cy="10.8" r="1.4" fill="currentColor"/><path d="M9 8.5a4 4 0 0 0 0 4.6M15 8.5a4 4 0 0 1 0 4.6"/></svg>',
        'check-circle': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.16"/><path d="M8.5 12.2l2.4 2.4 4.8-5"/></svg>'
    };

    window.AZY_UI_ICONS = UI_ICONS;
    window.getAzyIcon = function (key) {
        return UI_ICONS[key] || UI_ICONS['layout-spark'];
    };

    let isTransitioning = false;
    let pixelAnimFrame = null;

    /* --- MODE STATE --- */
    window.getStoredPortfolioMode = function () {
        try {
            const params = new URLSearchParams(window.location.search);
            const urlMode = params.get('mode');
            if (urlMode === 'dev' || urlMode === 'creative') return urlMode;
            const saved = localStorage.getItem('azy_portfolio_mode');
            if (saved === 'dev' || saved === 'creative') return saved;
        } catch (e) {}
        return 'creative';
    };

    window.syncModeButtons = function (mode) {
        document.querySelectorAll('.mode-btn').forEach(btn => {
            const active = btn.getAttribute('data-mode-target') === mode;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    };

    window.applyPortfolioMode = function (mode, options) {
        const opts = options || {};
        const safeMode = mode === 'dev' ? 'dev' : 'creative';
        document.documentElement.setAttribute('data-mode', safeMode);

        try {
            localStorage.setItem('azy_portfolio_mode', safeMode);
            if (opts.updateUrl !== false && window.history && window.history.replaceState) {
                const url = new URL(window.location.href);
                if (safeMode === 'dev') url.searchParams.set('mode', 'dev');
                else url.searchParams.delete('mode');
                window.history.replaceState({}, '', url.toString());
            }
        } catch (e) {}

        window.syncModeButtons(safeMode);
        window.dispatchEvent(new CustomEvent('azymodechange', { detail: { mode: safeMode } }));
    };

    /* --- FULL-SCREEN RADIAL PIXELATE TRANSFORMATION ENGINE (TEXT-FREE WAVY LOADER) --- */
    function ensurePixelateOverlay() {
        let overlay = document.getElementById('pixelate-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'pixelate-overlay';
            overlay.setAttribute('aria-hidden', 'true');
            overlay.innerHTML = `
                <canvas id="pixelate-canvas"></canvas>
                <div class="pixelate-flash" id="pixelate-flash"></div>
                <div class="pixelate-wave-wrap" id="pixelate-wave-wrap">
                    <div class="pixelate-wave">
                        <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        return {
            overlay,
            canvas: document.getElementById('pixelate-canvas'),
            flash: document.getElementById('pixelate-flash'),
            wave: document.getElementById('pixelate-wave-wrap')
        };
    }

    function resolveTransitionOrigin(opts, w, h) {
        if (typeof opts.originX === 'number' && typeof opts.originY === 'number') {
            return { x: opts.originX, y: opts.originY };
        }
        const el = opts.originEl || document.getElementById('holo-card');
        if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < h) {
                return { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
            }
        }
        return { x: w * 0.5, y: h * 0.5 };
    }

    function buildTransformationGrid(width, height, targetMode, ox, oy) {
        const cellSize = width < 640 ? 30 : 40;
        const cols = Math.ceil(width / cellSize);
        const rows = Math.ceil(height / cellSize);

        // Max radial distance from click origin to farthest corner
        const maxDist = Math.max(
            Math.hypot(ox, oy),
            Math.hypot(width - ox, oy),
            Math.hypot(ox, height - oy),
            Math.hypot(width - ox, height - oy),
            1
        );

        const devCore = ['#04090d', '#071219', '#0a1c26', '#0d2633', '#0f172a'];
        const devEnergy = ['#06b6d4', '#22d3ee', '#34d399', '#e2e8f0'];
        const creativeCore = ['#07070c', '#0e0e18', '#141428', '#1c1a36', '#1e293b'];
        const creativeEnergy = ['#3b82f6', '#60a5fa', '#8b5cf6', '#e2e8f0'];

        const corePalette = targetMode === 'dev' ? devCore : creativeCore;
        const energyPalette = targetMode === 'dev' ? devEnergy : creativeEnergy;

        const cells = [];
        for (let r = 0; r < rows; r++) {
            const cy = r * cellSize + cellSize * 0.5;
            for (let c = 0; c < cols; c++) {
                const cx = c * cellSize + cellSize * 0.5;
                const normDist = Math.hypot(cx - ox, cy - oy) / maxDist;
                const jitter = (Math.random() - 0.5) * 0.16;
                const threshold = Math.min(0.98, Math.max(0.01, normDist * 0.86 + 0.05 + jitter));

                const roll = Math.random();
                const baseColor = corePalette[Math.floor(Math.random() * corePalette.length)];
                const energyColor = energyPalette[Math.floor(Math.random() * energyPalette.length)];

                cells.push({
                    x: c * cellSize,
                    y: r * cellSize,
                    size: cellSize,
                    threshold,
                    baseColor,
                    energyColor,
                    spark: roll > 0.72
                });
            }
        }
        return { cells, cellSize };
    }

    window.playPixelateTransition = function (targetMode, onMidpoint, options) {
        const opts = options || {};
        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
            if (typeof onMidpoint === 'function') onMidpoint();
            return;
        }
        if (isTransitioning) return;
        isTransitioning = true;

        if (pixelAnimFrame) cancelAnimationFrame(pixelAnimFrame);

        const { overlay, canvas, flash, wave } = ensurePixelateOverlay();
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        const origin = resolveTransitionOrigin(opts, w, h);
        overlay.style.setProperty('--tx', origin.x.toFixed(0) + 'px');
        overlay.style.setProperty('--ty', origin.y.toFixed(0) + 'px');

        const grid = buildTransformationGrid(w, h, targetMode, origin.x, origin.y);
        wave.setAttribute('data-target', targetMode);

        // Trigger 3D holographic card spin animation if visible
        const holoCard = document.getElementById('holo-card');
        if (holoCard && !opts.inOnly) {
            holoCard.classList.remove('is-transforming');
            void holoCard.offsetWidth;
            holoCard.classList.add('is-transforming');
        }

        overlay.classList.add('active');
        flash.classList.add('pulse');

        const inDuration = 340;
        const holdDuration = opts.inOnly ? 60 : 120;
        const outDuration = 410;
        const startTime = performance.now();
        let midpointFired = false;

        function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
        function easeInOutQuad(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

        function drawWave(progress, revealMode) {
            ctx.clearRect(0, 0, w, h);
            const cells = grid.cells;
            const rimWidth = 0.16;

            for (let i = 0; i < cells.length; i++) {
                const cell = cells[i];
                const visible = revealMode
                    ? (cell.threshold >= progress)
                    : (cell.threshold <= progress);

                if (!visible) continue;

                const delta = revealMode
                    ? (cell.threshold - progress)
                    : (progress - cell.threshold);

                // Leading shockwave edge glows with bright cyan/blue/chrome pixel fragments
                if (delta < rimWidth) {
                    const edgeRatio = delta / rimWidth;
                    const pad = Math.floor((1 - edgeRatio) * cell.size * 0.28);
                    const drawSize = cell.size - pad * 2 + 1;
                    ctx.fillStyle = cell.energyColor;
                    ctx.fillRect(cell.x + pad, cell.y + pad, drawSize, drawSize);

                    // Bright white-chrome core pixel right at the shockwave crest
                    if (cell.spark && edgeRatio < 0.55) {
                        const core = Math.max(6, Math.floor(drawSize * 0.45));
                        const offset = Math.floor((drawSize - core) * 0.5);
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(cell.x + pad + offset, cell.y + pad + offset, core, core);
                    }
                } else {
                    ctx.fillStyle = cell.baseColor;
                    ctx.fillRect(cell.x, cell.y, cell.size + 1, cell.size + 1);

                    // Subtle metallic micro-pixel glint across the filled mosaic
                    if (cell.spark && delta < 0.42) {
                        ctx.fillStyle = cell.energyColor;
                        ctx.fillRect(cell.x + 3, cell.y + 3, Math.max(4, Math.floor(cell.size * 0.22)), 3);
                    }
                }
            }
        }

        function cleanup() {
            ctx.clearRect(0, 0, w, h);
            overlay.classList.remove('active');
            wave.classList.remove('show');
            flash.classList.remove('pulse');
            if (holoCard) holoCard.classList.remove('is-transforming');
            isTransitioning = false;
        }

        function tick(now) {
            const elapsed = now - startTime;

            if (opts.outOnly) {
                const p = easeOutCubic(Math.min(1, elapsed / outDuration));
                if (p < 0.22) wave.classList.add('show');
                else wave.classList.remove('show');
                if (p > 0.3) flash.classList.remove('pulse');
                drawWave(p, true);
                if (elapsed < outDuration) {
                    pixelAnimFrame = requestAnimationFrame(tick);
                } else {
                    cleanup();
                }
                return;
            }

            if (elapsed <= inDuration) {
                const p = easeInOutQuad(Math.min(1, elapsed / inDuration));
                drawWave(p * 1.08, false);
                if (p > 0.38) wave.classList.add('show');
                if (p > 0.65) flash.classList.remove('pulse');
                pixelAnimFrame = requestAnimationFrame(tick);
            } else if (elapsed <= inDuration + holdDuration) {
                drawWave(1.25, false);
                wave.classList.add('show');
                if (!midpointFired) {
                    midpointFired = true;
                    if (typeof onMidpoint === 'function') onMidpoint();
                    flash.classList.add('pulse');
                    document.querySelectorAll('.hero-content').forEach(el => {
                        el.classList.remove('is-materializing');
                        void el.offsetWidth;
                        el.classList.add('is-materializing');
                    });
                }
                if (opts.inOnly && elapsed >= inDuration + holdDuration - 16) {
                    isTransitioning = false;
                    return;
                }
                pixelAnimFrame = requestAnimationFrame(tick);
            } else {
                if (opts.inOnly) {
                    isTransitioning = false;
                    return;
                }
                const outElapsed = elapsed - (inDuration + holdDuration);
                const p = easeOutCubic(Math.min(1, outElapsed / outDuration));
                if (p > 0.16) wave.classList.remove('show');
                if (p > 0.24) flash.classList.remove('pulse');
                drawWave(p * 1.06, true);
                if (outElapsed < outDuration) {
                    pixelAnimFrame = requestAnimationFrame(tick);
                } else {
                    cleanup();
                }
            }
        }

        pixelAnimFrame = requestAnimationFrame(tick);
    };

    window.switchPortfolioMode = function (targetMode, options) {
        const opts = options || {};
        const safeTarget = targetMode === 'dev' ? 'dev' : 'creative';
        const isCatalogPage = opts.isCatalog || document.body.dataset.page === 'catalog';

        if (isCatalogPage && safeTarget === 'dev') {
            try {
                localStorage.setItem('azy_portfolio_mode', 'dev');
                sessionStorage.setItem('azy_pixel_reveal', 'dev');
            } catch (e) {}
            window.playPixelateTransition('dev', () => {
                window.location.href = 'index.html?mode=dev';
            }, { inOnly: true, originEl: opts.originEl });
            return;
        }

        if (isCatalogPage && safeTarget === 'creative') {
            window.applyPortfolioMode('creative', { updateUrl: false });
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        const current = document.documentElement.getAttribute('data-mode') || 'creative';
        if (current === safeTarget) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        window.closeProfileMenu();
        const stayInPlace = opts.fromCard && window.scrollY < 260;
        window.playPixelateTransition(safeTarget, () => {
            window.applyPortfolioMode(safeTarget);
            if (!stayInPlace) {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }
        }, { originEl: opts.originEl });
    };

    /* --- INTRO LOADER --- */
    window.hideIntroLoader = function (delayMs) {
        const intro = document.getElementById('intro-layer');
        if (!intro) return;

        let alreadySeen = false;
        try {
            alreadySeen = sessionStorage.getItem('azy_intro_seen') === '1';
            sessionStorage.setItem('azy_intro_seen', '1');
        } catch (e) {
            alreadySeen = false;
        }

        if (alreadySeen || document.documentElement.classList.contains('skip-intro')) {
            intro.style.display = 'none';
            return;
        }

        setTimeout(() => {
            intro.style.opacity = '0';
            intro.style.pointerEvents = 'none';
            setTimeout(() => { intro.style.display = 'none'; }, 500);
        }, typeof delayMs === 'number' ? delayMs : 420);
    };

    /* --- PROFILE MENU --- */
    window.populateProfileMenu = function (data) {
        const popup = document.getElementById('profile-popup');
        if (!popup || !data || !data.footer || !data.footer.links) return;

        const links = data.footer.links;
        const items = [];

        if (links.github) {
            items.push(`<a href="${links.github}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.github} GitHub</a>`);
        }
        if (links.facebook) {
            items.push(`<a href="${links.facebook}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.facebook} Facebook</a>`);
        }
        if (links.whatsapp) {
            items.push(`<a href="${links.whatsapp}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.whatsapp} WhatsApp</a>`);
        }
        if (links.email) {
            items.push(`<button type="button" class="popup-item" onclick="copyEmail('${links.email}')">${ICONS.email} Email Me</button>`);
        }
        if (links.resumePdf) {
            items.push(`<a href="${links.resumePdf}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.resume} Resume (PDF)</a>`);
        }
        if (links.linkedin) {
            items.push(`<a href="${links.linkedin}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.linkedin} LinkedIn</a>`);
        }

        popup.innerHTML = items.join('');
    };

    window.toggleProfileMenu = function (e) {
        if (e) e.stopPropagation();
        const popup = document.getElementById('profile-popup');
        const trigger = document.getElementById('profile-trigger');
        if (!popup) return;
        const isOpen = popup.classList.toggle('active');
        if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
    };

    window.closeProfileMenu = function () {
        const popup = document.getElementById('profile-popup');
        const trigger = document.getElementById('profile-trigger');
        if (popup && popup.classList.contains('active')) {
            popup.classList.remove('active');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
    };

    window.copyEmail = function (email) {
        const showToast = () => {
            const toast = document.getElementById('toast');
            if (!toast) return;
            toast.classList.add('show');
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 3000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(showToast).catch(() => {
                fallbackCopy(email);
                showToast();
            });
        } else {
            fallbackCopy(email);
            showToast();
        }
        window.closeProfileMenu();
    };

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
    }

    window.bindBubbleButtons = function (root) {
        const scope = root || document;
        scope.querySelectorAll('.bubble-btn').forEach(btn => {
            if (btn.dataset.bubbleBound === '1') return;
            btn.dataset.bubbleBound = '1';
            btn.addEventListener('mousemove', function (e) {
                const rect = this.getBoundingClientRect();
                this.style.setProperty('--x', (e.clientX - rect.left) + 'px');
                this.style.setProperty('--y', (e.clientY - rect.top) + 'px');
            });
        });
    };

    document.addEventListener('click', (e) => {
        const popup = document.getElementById('profile-popup');
        const trigger = document.getElementById('profile-trigger');
        if (popup && popup.classList.contains('active') && !popup.contains(e.target) && (!trigger || !trigger.contains(e.target))) {
            window.closeProfileMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closeProfileMenu();
    });

    document.addEventListener('DOMContentLoaded', () => {
        window.bindBubbleButtons(document);

        // If arriving via cross-page pixelate transition (e.g., catalog -> Dev Mode)
        try {
            const pendingReveal = sessionStorage.getItem('azy_pixel_reveal');
            if (pendingReveal) {
                sessionStorage.removeItem('azy_pixel_reveal');
                window.playPixelateTransition(pendingReveal, null, { outOnly: true });
            }
        } catch (e) {}
    });
})();
