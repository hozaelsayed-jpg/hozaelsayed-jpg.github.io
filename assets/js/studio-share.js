/* =====================================================================
   Anwar Al-Furqan — Design Studio («استوديو أنوار الفرقان»)
   & Ready-to-Share Gallery («كن سبباً في الخير»)
   100% Client-Side Canvas Rendering ($0, Privacy-First, Offline Fonts)
   ===================================================================== */

(function () {
    const STUDIO_PRESET_KEY = 'anwar_studio_preset_v1';
    const SHARE_COUNT_KEY = 'anwar_share_good_count';

    const STUDIO_RATIOS = {
        '1:1': { w: 1080, h: 1080, label: 'مربع 1:1 (بوست)' },
        '4:5': { w: 1080, h: 1350, label: 'عمودي 4:5 (إنستغرام)' },
        '9:16': { w: 1080, h: 1920, label: 'ستوري 9:16 (واتساب/ريلز)' },
        '16:9': { w: 1280, h: 720, label: 'عرضي 16:9 (يوتيوب/X)' }
    };

    const STUDIO_THEMES = {
        'andalus-gold': {
            name: 'ليل ذهبي أندلسي',
            bgType: 'radial',
            c1: '#231c11', c2: '#090806',
            text: '#f5efe1', accent: '#d4a24c', ref: '#f3d082',
            pattern: 'diamonds', isDark: true, preview: 'linear-gradient(135deg,#231c11,#090806)'
        },
        'emerald-mosque': {
            name: 'زمرد المسجد',
            bgType: 'radial',
            c1: '#0f4735', c2: '#041811',
            text: '#f4f7f2', accent: '#dfbe6f', ref: '#ebd291',
            pattern: 'stars', isDark: true, preview: 'linear-gradient(135deg,#0f4735,#041811)'
        },
        'night-crescent': {
            name: 'ليلة الهلال',
            bgType: 'vertical',
            c1: '#152b52', c2: '#060c1a',
            text: '#f3f5fa', accent: '#edd08c', ref: '#f5dfaa',
            pattern: 'crescent', isDark: true, preview: 'linear-gradient(180deg,#152b52,#060c1a)'
        },
        'parchment': {
            name: 'مخطوطة كريمية',
            bgType: 'radial',
            c1: '#faf3e4', c2: '#e6d3b0',
            text: '#231a10', accent: '#8e6522', ref: '#6e4c14',
            pattern: 'diamonds', isDark: false, preview: 'linear-gradient(135deg,#faf3e4,#e6d3b0)'
        },
        'sham-sky': {
            name: 'سماوي شامي',
            bgType: 'radial',
            c1: '#1b4965', c2: '#081b29',
            text: '#f0f6fa', accent: '#efd79e', ref: '#f5e4bc',
            pattern: 'stars', isDark: true, preview: 'linear-gradient(135deg,#1b4965,#081b29)'
        },
        'warm-marble': {
            name: 'رخام دافئ',
            bgType: 'vertical',
            c1: '#f5f2ec', c2: '#dcd4c6',
            text: '#1e1a15', accent: '#99722c', ref: '#75561c',
            pattern: 'minimal-dots', isDark: false, preview: 'linear-gradient(135deg,#f5f2ec,#dcd4c6)'
        },
        'desert-dusk': {
            name: 'غروب هادئ',
            bgType: 'vertical',
            c1: '#4a2525', c2: '#1a0e10',
            text: '#f8efe8', accent: '#e8b98a', ref: '#f2cba2',
            pattern: 'stars', isDark: true, preview: 'linear-gradient(180deg,#4a2525,#1a0e10)'
        },
        'olive-sage': {
            name: 'زيتوني مبارك',
            bgType: 'radial',
            c1: '#2e3e2f', c2: '#111912',
            text: '#f3efe2', accent: '#d8b66c', ref: '#e8cf94',
            pattern: 'diamonds', isDark: true, preview: 'linear-gradient(135deg,#2e3e2f,#111912)'
        },
        'pure-obsidian': {
            name: 'أسود ملكي',
            bgType: 'radial',
            c1: '#181818', c2: '#030303',
            text: '#faf6ee', accent: '#e5c67e', ref: '#f0d79c',
            pattern: 'minimal-dots', isDark: true, preview: 'linear-gradient(135deg,#181818,#030303)'
        },
        'custom-image': {
            name: 'صورتي الخاصة',
            bgType: 'image',
            c1: '#1a1610', c2: '#090806',
            text: '#ffffff', accent: '#e6c273', ref: '#f5dc9f',
            pattern: 'none', isDark: true, preview: 'linear-gradient(135deg,#3f3f46,#18181b)'
        }
    };

    const STUDIO_FONTS = {
        quran: [
            { id: 'Amiri', label: 'أميري القرآني (كلاسيكي دقيق)', stack: "'Amiri', serif" },
            { id: 'Scheherazade New', label: 'شهرزاد نيو (واضح للتشكيل والوقف)', stack: "'Scheherazade New', 'Amiri', serif" }
        ],
        general: [
            { id: 'Amiri', label: 'أميري (نسخ فاخر)', stack: "'Amiri', serif" },
            { id: 'Scheherazade New', label: 'شهرزاد نيو (نسخ عريض)', stack: "'Scheherazade New', 'Amiri', serif" },
            { id: 'Cairo', label: 'كايرو (عصري أنيق)', stack: "'Cairo', 'Tajawal', sans-serif" },
            { id: 'Aref Ruqaa', label: 'عارف رقعة (فني للدعاء والعناوين)', stack: "'Aref Ruqaa', 'Amiri', serif" },
            { id: 'Reem Kufi', label: 'ريم كوفي (هندسي عصري)', stack: "'Reem Kufi', 'Cairo', sans-serif" }
        ]
    };

    const DEFAULT_STATE = {
        source: 'quran',        // quran | azkar | daily | dua | custom
        contentType: 'quran',   // quran | zikr | hadith | dua | custom
        surahId: 1,
        ayahFrom: 1,
        ayahTo: 3,
        azkarChapterIdx: 26,    // chapter 27 morning azkar fallback
        azkarItemIdx: 0,
        dailyIdx: 0,
        duaCat: 'quranic',
        duaIdx: 0,
        text: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
        reference: 'سورة الفاتحة • الآية 2',
        englishLine: '',
        ratio: '1:1',
        theme: 'andalus-gold',
        frame: 'double-star',   // double-star | mihrab | minimal-line | corner-ornament | none
        font: 'Amiri',
        fontScale: 1.0,
        lineHeight: 1.78,
        align: 'center',        // center | right
        textColor: '',
        accentColor: '',
        overlayDim: 0.56,
        showBismillah: false,
        showRef: true,
        showEnglish: false,
        logoStyle: 'badge',     // badge | blend | pill
        logoPos: 'bottom',      // bottom | top | top-right | bottom-right | hidden
        showSignature: true,
        siteLabel: 'anwar-al-furqan.surge.sh',
        handleLabel: '@anwaralfurqan1',
        customBadge: ''
    };

    let studioState = Object.assign({}, DEFAULT_STATE);
    let customBgImg = null;
    let logoImg = null;
    let logoLoadPromise = null;
    let studioInitDone = false;
    let lastRenderedDataUrl = '';
    let carouselSlides = [];
    let azkarPackSlides = [];
    let shareGoodState = {
        cat: 'all',
        ratio: '1:1',
        seed: 0,
        items: [],
        rendering: false
    };

    function getShareCount() {
        return parseInt(localStorage.getItem(SHARE_COUNT_KEY) || '0', 10) || 0;
    }

    function bumpShareCount(by = 1) {
        const next = getShareCount() + by;
        localStorage.setItem(SHARE_COUNT_KEY, String(next));
        document.querySelectorAll('.anwar-share-count-val').forEach(el => {
            el.textContent = String(next);
        });
    }

    function loadLogoImage() {
        if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) return Promise.resolve(logoImg);
        if (logoLoadPromise) return logoLoadPromise;
        logoLoadPromise = new Promise((resolve) => {
            const img = new Image();
            img.onload = () => { logoImg = img; resolve(img); };
            img.onerror = () => resolve(null);
            img.src = 'assets/images/logo.png';
        });
        return logoLoadPromise;
    }

    async function ensureStudioFontLoaded(fontFamily, weight = 400) {
        if (!document.fonts || !document.fonts.load) return;
        const safe = String(fontFamily || 'Amiri');
        try {
            await Promise.all([
                document.fonts.load(`${weight} 48px "${safe}"`),
                document.fonts.load(`700 32px "Cairo"`),
                document.fonts.load(`400 32px "Cairo"`),
                document.fonts.load(`700 40px "Amiri"`)
            ]);
            await document.fonts.ready;
        } catch {
            // Canvas falls back safely if a font fails on constrained browsers
        }
    }

    function getEffectiveColors(cfg) {
        const th = STUDIO_THEMES[cfg.theme] || STUDIO_THEMES['andalus-gold'];
        return {
            theme: th,
            textColor: cfg.textColor || th.text,
            accentColor: cfg.accentColor || th.accent,
            refColor: cfg.accentColor || th.ref,
            isDark: th.isDark
        };
    }

    function drawIslamicPattern(ctx, W, H, pattern, accent, isDark) {
        if (!pattern || pattern === 'none') return;
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.fillStyle = accent;
        const baseAlpha = isDark ? 0.08 : 0.11;

        if (pattern === 'diamonds') {
            const step = Math.round(Math.min(W, H) / 9);
            ctx.globalAlpha = baseAlpha;
            ctx.lineWidth = 1.2;
            for (let y = -step; y < H + step; y += step) {
                for (let x = -step; x < W + step; x += step) {
                    ctx.beginPath();
                    ctx.moveTo(x + step / 2, y);
                    ctx.lineTo(x + step, y + step / 2);
                    ctx.lineTo(x + step / 2, y + step);
                    ctx.lineTo(x, y + step / 2);
                    ctx.closePath();
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.arc(x + step / 2, y + step / 2, step * 0.07, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }
        } else if (pattern === 'stars') {
            const step = Math.round(Math.min(W, H) / 7);
            ctx.globalAlpha = baseAlpha;
            ctx.lineWidth = 1.2;
            for (let y = step / 2; y < H + step; y += step) {
                for (let x = step / 2; x < W + step; x += step) {
                    const r = step * 0.24;
                    ctx.save();
                    ctx.translate(x, y);
                    ctx.strokeRect(-r, -r, r * 2, r * 2);
                    ctx.rotate(Math.PI / 4);
                    ctx.strokeRect(-r, -r, r * 2, r * 2);
                    ctx.restore();
                }
            }
        } else if (pattern === 'minimal-dots') {
            const step = Math.round(Math.min(W, H) / 14);
            ctx.globalAlpha = baseAlpha * 1.1;
            for (let y = step / 2; y < H; y += step) {
                for (let x = step / 2; x < W; x += step) {
                    ctx.beginPath();
                    ctx.arc(x, y, 1.8, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        } else if (pattern === 'crescent') {
            // Serene distant minimalist stars
            ctx.globalAlpha = 0.22;
            const pts = [
                [0.14, 0.16, 2.2], [0.24, 0.11, 1.5], [0.35, 0.20, 1.8], [0.68, 0.13, 2.0],
                [0.78, 0.19, 1.4], [0.86, 0.12, 2.2], [0.18, 0.34, 1.2], [0.82, 0.33, 1.3],
                [0.29, 0.27, 1.0], [0.72, 0.26, 1.2], [0.51, 0.10, 1.6]
            ];
            pts.forEach(([px, py, r]) => {
                ctx.beginPath();
                ctx.arc(W * px, H * py, r * 1.4, 0, Math.PI * 2);
                ctx.fill();
            });
            // Subtle crescent glow top-left
            const cx = W * 0.17;
            const cy = H * 0.16;
            const cr = Math.min(W, H) * 0.055;
            ctx.globalAlpha = 0.3;
            ctx.beginPath();
            ctx.arc(cx, cy, cr, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = 'source-over';
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#152b52');
            sky.addColorStop(1, '#060c1a');
            ctx.fillStyle = sky;
            ctx.beginPath();
            ctx.arc(cx + cr * 0.36, cy - cr * 0.16, cr * 0.88, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    function drawCornerRosette(ctx, x, y, r, accent) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = accent;
        ctx.fillStyle = accent;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -r); ctx.lineTo(r * 0.32, -r * 0.32);
        ctx.lineTo(r, 0); ctx.lineTo(r * 0.32, r * 0.32);
        ctx.lineTo(0, r); ctx.lineTo(-r * 0.32, r * 0.32);
        ctx.lineTo(-r, 0); ctx.lineTo(-r * 0.32, -r * 0.32);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    function drawFrame(ctx, W, H, frame, accent) {
        if (!frame || frame === 'none') return;
        const pad = Math.round(Math.min(W, H) * 0.048);
        const inner = pad + Math.round(Math.min(W, H) * 0.017);
        ctx.save();
        ctx.strokeStyle = accent;

        if (frame === 'double-star') {
            ctx.lineWidth = 3.5;
            ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
            ctx.globalAlpha = 0.45;
            ctx.lineWidth = 1.6;
            ctx.strokeRect(inner, inner, W - inner * 2, H - inner * 2);
            ctx.globalAlpha = 0.9;
            const r = Math.max(12, Math.round(Math.min(W, H) * 0.02));
            drawCornerRosette(ctx, inner, inner, r, accent);
            drawCornerRosette(ctx, W - inner, inner, r, accent);
            drawCornerRosette(ctx, inner, H - inner, r, accent);
            drawCornerRosette(ctx, W - inner, H - inner, r, accent);
        } else if (frame === 'mihrab') {
            ctx.lineWidth = 3;
            ctx.globalAlpha = 0.85;
            const archTop = pad + Math.round(Math.min(W, H) * 0.04);
            const shoulderY = pad + Math.round(H * 0.17);
            ctx.beginPath();
            ctx.moveTo(pad, H - pad);
            ctx.lineTo(pad, shoulderY);
            ctx.quadraticCurveTo(pad, archTop + 28, W / 2, archTop);
            ctx.quadraticCurveTo(W - pad, archTop + 28, W - pad, shoulderY);
            ctx.lineTo(W - pad, H - pad);
            ctx.closePath();
            ctx.stroke();

            ctx.globalAlpha = 0.32;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(pad + 14, pad + 14, W - (pad + 14) * 2, H - (pad + 14) * 2);
        } else if (frame === 'minimal-line') {
            ctx.globalAlpha = 0.65;
            ctx.lineWidth = 2;
            ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
            const d = 7;
            ctx.fillStyle = accent;
            ctx.globalAlpha = 0.9;
            [[W / 2, pad], [W / 2, H - pad]].forEach(([cx, cy]) => {
                ctx.beginPath();
                ctx.moveTo(cx, cy - d); ctx.lineTo(cx + d, cy);
                ctx.lineTo(cx, cy + d); ctx.lineTo(cx - d, cy);
                ctx.closePath(); ctx.fill();
            });
        } else if (frame === 'corner-ornament') {
            const len = Math.round(Math.min(W, H) * 0.11);
            ctx.lineWidth = 4;
            ctx.globalAlpha = 0.9;
            // Top-left
            ctx.beginPath(); ctx.moveTo(pad, pad + len); ctx.lineTo(pad, pad); ctx.lineTo(pad + len, pad); ctx.stroke();
            // Top-right
            ctx.beginPath(); ctx.moveTo(W - pad - len, pad); ctx.lineTo(W - pad, pad); ctx.lineTo(W - pad, pad + len); ctx.stroke();
            // Bottom-left
            ctx.beginPath(); ctx.moveTo(pad, H - pad - len); ctx.lineTo(pad, H - pad); ctx.lineTo(pad + len, H - pad); ctx.stroke();
            // Bottom-right
            ctx.beginPath(); ctx.moveTo(W - pad - len, H - pad); ctx.lineTo(W - pad, H - pad); ctx.lineTo(W - pad, H - pad - len); ctx.stroke();
        }
        ctx.restore();
    }

    function drawLogoStamp(ctx, W, H, cfg, colors, logo) {
        if (cfg.logoPos === 'hidden' && !cfg.showSignature) return;
        const unit = Math.min(W, H);
        const pad = Math.round(unit * 0.09);
        const logoSize = Math.round(unit * (cfg.ratio === '16:9' ? 0.105 : 0.088));
        const sigText = cfg.showSignature
            ? [cfg.siteLabel, cfg.handleLabel].map(s => (s || '').trim()).filter(Boolean).join('  •  ')
            : '';

        const drawLogoAt = (cx, cy, size) => {
            if (!logo) {
                ctx.save();
                ctx.fillStyle = colors.accentColor;
                ctx.font = `700 ${Math.round(size * 0.42)}px "Cairo", Arial, sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('✦ أنوار الفرقان ✦', cx, cy);
                ctx.restore();
                return;
            }
            ctx.save();
            if (cfg.logoStyle === 'blend' && colors.isDark) {
                ctx.globalCompositeOperation = 'screen';
                ctx.drawImage(logo, cx - size / 2, cy - size / 2, size, size);
            } else {
                // Circular gold-ringed luxury seal (looks great on dark & light!)
                ctx.beginPath();
                ctx.arc(cx, cy, size / 2 + 2.5, 0, Math.PI * 2);
                ctx.fillStyle = '#0c0b08';
                ctx.fill();
                ctx.lineWidth = 2.6;
                ctx.strokeStyle = colors.accentColor;
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(cx, cy, size / 2 - 1, 0, Math.PI * 2);
                ctx.clip();
                ctx.drawImage(logo, cx - size / 2, cy - size / 2, size, size);
            }
            ctx.restore();
        };

        if (cfg.logoPos === 'hidden') {
            if (sigText) {
                ctx.save();
                ctx.direction = 'ltr';
                ctx.textAlign = 'center';
                ctx.fillStyle = colors.accentColor;
                ctx.globalAlpha = 0.85;
                ctx.font = `600 ${Math.round(unit * 0.022)}px "Cairo", Arial, sans-serif`;
                ctx.fillText(sigText, W / 2, H - pad + 6);
                ctx.restore();
            }
            return;
        }

        if (cfg.logoStyle === 'pill' && (cfg.logoPos === 'bottom' || cfg.logoPos === 'top')) {
            const cy = cfg.logoPos === 'top' ? pad + logoSize * 0.42 : H - pad - logoSize * 0.1;
            const fontSz = Math.round(unit * 0.021);
            const titleSz = Math.round(unit * 0.025);
            ctx.save();
            ctx.font = `700 ${titleSz}px "Cairo", Arial, sans-serif`;
            const tw = ctx.measureText('أنوار الفرقان').width;
            ctx.font = `500 ${fontSz}px "Cairo", Arial, sans-serif`;
            const sw = sigText ? ctx.measureText(sigText).width : 0;
            const innerW = Math.max(tw, sw) + logoSize * 0.9 + 52;
            const pillW = Math.min(W - pad * 1.4, innerW);
            const pillH = Math.round(logoSize * 0.86);
            const px = (W - pillW) / 2;
            const py = cy - pillH / 2;
            ctx.fillStyle = colors.isDark ? 'rgba(12,10,8,0.68)' : 'rgba(255,252,244,0.88)';
            ctx.strokeStyle = colors.accentColor;
            ctx.lineWidth = 1.8;
            roundRectPath(ctx, px, py, pillW, pillH, pillH / 2);
            ctx.fill();
            ctx.globalAlpha = 0.72;
            ctx.stroke();
            ctx.restore();

            drawLogoAt(px + pillW - pillH * 0.56, cy, Math.round(pillH * 0.78));
            ctx.save();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textCenterX = px + (pillW - pillH * 0.8) / 2 + 8;
            ctx.fillStyle = colors.accentColor;
            ctx.font = `700 ${titleSz}px "Cairo", Arial, sans-serif`;
            ctx.direction = 'rtl';
            ctx.fillText('أنوار الفرقان', textCenterX, sigText ? cy - pillH * 0.16 : cy);
            if (sigText) {
                ctx.direction = 'ltr';
                ctx.globalAlpha = 0.88;
                ctx.fillStyle = colors.textColor;
                ctx.font = `500 ${fontSz}px "Cairo", Arial, sans-serif`;
                ctx.fillText(sigText, textCenterX, cy + pillH * 0.2);
            }
            ctx.restore();
            return;
        }

        // Standard badge / blend placements
        if (cfg.logoPos === 'top') {
            drawLogoAt(W / 2, pad + logoSize * 0.45, logoSize);
            if (sigText) {
                ctx.save();
                ctx.direction = 'ltr';
                ctx.textAlign = 'center';
                ctx.fillStyle = colors.accentColor;
                ctx.globalAlpha = 0.82;
                ctx.font = `600 ${Math.round(unit * 0.021)}px "Cairo", Arial, sans-serif`;
                ctx.fillText(sigText, W / 2, H - pad + 4);
                ctx.restore();
            }
        } else if (cfg.logoPos === 'top-right') {
            drawLogoAt(W - pad - logoSize * 0.45, pad + logoSize * 0.45, logoSize);
            if (sigText) {
                ctx.save();
                ctx.direction = 'ltr';
                ctx.textAlign = 'center';
                ctx.fillStyle = colors.accentColor;
                ctx.globalAlpha = 0.82;
                ctx.font = `600 ${Math.round(unit * 0.021)}px "Cairo", Arial, sans-serif`;
                ctx.fillText(sigText, W / 2, H - pad + 4);
                ctx.restore();
            }
        } else if (cfg.logoPos === 'bottom-right') {
            drawLogoAt(W - pad - logoSize * 0.45, H - pad - logoSize * 0.25, logoSize);
            if (sigText) {
                ctx.save();
                ctx.direction = 'ltr';
                ctx.textAlign = 'left';
                ctx.fillStyle = colors.accentColor;
                ctx.globalAlpha = 0.85;
                ctx.font = `600 ${Math.round(unit * 0.021)}px "Cairo", Arial, sans-serif`;
                ctx.fillText(sigText, pad, H - pad - logoSize * 0.16);
                ctx.restore();
            }
        } else {
            // bottom center (default signature)
            const ly = sigText ? H - pad - logoSize * 0.56 : H - pad - logoSize * 0.25;
            drawLogoAt(W / 2, ly, logoSize);
            if (sigText) {
                ctx.save();
                ctx.direction = 'ltr';
                ctx.textAlign = 'center';
                ctx.fillStyle = colors.accentColor;
                ctx.globalAlpha = 0.85;
                ctx.font = `600 ${Math.round(unit * 0.021)}px "Cairo", Arial, sans-serif`;
                ctx.fillText(sigText, W / 2, H - pad + 8);
                ctx.restore();
            }
        }
    }

    function roundRectPath(ctx, x, y, w, h, r) {
        const rad = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.arcTo(x + w, y, x + w, y + h, rad);
        ctx.arcTo(x + w, y + h, x, y + h, rad);
        ctx.arcTo(x, y + h, x, y, rad);
        ctx.arcTo(x, y, x + w, y, rad);
        ctx.closePath();
    }

    function wrapTextLines(ctx, text, maxW) {
        const paragraphs = String(text || '').replace(/\r/g, '').split('\n');
        const out = [];
        paragraphs.forEach((para) => {
            const cleaned = para.trim().replace(/\s+/g, ' ');
            if (!cleaned) { out.push(''); return; }
            const words = cleaned.split(' ');
            let line = '';
            for (const w of words) {
                const test = line ? `${line} ${w}` : w;
                if (ctx.measureText(test).width > maxW && line) {
                    out.push(line);
                    line = w;
                } else {
                    line = test;
                }
            }
            if (line) out.push(line);
        });
        return out;
    }

    function drawCoverImage(ctx, img, W, H) {
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = W / H;
        let dw = W, dh = H, dx = 0, dy = 0;
        if (ir > cr) {
            dw = H * ir;
            dx = (W - dw) / 2;
        } else {
            dh = W / ir;
            dy = (H - dh) / 2;
        }
        ctx.drawImage(img, dx, dy, dw, dh);
    }

    async function renderCardToCanvas(canvas, rawCfg, bgImageOverride = null) {
        const cfg = Object.assign({}, DEFAULT_STATE, rawCfg || {});
        const ratio = STUDIO_RATIOS[cfg.ratio] || STUDIO_RATIOS['1:1'];
        const W = ratio.w;
        const H = ratio.h;
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        // Enforce Quran font lock at render time too
        const isQuran = cfg.contentType === 'quran';
        const allowed = isQuran ? STUDIO_FONTS.quran : STUDIO_FONTS.general;
        const chosenFontObj = allowed.find(f => f.id === cfg.font) || allowed[0];

        await Promise.all([
            ensureStudioFontLoaded(chosenFontObj.id, 400),
            ensureStudioFontLoaded(chosenFontObj.id, 700)
        ]);
        const logo = await loadLogoImage();
        const colors = getEffectiveColors(cfg);
        const unit = Math.min(W, H);

        // 1. Background
        const imgToDraw = bgImageOverride || (cfg.theme === 'custom-image' ? customBgImg : null);
        if (imgToDraw && imgToDraw.complete && imgToDraw.naturalWidth > 0) {
            drawCoverImage(ctx, imgToDraw, W, H);
            ctx.fillStyle = `rgba(8, 7, 5, ${Math.max(0.15, Math.min(0.88, Number(cfg.overlayDim) || 0.55))})`;
            ctx.fillRect(0, 0, W, H);
        } else if (colors.theme.bgType === 'vertical') {
            const bg = ctx.createLinearGradient(0, 0, 0, H);
            bg.addColorStop(0, colors.theme.c1);
            bg.addColorStop(1, colors.theme.c2);
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);
        } else {
            const bg = ctx.createRadialGradient(W / 2, H * 0.44, unit * 0.08, W / 2, H / 2, Math.max(W, H) * 0.72);
            bg.addColorStop(0, colors.theme.c1);
            bg.addColorStop(1, colors.theme.c2);
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);
        }

        // Soft vignette glow
        if (colors.isDark && !imgToDraw) {
            const glow = ctx.createRadialGradient(W / 2, H * 0.46, 20, W / 2, H * 0.46, unit * 0.52);
            glow.addColorStop(0, 'rgba(212,162,76,0.09)');
            glow.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, W, H);
        }

        // 2. Islamic geometric pattern + frame
        drawIslamicPattern(ctx, W, H, colors.theme.pattern, colors.accentColor, colors.isDark);
        drawFrame(ctx, W, H, cfg.frame, colors.accentColor);

        // 3. Safe inner box
        const sidePad = Math.round(W * 0.105);
        const topSafe = Math.round(
            (cfg.logoPos === 'top' || cfg.logoPos === 'top-right')
                ? H * 0.195
                : (cfg.frame === 'mihrab' ? H * 0.175 : H * 0.125)
        );
        const bottomSafe = Math.round(
            (cfg.logoPos === 'bottom' || cfg.logoPos === 'bottom-right')
                ? H * (cfg.showSignature ? 0.215 : 0.175)
                : H * 0.13
        );
        const availH = Math.max(180, H - topSafe - bottomSafe);
        const maxW = W - sidePad * 2;

        // Optional small header badge (e.g. slide 1/5 or category label)
        let headerBottomY = topSafe;
        if (cfg.customBadge) {
            ctx.save();
            ctx.direction = 'rtl';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const bSz = Math.round(unit * 0.025);
            ctx.font = `700 ${bSz}px "Cairo", Arial, sans-serif`;
            const bw = Math.min(maxW, ctx.measureText(cfg.customBadge).width + 44);
            const bh = Math.round(bSz * 1.9);
            const by = topSafe - bh * 0.55;
            ctx.fillStyle = colors.isDark ? 'rgba(212,162,76,0.14)' : 'rgba(142,101,34,0.12)';
            ctx.strokeStyle = colors.accentColor;
            ctx.lineWidth = 1.6;
            roundRectPath(ctx, W / 2 - bw / 2, by, bw, bh, bh / 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = colors.accentColor;
            ctx.fillText(cfg.customBadge, W / 2, by + bh / 2 + 1);
            ctx.restore();
            headerBottomY = by + bh + Math.round(unit * 0.032);
        } else if (cfg.showBismillah && isQuran) {
            ctx.save();
            ctx.direction = 'rtl';
            ctx.textAlign = 'center';
            ctx.fillStyle = colors.accentColor;
            ctx.font = `400 ${Math.round(unit * 0.036)}px "Amiri", serif`;
            ctx.fillText('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', W / 2, topSafe + Math.round(unit * 0.01));
            ctx.restore();
            headerBottomY = topSafe + Math.round(unit * 0.068);
        } else if (cfg.logoPos !== 'top') {
            // Subtle top title accent line
            ctx.save();
            ctx.direction = 'rtl';
            ctx.textAlign = 'center';
            ctx.fillStyle = colors.accentColor;
            ctx.globalAlpha = 0.78;
            ctx.font = `700 ${Math.round(unit * 0.025)}px "Cairo", Arial, sans-serif`;
            const topTag = cfg.contentType === 'quran' ? '✦ آية قرآنية ✦'
                : cfg.contentType === 'hadith' ? '✦ حديث شريف ✦'
                : cfg.contentType === 'dua' ? '✦ دعاء مأثور ✦'
                : cfg.contentType === 'zikr' ? '✦ أذكار حصن المسلم ✦'
                : '✦ أنوار الفرقان ✦';
            ctx.fillText(topTag, W / 2, Math.max(topSafe * 0.72, Math.round(unit * 0.11)));
            ctx.restore();
        }

        // 4. Body text auto-fit
        const rawTxt = String(cfg.text || '').replace(/\uFEFF/g, '').trim();
        const displayTxt = isQuran && !cfg.isCover
            ? `﴿ ${rawTxt.replace(/[﴿﴾]/g, '').trim()} ﴾`
            : rawTxt;

        const scaleUser = Math.max(0.68, Math.min(1.45, Number(cfg.fontScale) || 1.0));
        const lhMul = Math.max(1.3, Math.min(2.3, Number(cfg.lineHeight) || 1.78));
        const refReserve = (cfg.showRef && cfg.reference) ? Math.round(unit * 0.075) : 0;
        const enReserve = (cfg.showEnglish && cfg.englishLine) ? Math.round(unit * 0.095) : 0;
        const targetBodyH = Math.max(120, H - bottomSafe - headerBottomY - refReserve - enReserve);

        let fontSize = Math.round(unit * (cfg.isCover ? 0.076 : 0.062) * scaleUser);
        const minFontSize = Math.round(unit * 0.024);
        const fontWeight = (chosenFontObj.id === 'Cairo' || chosenFontObj.id === 'Reem Kufi') ? '700' : '400';
        let lines = [];

        while (fontSize >= minFontSize) {
            ctx.font = `${fontWeight} ${fontSize}px ${chosenFontObj.stack}`;
            lines = wrapTextLines(ctx, displayTxt, maxW);
            const hTotal = lines.length * (fontSize * lhMul);
            if (hTotal <= targetBodyH) break;
            fontSize -= 2;
        }

        const lineHeightPx = fontSize * lhMul;
        const bodyBlockH = lines.length * lineHeightPx;
        const extraBlockH = refReserve + enReserve;
        const totalBlockH = bodyBlockH + extraBlockH;
        const startY = headerBottomY + Math.max(0, (H - bottomSafe - headerBottomY - totalBlockH) / 2) + fontSize * 0.65;

        // Draw body text with subtle shadow on dark backgrounds / images
        ctx.save();
        ctx.direction = 'rtl';
        ctx.textAlign = cfg.align === 'right' ? 'right' : 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = colors.textColor;
        ctx.font = `${fontWeight} ${fontSize}px ${chosenFontObj.stack}`;
        if (colors.isDark || imgToDraw) {
            ctx.shadowColor = 'rgba(0,0,0,0.45)';
            ctx.shadowBlur = imgToDraw ? 14 : 8;
            ctx.shadowOffsetY = 2;
        }
        const tx = cfg.align === 'right' ? W - sidePad : W / 2;
        let y = startY;
        for (const ln of lines) {
            if (ln) ctx.fillText(ln, tx, y);
            y += lineHeightPx;
        }
        ctx.restore();

        // Divider + Reference + Optional English
        let metaY = y + Math.round(unit * 0.015);
        if (cfg.showRef && cfg.reference) {
            ctx.save();
            ctx.strokeStyle = colors.accentColor;
            ctx.globalAlpha = 0.5;
            ctx.lineWidth = 1.6;
            const dw = Math.round(unit * 0.14);
            ctx.beginPath();
            ctx.moveTo(W / 2 - dw, metaY - Math.round(unit * 0.016));
            ctx.lineTo(W / 2 + dw, metaY - Math.round(unit * 0.016));
            ctx.stroke();

            ctx.globalAlpha = 1;
            ctx.direction = 'rtl';
            ctx.textAlign = 'center';
            ctx.fillStyle = colors.refColor;
            const refSz = Math.round(unit * 0.027);
            ctx.font = `700 ${refSz}px "Cairo", Arial, sans-serif`;
            const refTrimmed = String(cfg.reference).length > 74
                ? String(cfg.reference).slice(0, 72) + '...'
                : String(cfg.reference);
            ctx.fillText(refTrimmed, W / 2, metaY + Math.round(unit * 0.022));
            ctx.restore();
            metaY += Math.round(unit * 0.056);
        }

        if (cfg.showEnglish && cfg.englishLine) {
            ctx.save();
            ctx.direction = 'ltr';
            ctx.textAlign = 'center';
            ctx.fillStyle = colors.textColor;
            ctx.globalAlpha = 0.78;
            const enSz = Math.round(unit * 0.021);
            ctx.font = `400 ${enSz}px "Cairo", Arial, sans-serif`;
            const enLines = wrapTextLines(ctx, cfg.englishLine, maxW * 0.94).slice(0, 3);
            enLines.forEach((el) => {
                ctx.fillText(el, W / 2, metaY + Math.round(unit * 0.016));
                metaY += enSz * 1.38;
            });
            ctx.restore();
        }

        // 5. Logo stamp & signature
        drawLogoStamp(ctx, W, H, cfg, colors, logo);
        return canvas;
    }

    function buildSocialCaption(text, reference, contentType, handle, siteUrl) {
        const clean = String(text || '').replace(/\uFEFF/g, '').trim();
        const body = contentType === 'quran' ? `﴿ ${clean.replace(/[﴿﴾]/g, '').trim()} ﴾` : clean;
        const tags = contentType === 'quran'
            ? '#القرآن_الكريم #آية #تدبر #أنوار_الفرقان'
            : contentType === 'hadith'
                ? '#حديث_شريف #السنة_النبوية #أنوار_الفرقان'
                : contentType === 'zikr'
                    ? '#أذكار #حصن_المسلم #ذكر_الله #أنوار_الفرقان'
                    : '#دعاء #خير #صدقة_جارية #أنوار_الفرقان';
        const parts = [body];
        if (reference) parts.push(`📌 ${reference}`);
        const footer = [siteUrl, handle].map(s => (s || '').trim()).filter(Boolean).join(' | ');
        if (footer) parts.push(`🌙 أنوار الفرقان — ${footer}`);
        parts.push(tags);
        return parts.join('\n\n');
    }

    async function shareCanvasBlob(canvas, fileName, title, captionText) {
        return new Promise((resolve) => {
            canvas.toBlob(async (blob) => {
                if (!blob) return resolve(false);
                const file = new File([blob], fileName, { type: 'image/png' });
                if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                    try {
                        await navigator.share({ title, text: captionText || '', files: [file] });
                        bumpShareCount(1);
                        if (typeof showToast === 'function') showToast('جزاك الله خيراً! تم تجهيز المشاركة بنجاح.', 'success');
                        return resolve(true);
                    } catch (err) {
                        if (err && err.name === 'AbortError') return resolve(false);
                    }
                }
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = fileName;
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 4000);
                bumpShareCount(1);
                if (typeof showToast === 'function') showToast('تم تحميل الصورة PNG — جاهزة للنشر على واتساب وإنستغرام وتليجرام.', 'success');
                resolve(true);
            }, 'image/png');
        });
    }

    function downloadDataUrl(dataUrl, fileName) {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = fileName;
        a.click();
        bumpShareCount(1);
    }

    /* ---------- Preset Save / Load ---------- */
    function loadSavedPreset() {
        try {
            const raw = localStorage.getItem(STUDIO_PRESET_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch {
            return null;
        }
    }

    function saveStudioPreset() {
        const preset = {
            ratio: studioState.ratio,
            theme: studioState.theme === 'custom-image' ? 'andalus-gold' : studioState.theme,
            frame: studioState.frame,
            font: studioState.font,
            fontScale: studioState.fontScale,
            lineHeight: studioState.lineHeight,
            align: studioState.align,
            textColor: studioState.textColor,
            accentColor: studioState.accentColor,
            logoStyle: studioState.logoStyle,
            logoPos: studioState.logoPos,
            showSignature: studioState.showSignature,
            siteLabel: studioState.siteLabel,
            handleLabel: studioState.handleLabel
        };
        localStorage.setItem(STUDIO_PRESET_KEY, JSON.stringify(preset));
        if (typeof showToast === 'function') showToast('تم حفظ هوية صفحتك المفضلة بنجاح ✓', 'success');
    }

    function resetStudioPreset() {
        localStorage.removeItem(STUDIO_PRESET_KEY);
        studioState.textColor = '';
        studioState.accentColor = '';
        studioState.theme = 'andalus-gold';
        studioState.frame = 'double-star';
        studioState.font = 'Amiri';
        studioState.fontScale = 1.0;
        studioState.lineHeight = 1.78;
        studioState.align = 'center';
        studioState.logoStyle = 'badge';
        studioState.logoPos = 'bottom';
        studioState.showSignature = true;
        studioState.siteLabel = DEFAULT_STATE.siteLabel;
        studioState.handleLabel = DEFAULT_STATE.handleLabel;
        syncStudioControlsFromState();
        refreshStudioPreview();
        if (typeof showToast === 'function') showToast('تمت استعادة الإعدادات الافتراضية.', 'info');
    }

    /* ---------- Data Helpers ---------- */
    async function getOfflineQuran() {
        if (typeof CloudSync !== 'undefined' && CloudSync.getQuranData) {
            const q = await CloudSync.getQuranData();
            if (Array.isArray(q) && q.length) return q;
        }
        const res = await fetch('assets/data/quran-uthmani.json');
        return await res.json();
    }

    async function getOfflineHisn() {
        if (typeof ensureHisnAzkarLoaded === 'function') {
            const h = await ensureHisnAzkarLoaded();
            if (h && Array.isArray(h.chapters)) return h;
        }
        const res = await fetch('assets/data/hisn-azkar.json');
        return await res.json();
    }

    function getFlatDuas() {
        const out = [];
        const lib = (typeof ANWAR_DATA !== 'undefined' && ANWAR_DATA.duasLibrary) || {};
        const cats = (typeof ANWAR_DATA !== 'undefined' && ANWAR_DATA.duasCategories) || [];
        cats.forEach(c => {
            (lib[c.id] || []).forEach(d => out.push({ ...d, catName: c.name, catId: c.id }));
        });
        return out;
    }

    /* ---------- Studio UI Population & Sync ---------- */
    function renderThemeSwatches() {
        const box = document.getElementById('studioThemeGrid');
        if (!box) return;
        box.innerHTML = Object.entries(STUDIO_THEMES).map(([id, th]) => `
            <button type="button" class="studio-swatch ${studioState.theme === id ? 'active' : ''}" onclick="AnwarStudio.setTheme('${id}')" title="${escapeHtml(th.name)}">
                <span class="swatch-preview" style="background:${th.preview}; border-color:${th.accent};">
                    ${id === 'custom-image' ? '🖼️' : ''}
                </span>
                <span class="swatch-lbl">${escapeHtml(th.name)}</span>
            </button>
        `).join('');
    }

    function populateFontSelect() {
        const sel = document.getElementById('studioFontSelect');
        const note = document.getElementById('studioFontLockNote');
        if (!sel) return;
        const isQuran = studioState.contentType === 'quran';
        const list = isQuran ? STUDIO_FONTS.quran : STUDIO_FONTS.general;
        if (!list.some(f => f.id === studioState.font)) studioState.font = list[0].id;
        sel.innerHTML = list.map(f => `<option value="${f.id}" ${f.id === studioState.font ? 'selected' : ''}>${escapeHtml(f.label)}</option>`).join('');
        if (note) {
            note.textContent = isQuran
                ? '🔒 للقرآن الكريم: تم قفل الخطوط الزخرفية لضمان سلامة التشكيل وعلامات الوقف.'
                : '✨ يمكنك اختيار أي خط عربي للأذكار والأدعية والأحاديث والعبارات.';
        }
    }

    async function populateSourceSelectors() {
        const surahSel = document.getElementById('studioSurahSelect');
        if (surahSel && !surahSel.options.length && typeof ANWAR_DATA !== 'undefined') {
            surahSel.innerHTML = ANWAR_DATA.surahs.map(s => `<option value="${s.id}">${s.id}. سورة ${escapeHtml(s.name)} (${s.ayahs} آية)</option>`).join('');
        }
        const dailySel = document.getElementById('studioDailySelect');
        if (dailySel && !dailySel.options.length && typeof ANWAR_DATA !== 'undefined') {
            dailySel.innerHTML = ANWAR_DATA.dailyContent.map((d, i) => `<option value="${i}">اليوم ${i + 1}: ${escapeHtml(d.ayah?.surah || d.hadith?.source || '')}</option>`).join('');
        }
        const duaSel = document.getElementById('studioDuaSelect');
        if (duaSel && !duaSel.options.length) {
            const list = getFlatDuas();
            duaSel.innerHTML = list.map((d, i) => `<option value="${i}">${escapeHtml(d.catName)} — ${escapeHtml(String(d.text).slice(0, 36))}...</option>`).join('');
        }
        const chSel = document.getElementById('studioAzkarChapterSelect');
        if (chSel && !chSel.options.length) {
            const hisn = await getOfflineHisn().catch(() => null);
            if (hisn && hisn.chapters) {
                chSel.innerHTML = hisn.chapters.map((c, idx) => `<option value="${idx}" ${c.chapterNum === 27 ? 'selected' : ''}>${c.chapterNum}. ${escapeHtml(c.title)} (${c.items.length})</option>`).join('');
                await populateAzkarItemsForChapter();
            }
        }
    }

    async function populateAzkarItemsForChapter() {
        const chSel = document.getElementById('studioAzkarChapterSelect');
        const itSel = document.getElementById('studioAzkarItemSelect');
        if (!chSel || !itSel) return;
        const hisn = await getOfflineHisn().catch(() => null);
        if (!hisn || !hisn.chapters) return;
        const chIdx = parseInt(chSel.value || '0', 10) || 0;
        const ch = hisn.chapters[chIdx] || hisn.chapters[0];
        itSel.innerHTML = (ch.items || []).map((it, idx) => `<option value="${idx}">${idx + 1}. ${escapeHtml(String(it.text).slice(0, 42))}...</option>`).join('');
    }

    function syncStudioControlsFromState() {
        document.querySelectorAll('#studioSourceTabs button[data-src]').forEach(b => b.classList.toggle('btn-gold', b.getAttribute('data-src') === studioState.source));
        ['quran', 'azkar', 'daily', 'dua', 'custom'].forEach(k => {
            const grp = document.getElementById(`studioSrc_${k}`);
            if (grp) grp.style.display = studioState.source === k ? 'block' : 'none';
        });
        document.querySelectorAll('#studioRatioBtns button[data-ratio]').forEach(b => b.classList.toggle('btn-gold', b.getAttribute('data-ratio') === studioState.ratio));
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
        const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };

        setVal('studioSurahSelect', studioState.surahId);
        setVal('studioAyahFrom', studioState.ayahFrom);
        setVal('studioAyahTo', studioState.ayahTo);
        setVal('studioCustomText', studioState.text);
        setVal('studioCustomRef', studioState.reference);
        setVal('studioCustomType', studioState.contentType);
        setVal('studioFrameSelect', studioState.frame);
        setVal('studioFontScale', studioState.fontScale);
        setVal('studioLineHeight', studioState.lineHeight);
        setVal('studioAlignSelect', studioState.align);
        setVal('studioLogoStyle', studioState.logoStyle);
        setVal('studioLogoPos', studioState.logoPos);
        setVal('studioSiteLabel', studioState.siteLabel);
        setVal('studioHandleLabel', studioState.handleLabel);
        setVal('studioOverlayDim', studioState.overlayDim);
        setChk('studioShowBismillah', studioState.showBismillah);
        setChk('studioShowRef', studioState.showRef);
        setChk('studioShowEnglish', studioState.showEnglish);
        setChk('studioShowSignature', studioState.showSignature);

        const dimRow = document.getElementById('studioOverlayDimWrap');
        if (dimRow) dimRow.style.display = studioState.theme === 'custom-image' ? 'block' : 'none';

        const th = STUDIO_THEMES[studioState.theme] || STUDIO_THEMES['andalus-gold'];
        setVal('studioTextColor', studioState.textColor || th.text);
        setVal('studioAccentColor', studioState.accentColor || th.accent);

        renderThemeSwatches();
        populateFontSelect();
    }

    async function refreshStudioPreview() {
        const canvas = document.getElementById('studioCanvas');
        const img = document.getElementById('studioPreviewImg');
        if (!canvas || !img) return;
        await renderCardToCanvas(canvas, studioState);
        lastRenderedDataUrl = canvas.toDataURL('image/png');
        img.src = lastRenderedDataUrl;
    }

    function stripDupBismillah(text, sId, ayNum) {
        let clean = String(text || '').replace(/\uFEFF/g, '').trim();
        if (sId !== 1 && sId !== 9 && ayNum === 1) {
            clean = clean.replace(/^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/, '').trim();
        }
        return clean;
    }

    async function applySourceSelection() {
        if (studioState.source === 'quran') {
            const sId = Math.max(1, Math.min(114, parseInt(document.getElementById('studioSurahSelect')?.value || studioState.surahId, 10) || 1));
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === sId) || ANWAR_DATA.surahs[0];
            let aFrom = Math.max(1, Math.min(sMeta.ayahs, parseInt(document.getElementById('studioAyahFrom')?.value || '1', 10) || 1));
            let aTo = Math.max(aFrom, Math.min(sMeta.ayahs, parseInt(document.getElementById('studioAyahTo')?.value || String(aFrom), 10) || aFrom));
            if (aTo - aFrom > 5) aTo = aFrom + 5;
            studioState.surahId = sId;
            studioState.ayahFrom = aFrom;
            studioState.ayahTo = aTo;
            studioState.contentType = 'quran';
            const q = await getOfflineQuran().catch(() => []);
            const surahObj = q.find(x => x.n === sId);
            if (surahObj) {
                const slice = surahObj.ayahs.filter(a => (a.i || a.n) >= aFrom && (a.i || a.n) <= aTo);
                studioState.text = slice.map(a => stripDupBismillah(a.t, sId, a.i || a.n)).join(' ۝ ');
                studioState.reference = aFrom === aTo
                    ? `سورة ${sMeta.name} • الآية ${aFrom}`
                    : `سورة ${sMeta.name} • الآيات ${aFrom}–${aTo}`;
                studioState.englishLine = '';
            }
        } else if (studioState.source === 'azkar') {
            const hisn = await getOfflineHisn().catch(() => null);
            const chIdx = parseInt(document.getElementById('studioAzkarChapterSelect')?.value || '0', 10) || 0;
            const itIdx = parseInt(document.getElementById('studioAzkarItemSelect')?.value || '0', 10) || 0;
            const ch = hisn?.chapters?.[chIdx];
            const it = ch?.items?.[itIdx];
            if (it) {
                studioState.contentType = it.isQuran ? 'quran' : 'zikr';
                studioState.text = String(it.text || '').trim();
                studioState.reference = `${ch.title}${it.count ? ` • (${it.count} ×)` : ''}`;
                let en = '';
                if (typeof getZikrEnrichedMeaning === 'function') {
                    const m = await getZikrEnrichedMeaning(it.id).catch(() => null);
                    en = m?.en || '';
                }
                studioState.englishLine = en;
            }
        } else if (studioState.source === 'daily') {
            const idx = parseInt(document.getElementById('studioDailySelect')?.value || '0', 10) || 0;
            const kind = document.getElementById('studioDailyKindSelect')?.value || 'ayah';
            const item = ANWAR_DATA.dailyContent[idx] || ANWAR_DATA.dailyContent[0];
            if (kind === 'hadith') {
                studioState.contentType = 'hadith';
                studioState.text = item.hadith.text;
                studioState.reference = item.hadith.source;
            } else if (kind === 'dua') {
                studioState.contentType = 'dua';
                studioState.text = item.dua.text;
                studioState.reference = item.dua.source;
            } else {
                studioState.contentType = 'quran';
                studioState.text = item.ayah.text.replace(/[﴿﴾]/g, '').trim();
                studioState.reference = `سورة ${item.ayah.surah}`;
            }
            studioState.englishLine = '';
        } else if (studioState.source === 'dua') {
            const list = getFlatDuas();
            const idx = parseInt(document.getElementById('studioDuaSelect')?.value || '0', 10) || 0;
            const d = list[idx] || list[0];
            if (d) {
                studioState.contentType = 'dua';
                studioState.text = d.text;
                studioState.reference = d.source || d.catName;
                studioState.englishLine = '';
            }
        } else {
            studioState.contentType = document.getElementById('studioCustomType')?.value || 'custom';
            studioState.text = document.getElementById('studioCustomText')?.value || '';
            studioState.reference = document.getElementById('studioCustomRef')?.value || '';
            studioState.englishLine = '';
        }
        syncStudioControlsFromState();
        await refreshStudioPreview();
    }

    async function initStudioPage() {
        if (!studioInitDone) {
            const preset = loadSavedPreset();
            if (preset) Object.assign(studioState, preset);
            studioInitDone = true;
        }
        await populateSourceSelectors();
        syncStudioControlsFromState();
        await refreshStudioPreview();
        const cnt = getShareCount();
        document.querySelectorAll('.anwar-share-count-val').forEach(el => { el.textContent = String(cnt); });
    }

    async function openInStudio(payload) {
        if (!studioInitDone) {
            const preset = loadSavedPreset();
            if (preset) Object.assign(studioState, preset);
            studioInitDone = true;
        }
        if (payload && typeof payload === 'object') {
            studioState.source = 'custom';
            studioState.contentType = payload.contentType || 'custom';
            studioState.text = payload.text || '';
            studioState.reference = payload.reference || '';
            studioState.englishLine = payload.englishLine || '';
            if (payload.theme && STUDIO_THEMES[payload.theme]) studioState.theme = payload.theme;
            if (payload.ratio && STUDIO_RATIOS[payload.ratio]) studioState.ratio = payload.ratio;
            studioState.customBadge = '';
        }
        window.location.hash = '#studio';
        // Also refresh immediately if already on #studio
        if (State.activePage === 'studio') {
            syncStudioControlsFromState();
            await refreshStudioPreview();
        }
    }

    /* ---------- Carousel Generator (Consecutive Ayahs) ---------- */
    async function generateAyahCarousel() {
        const box = document.getElementById('studioCarouselBox');
        if (!box) return;
        const sId = Math.max(1, Math.min(114, parseInt(document.getElementById('studioSurahSelect')?.value || studioState.surahId, 10) || 1));
        const sMeta = ANWAR_DATA.surahs.find(s => s.id === sId) || ANWAR_DATA.surahs[0];
        let aFrom = Math.max(1, Math.min(sMeta.ayahs, parseInt(document.getElementById('studioAyahFrom')?.value || '1', 10) || 1));
        let aTo = Math.max(aFrom, Math.min(sMeta.ayahs, parseInt(document.getElementById('studioAyahTo')?.value || String(aFrom + 3), 10) || aFrom));
        if (aTo - aFrom > 9) aTo = aFrom + 9; // cap at 10 ayahs per batch cleanly

        box.innerHTML = `<p class="dim">⏳ جاري توليد سلسلة الكاروسيل (غلاف + ${aTo - aFrom + 1} شرائح)...</p>`;
        const q = await getOfflineQuran().catch(() => []);
        const surahObj = q.find(x => x.n === sId);
        if (!surahObj) {
            box.innerHTML = `<p class="dim">تعذر قراءة بيانات السورة حالياً.</p>`;
            return;
        }
        const slice = surahObj.ayahs.filter(a => (a.i || a.n) >= aFrom && (a.i || a.n) <= aTo);
        const totalSlides = slice.length + 1;
        carouselSlides = [];
        const tmp = document.createElement('canvas');

        // Cover slide
        await renderCardToCanvas(tmp, Object.assign({}, studioState, {
            contentType: 'custom',
            isCover: true,
            customBadge: `سلسلة قرآنية • 1 / ${totalSlides}`,
            text: `سورة ${sMeta.name}`,
            reference: aFrom === aTo ? `الآية ${aFrom} • تدبّر ومشاركة` : `الآيات ${aFrom} – ${aTo} • تدبّر ومشاركة`,
            showBismillah: false,
            showEnglish: false
        }));
        carouselSlides.push({ name: `carousel-${sId}-cover.png`, dataUrl: tmp.toDataURL('image/png'), label: 'غلاف السلسلة' });

        for (let i = 0; i < slice.length; i++) {
            const a = slice[i];
            const ayNum = a.i || a.n;
            await renderCardToCanvas(tmp, Object.assign({}, studioState, {
                contentType: 'quran',
                isCover: false,
                customBadge: `سورة ${sMeta.name} • ${i + 2} / ${totalSlides}`,
                text: stripDupBismillah(a.t, sId, ayNum),
                reference: `سورة ${sMeta.name} • الآية ${ayNum}`,
                showBismillah: sId !== 9 && ayNum === 1 && studioState.showBismillah,
                showEnglish: false
            }));
            carouselSlides.push({
                name: `carousel-${sId}-ayah-${ayNum}.png`,
                dataUrl: tmp.toDataURL('image/png'),
                label: `الآية ${ayNum}`
            });
        }

        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                <strong class="gold-text">✅ تم توليد ${carouselSlides.length} شرائح متناسقة جاهزة لإنستغرام وفيسبوك</strong>
                <button type="button" class="btn-gold" style="padding:6px 14px; font-size:0.82rem;" onclick="AnwarStudio.downloadAllCarousel()">⬇ تحميل كل الشرائح تباعاً</button>
            </div>
            <div class="studio-pack-grid">
                ${carouselSlides.map((s, idx) => `
                    <div class="studio-pack-card">
                        <img src="${s.dataUrl}" alt="${escapeHtml(s.label)}">
                        <div class="studio-pack-meta">
                            <span>${escapeHtml(s.label)}</span>
                            <button type="button" class="chip-btn" onclick="AnwarStudio.downloadCarouselAt(${idx})">⬇ PNG</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function downloadCarouselAt(idx) {
        const s = carouselSlides[idx];
        if (s) downloadDataUrl(s.dataUrl, s.name);
    }

    function downloadAllCarousel() {
        carouselSlides.forEach((s, i) => {
            setTimeout(() => downloadDataUrl(s.dataUrl, s.name), i * 320);
        });
    }

    /* ---------- Azkar Pack Generator (Morning / Evening Sequential Cards) ---------- */
    async function generateAzkarPack(kind, targetBoxId) {
        const box = document.getElementById(targetBoxId || 'studioCarouselBox');
        if (!box) return;
        const chapterNum = kind === 'evening' ? 135 : 27;
        const packLabel = kind === 'evening' ? 'أذكار المساء' : 'أذكار الصباح';
        const themeId = kind === 'evening' ? 'night-crescent' : 'emerald-mosque';
        box.innerHTML = `<p class="dim">⏳ جاري تجهيز حزمة ${packLabel} كصور جاهزة لمجموعات واتساب وتليجرام...</p>`;

        const hisn = await getOfflineHisn().catch(() => null);
        const ch = hisn?.chapters?.find(c => c.chapterNum === chapterNum);
        if (!ch || !ch.items?.length) {
            box.innerHTML = `<p class="dim">تعذر تحميل بيانات حصن المسلم.</p>`;
            return;
        }
        // Take first 10 essential concise items or full chapter capped nicely for quick mobile memory
        const maxItems = Math.min(ch.items.length, 12);
        const picked = ch.items.slice(0, maxItems);
        azkarPackSlides = [];
        const tmp = document.createElement('canvas');
        const packRatio = shareGoodState.ratio === '9:16' && targetBoxId === 'shareGoodPackBox' ? '9:16' : studioState.ratio;

        await renderCardToCanvas(tmp, Object.assign({}, studioState, {
            ratio: packRatio,
            theme: themeId,
            contentType: 'zikr',
            isCover: true,
            customBadge: `${packLabel} • حصن المسلم`,
            text: packLabel,
            reference: `حزمة مختارة (${picked.length} بطاقات متتالية) • شاركها مع أحبابك`,
            showEnglish: false
        }));
        azkarPackSlides.push({ name: `anwar-${kind}-cover.png`, dataUrl: tmp.toDataURL('image/png'), label: `غلاف ${packLabel}` });

        for (let i = 0; i < picked.length; i++) {
            const it = picked[i];
            await renderCardToCanvas(tmp, Object.assign({}, studioState, {
                ratio: packRatio,
                theme: themeId,
                contentType: it.isQuran ? 'quran' : 'zikr',
                isCover: false,
                customBadge: `${packLabel} • ${i + 1} / ${picked.length}`,
                text: String(it.text || '').trim(),
                reference: `${it.count ? `التكرار: ${it.count} ×` : ''}${it.source ? (it.count ? ' • ' : '') + String(it.source).slice(0, 48) : ''}`,
                showEnglish: false
            }));
            azkarPackSlides.push({
                name: `anwar-${kind}-${i + 1}.png`,
                dataUrl: tmp.toDataURL('image/png'),
                label: `بطاقة ${i + 1}`
            });
        }

        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                <strong class="gold-text">✅ حزمة ${packLabel} (${azkarPackSlides.length} صورة جاهزة)</strong>
                <button type="button" class="btn-gold" style="padding:6px 14px; font-size:0.82rem;" onclick="AnwarStudio.downloadAllAzkarPack()">⬇ تحميل الحزمة كاملة</button>
            </div>
            <div class="studio-pack-grid">
                ${azkarPackSlides.map((s, idx) => `
                    <div class="studio-pack-card">
                        <img src="${s.dataUrl}" alt="${escapeHtml(s.label)}">
                        <div class="studio-pack-meta">
                            <span>${escapeHtml(s.label)}</span>
                            <div style="display:flex; gap:4px;">
                                <button type="button" class="chip-btn" onclick="AnwarStudio.downloadAzkarPackAt(${idx})">⬇</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function downloadAzkarPackAt(idx) {
        const s = azkarPackSlides[idx];
        if (s) downloadDataUrl(s.dataUrl, s.name);
    }

    function downloadAllAzkarPack() {
        azkarPackSlides.forEach((s, i) => {
            setTimeout(() => downloadDataUrl(s.dataUrl, s.name), i * 320);
        });
    }

    /* ---------- Share-Good Gallery («كن سبباً في الخير») ---------- */
    const CURATED_SHORT_AYAHS = [
        { s: 94, a: 5, theme: 'emerald-mosque' },
        { s: 2, a: 152, theme: 'andalus-gold' },
        { s: 13, a: 28, theme: 'night-crescent' },
        { s: 39, a: 53, theme: 'sham-sky' },
        { s: 65, a: 3, theme: 'olive-sage' },
        { s: 2, a: 286, theme: 'parchment' },
        { s: 18, a: 10, theme: 'emerald-mosque' },
        { s: 33, a: 56, theme: 'andalus-gold' },
        { s: 3, a: 139, theme: 'desert-dusk' },
        { s: 93, a: 5, theme: 'warm-marble' },
        { s: 14, a: 7, theme: 'olive-sage' },
        { s: 20, a: 114, theme: 'night-crescent' }
    ];

    async function buildShareGoodPool(cat, seed = 0) {
        const q = await getOfflineQuran().catch(() => []);
        const hisn = await getOfflineHisn().catch(() => null);
        const daily = (typeof ANWAR_DATA !== 'undefined' && ANWAR_DATA.dailyContent) || [];
        const duas = getFlatDuas();
        const themeIds = ['andalus-gold', 'emerald-mosque', 'night-crescent', 'parchment', 'sham-sky', 'olive-sage', 'warm-marble', 'desert-dusk'];
        const pickTheme = (i) => themeIds[(i + seed) % themeIds.length];

        const ayahs = CURATED_SHORT_AYAHS.map((ref, idx) => {
            const sObj = q.find(x => x.n === ref.s);
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === ref.s);
            const ay = sObj?.ayahs?.find(a => (a.i || a.n) === ref.a);
            if (!ay || !sMeta) return null;
            return {
                id: `ayah_${ref.s}_${ref.a}`,
                cat: 'quran',
                contentType: 'quran',
                text: ay.t.replace(/\uFEFF/g, '').trim(),
                reference: `سورة ${sMeta.name} • الآية ${ref.a}`,
                theme: ref.theme || pickTheme(idx)
            };
        }).filter(Boolean);

        const hadiths = daily.slice(0, 20).map((d, idx) => ({
            id: `hadith_${idx}`,
            cat: 'hadith',
            contentType: 'hadith',
            text: d.hadith.text,
            reference: d.hadith.source,
            theme: pickTheme(idx + 2)
        }));

        const morningItems = (hisn?.chapters?.find(c => c.chapterNum === 27)?.items || []).slice(0, 8);
        const eveningItems = (hisn?.chapters?.find(c => c.chapterNum === 135)?.items || []).slice(0, 6);
        const azkars = [...morningItems, ...eveningItems]
            .filter(it => String(it.text || '').length <= 260)
            .map((it, idx) => ({
                id: `zikr_${it.id}`,
                cat: 'azkar',
                contentType: it.isQuran ? 'quran' : 'zikr',
                text: String(it.text).trim(),
                reference: `حصن المسلم${it.count ? ` • (${it.count} ×)` : ''}`,
                theme: idx % 2 === 0 ? 'emerald-mosque' : 'night-crescent'
            }));

        const duaCards = duas.map((d, idx) => ({
            id: `dua_${idx}`,
            cat: 'dua',
            contentType: 'dua',
            text: d.text,
            reference: d.source || d.catName,
            theme: pickTheme(idx + 4)
        }));

        const fridayCards = [
            {
                id: 'fri_salawat',
                cat: 'friday',
                contentType: 'hadith',
                text: '«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْراً»',
                reference: 'رواه مسلم • أكثروا من الصلاة على النبي ﷺ يوم الجمعة',
                theme: 'andalus-gold',
                customBadge: 'جمعة مباركة'
            },
            {
                id: 'fri_kahf',
                cat: 'friday',
                contentType: 'hadith',
                text: '«مَنْ قَرَأَ سُورَةَ الْكَهْفِ فِي يَوْمِ الْجُمُعَةِ أَضَاءَ لَهُ مِنَ النُّورِ مَا بَيْنَ الْجُمُعَتَيْنِ»',
                reference: 'رواه الحاكم والبيهقي وصححه الألباني',
                theme: 'emerald-mosque',
                customBadge: 'نور الجمعة • سورة الكهف'
            },
            {
                id: 'fri_ayah',
                cat: 'friday',
                contentType: 'quran',
                text: 'إِنَّ ٱللَّهَ وَمَلَٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا',
                reference: 'سورة الأحزاب • الآية 56',
                theme: 'parchment',
                customBadge: 'جمعة مباركة'
            },
            {
                id: 'fri_dua',
                cat: 'friday',
                contentType: 'dua',
                text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ',
                reference: 'صيغة صلاة على النبي ﷺ مأثورة',
                theme: 'night-crescent',
                customBadge: 'ساعة استجابة'
            }
        ];

        const rotate = (arr) => {
            if (!arr.length) return [];
            const off = (seed * 3) % arr.length;
            return arr.slice(off).concat(arr.slice(0, off));
        };

        if (cat === 'quran') return rotate(ayahs).slice(0, 8);
        if (cat === 'hadith') return rotate(hadiths).slice(0, 8);
        if (cat === 'azkar') return rotate(azkars).slice(0, 8);
        if (cat === 'dua') return rotate(duaCards).slice(0, 8);
        if (cat === 'friday') return fridayCards;

        // 'all': balanced mix (8 ready-to-share cards; highlights Friday first on Fridays!)
        const isFriday = new Date().getDay() === 5;
        const rA = rotate(ayahs), rH = rotate(hadiths), rZ = rotate(azkars), rD = rotate(duaCards);
        return isFriday
            ? [fridayCards[0], fridayCards[1], rA[0], rZ[0], rD[0], rA[1], rH[0], fridayCards[2]]
            : [rA[0], rH[0], rZ[0], rD[0], rA[1], rH[1], rZ[1], rD[1]].filter(Boolean);
    }

    async function renderShareGoodGallery() {
        const grid = document.getElementById('shareGoodGrid');
        if (!grid) return;
        const preset = loadSavedPreset() || {};
        document.querySelectorAll('#shareGoodCatTabs button[data-sgcat]').forEach(b => b.classList.toggle('btn-gold', b.getAttribute('data-sgcat') === shareGoodState.cat));
        document.querySelectorAll('#shareGoodRatioBtns button[data-sgratio]').forEach(b => b.classList.toggle('btn-gold', b.getAttribute('data-sgratio') === shareGoodState.ratio));
        const cnt = getShareCount();
        document.querySelectorAll('.anwar-share-count-val').forEach(el => { el.textContent = String(cnt); });

        grid.innerHTML = `<p class="dim" style="grid-column:1/-1; text-align:center;">⏳ جاري تجهيز البطاقات المصمّمة بشعار أنوار الفرقان...</p>`;
        const items = await buildShareGoodPool(shareGoodState.cat, shareGoodState.seed);
        shareGoodState.items = items;

        const tmp = document.createElement('canvas');
        const cardsHtml = [];
        for (let i = 0; i < items.length; i++) {
            const it = items[i];
            await renderCardToCanvas(tmp, {
                contentType: it.contentType,
                text: it.text,
                reference: it.reference,
                customBadge: it.customBadge || '',
                theme: it.theme,
                ratio: shareGoodState.ratio,
                frame: preset.frame || 'double-star',
                font: it.contentType === 'quran' ? 'Amiri' : (preset.font || 'Amiri'),
                logoStyle: preset.logoStyle || 'badge',
                logoPos: preset.logoPos === 'hidden' ? 'bottom' : (preset.logoPos || 'bottom'),
                showSignature: preset.showSignature !== false,
                siteLabel: preset.siteLabel || DEFAULT_STATE.siteLabel,
                handleLabel: preset.handleLabel || DEFAULT_STATE.handleLabel
            });
            const dataUrl = tmp.toDataURL('image/png');
            it._dataUrl = dataUrl;
            const aspectCls = shareGoodState.ratio === '9:16' ? 'aspect-story' : 'aspect-square';
            cardsHtml.push(`
                <div class="sg-card">
                    <div class="sg-img-wrap ${aspectCls}">
                        <img src="${dataUrl}" alt="${escapeHtml(it.reference)}">
                    </div>
                    <div class="sg-card-footer">
                        <div class="sg-card-ref">${escapeHtml(it.reference)}</div>
                        <div class="sg-card-actions">
                            <button type="button" class="btn-gold sg-btn" onclick="AnwarStudio.shareGalleryItem(${i})">📤 شارك</button>
                            <button type="button" class="btn-ghost sg-btn" onclick="AnwarStudio.downloadGalleryItem(${i})">⬇ تحميل</button>
                            <button type="button" class="chip-btn sg-btn" onclick="AnwarStudio.editGalleryItem(${i})" title="عدّل في الاستوديو">✏️</button>
                        </div>
                    </div>
                </div>
            `);
        }
        grid.innerHTML = cardsHtml.join('');
    }

    function initShareGoodPage() {
        const friNotice = document.getElementById('shareGoodFridayBanner');
        if (friNotice) friNotice.style.display = new Date().getDay() === 5 ? 'block' : 'none';
        renderShareGoodGallery();
    }

    async function shareGalleryItem(idx) {
        const it = shareGoodState.items[idx];
        if (!it) return;
        const tmp = document.createElement('canvas');
        const preset = loadSavedPreset() || {};
        await renderCardToCanvas(tmp, {
            contentType: it.contentType,
            text: it.text,
            reference: it.reference,
            customBadge: it.customBadge || '',
            theme: it.theme,
            ratio: shareGoodState.ratio,
            frame: preset.frame || 'double-star',
            logoStyle: preset.logoStyle || 'badge',
            logoPos: preset.logoPos === 'hidden' ? 'bottom' : (preset.logoPos || 'bottom'),
            showSignature: preset.showSignature !== false,
            siteLabel: preset.siteLabel || DEFAULT_STATE.siteLabel,
            handleLabel: preset.handleLabel || DEFAULT_STATE.handleLabel
        });
        const caption = buildSocialCaption(it.text, it.reference, it.contentType, preset.handleLabel || DEFAULT_STATE.handleLabel, preset.siteLabel || DEFAULT_STATE.siteLabel);
        await shareCanvasBlob(tmp, `anwar-alfurqan-${it.id}.png`, 'أنوار الفرقان — انشر الخير', caption);
    }

    function downloadGalleryItem(idx) {
        const it = shareGoodState.items[idx];
        if (it && it._dataUrl) downloadDataUrl(it._dataUrl, `anwar-alfurqan-${it.id}.png`);
    }

    function editGalleryItem(idx) {
        const it = shareGoodState.items[idx];
        if (!it) return;
        openInStudio({
            contentType: it.contentType,
            text: it.text,
            reference: it.reference,
            theme: it.theme,
            ratio: shareGoodState.ratio
        });
    }

    /* ---------- Quick Modal Bridge (from Quran Reader / Azkar) ---------- */
    let lastQuickPayload = null;
    async function renderQuickModalCard(canvas, ayahText, refLabel, opts = {}) {
        const preset = loadSavedPreset() || {};
        const contentType = opts.isQuran !== false ? 'quran' : 'zikr';
        lastQuickPayload = { contentType, text: ayahText, reference: refLabel };
        await renderCardToCanvas(canvas, {
            contentType,
            text: ayahText,
            reference: refLabel,
            theme: preset.theme || 'andalus-gold',
            ratio: '1:1',
            frame: preset.frame || 'double-star',
            font: contentType === 'quran' ? 'Amiri' : (preset.font || 'Amiri'),
            logoStyle: preset.logoStyle || 'badge',
            logoPos: preset.logoPos === 'hidden' ? 'bottom' : (preset.logoPos || 'bottom'),
            showSignature: preset.showSignature !== false,
            siteLabel: preset.siteLabel || DEFAULT_STATE.siteLabel,
            handleLabel: preset.handleLabel || DEFAULT_STATE.handleLabel
        });
        return canvas.toDataURL('image/png');
    }

    function openQuickPayloadInStudio() {
        if (typeof closeModal === 'function') closeModal('ayahCardModal');
        if (lastQuickPayload) openInStudio(lastQuickPayload);
        else window.location.hash = '#studio';
    }

    /* ---------- Public Controller ---------- */
    window.AnwarStudio = {
        initStudioPage,
        initShareGoodPage,
        openInStudio,
        renderQuickModalCard,
        openQuickPayloadInStudio,
        setSource(src) {
            studioState.source = src;
            applySourceSelection();
        },
        async onSurahChange() {
            const sId = parseInt(document.getElementById('studioSurahSelect')?.value || '1', 10) || 1;
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === sId) || ANWAR_DATA.surahs[0];
            const fromEl = document.getElementById('studioAyahFrom');
            const toEl = document.getElementById('studioAyahTo');
            if (fromEl) { fromEl.max = sMeta.ayahs; fromEl.value = 1; }
            if (toEl) { toEl.max = sMeta.ayahs; toEl.value = Math.min(3, sMeta.ayahs); }
            await applySourceSelection();
        },
        onAyahRangeChange() { applySourceSelection(); },
        async onAzkarChapterChange() {
            await populateAzkarItemsForChapter();
            await applySourceSelection();
        },
        onAzkarItemChange() { applySourceSelection(); },
        onDailyChange() { applySourceSelection(); },
        onDuaChange() { applySourceSelection(); },
        onCustomInput() {
            studioState.source = 'custom';
            studioState.contentType = document.getElementById('studioCustomType')?.value || 'custom';
            studioState.text = document.getElementById('studioCustomText')?.value || '';
            studioState.reference = document.getElementById('studioCustomRef')?.value || '';
            populateFontSelect();
            refreshStudioPreview();
        },
        setRatio(r) {
            if (!STUDIO_RATIOS[r]) return;
            studioState.ratio = r;
            syncStudioControlsFromState();
            refreshStudioPreview();
        },
        setTheme(id) {
            if (!STUDIO_THEMES[id]) return;
            studioState.theme = id;
            studioState.textColor = '';
            studioState.accentColor = '';
            syncStudioControlsFromState();
            refreshStudioPreview();
        },
        updateStyle() {
            const val = (id) => document.getElementById(id)?.value;
            const chk = (id) => Boolean(document.getElementById(id)?.checked);
            if (val('studioFrameSelect')) studioState.frame = val('studioFrameSelect');
            if (val('studioFontSelect')) studioState.font = val('studioFontSelect');
            if (val('studioFontScale')) studioState.fontScale = parseFloat(val('studioFontScale')) || 1.0;
            if (val('studioLineHeight')) studioState.lineHeight = parseFloat(val('studioLineHeight')) || 1.78;
            if (val('studioAlignSelect')) studioState.align = val('studioAlignSelect');
            if (val('studioLogoStyle')) studioState.logoStyle = val('studioLogoStyle');
            if (val('studioLogoPos')) studioState.logoPos = val('studioLogoPos');
            if (val('studioOverlayDim')) studioState.overlayDim = parseFloat(val('studioOverlayDim')) || 0.56;
            studioState.siteLabel = val('studioSiteLabel') ?? studioState.siteLabel;
            studioState.handleLabel = val('studioHandleLabel') ?? studioState.handleLabel;
            studioState.showBismillah = chk('studioShowBismillah');
            studioState.showRef = chk('studioShowRef');
            studioState.showEnglish = chk('studioShowEnglish');
            studioState.showSignature = chk('studioShowSignature');
            refreshStudioPreview();
        },
        setColorOverride(kind, hex) {
            if (kind === 'text') studioState.textColor = hex;
            if (kind === 'accent') studioState.accentColor = hex;
            refreshStudioPreview();
        },
        handleBgUpload(input) {
            const file = input && input.files && input.files[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                if (typeof showToast === 'function') showToast('اختر ملف صورة صالح (JPG / PNG / WebP).', 'warn');
                return;
            }
            const reader = new FileReader();
            reader.onload = (ev) => {
                const img = new Image();
                img.onload = () => {
                    customBgImg = img;
                    studioState.theme = 'custom-image';
                    studioState.textColor = '#ffffff';
                    studioState.accentColor = '#e6c273';
                    syncStudioControlsFromState();
                    refreshStudioPreview();
                    if (typeof showToast === 'function') showToast('تم تحميل خلفيتك محلياً داخل جهازك فقط (لا تُرفع لأي خادم).', 'success');
                };
                img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
        },
        downloadCurrent() {
            if (!lastRenderedDataUrl) return;
            downloadDataUrl(lastRenderedDataUrl, `anwar-studio-${studioState.contentType}-${studioState.ratio.replace(':', 'x')}.png`);
            if (typeof showToast === 'function') showToast('تم تحميل التصميم بدقة عالية PNG ✓', 'success');
        },
        async shareCurrent() {
            const canvas = document.getElementById('studioCanvas');
            if (!canvas) return;
            const caption = buildSocialCaption(studioState.text, studioState.reference, studioState.contentType, studioState.handleLabel, studioState.siteLabel);
            await shareCanvasBlob(canvas, `anwar-studio-${studioState.contentType}.png`, 'أنوار الفرقان', caption);
        },
        copyCaption() {
            const caption = buildSocialCaption(studioState.text, studioState.reference, studioState.contentType, studioState.handleLabel, studioState.siteLabel);
            navigator.clipboard?.writeText(caption).then(() => {
                if (typeof showToast === 'function') showToast('تم نسخ الكابشن والهاشتاجات — جاهز للصق تحت البوست ✓', 'success');
            }).catch(() => {
                if (typeof showToast === 'function') showToast('تعذر النسخ التلقائي، جرّب تحديد النص يدوياً.', 'warn');
            });
        },
        savePreset: saveStudioPreset,
        resetPreset: resetStudioPreset,
        generateAyahCarousel,
        downloadCarouselAt,
        downloadAllCarousel,
        generateAzkarPack,
        downloadAzkarPackAt,
        downloadAllAzkarPack,
        setShareGoodCat(cat) {
            shareGoodState.cat = cat;
            renderShareGoodGallery();
        },
        setShareGoodRatio(ratio) {
            shareGoodState.ratio = ratio;
            renderShareGoodGallery();
        },
        shuffleShareGood() {
            shareGoodState.seed += 1;
            renderShareGoodGallery();
        },
        shareGalleryItem,
        downloadGalleryItem,
        editGalleryItem
    };
})();
