/* =========================================================================
   Atelier Physics Core Engine
   - Shared Bilingual I18N (ZH / EN) synced via localStorage('physics_lab_lang')
   - Global Tactile Motion Suite (cursor glow, quantum ripples, 3D tilt, scroll)
   - 6 Bespoke 60fps Domain Opening Curtains + Ambient Hero Fields
   ========================================================================= */

(function (global) {
    'use strict';

    const COMMON_I18N = {
        zh: {
            'brand.title': '物理可视化教学',
            'brand.subtitle': 'ATELIER PHYSICS',
            'nav.home': '返回首页',
            'nav.domains': '六大领域',
            'nav.modules': '实验模块',
            'nav.mechanics': '力学',
            'nav.em': '电磁学',
            'nav.waves': '振动与波动',
            'nav.optics': '光学',
            'nav.atomic': '原子物理与近代物理',
            'nav.inter': '交叉领域与实验技能',
            'filter.all': '全部实验',
            'filter.ready': '可立即体验',
            'filter.wip': '筹备中',
            'status.ready': '可交互',
            'status.wip': '未开发',
            'level.basic': '基础',
            'level.medium': '中级',
            'level.advanced': '高级',
            'action.launch': '进入实验',
            'action.coming': '敬请期待',
            'action.backHome': '返回主展厅',
            'footer.brand': '高中物理可视化教学平台',
            'footer.tagline': '让抽象的物理规律在优雅的视觉交互中自然显现。',
            'footer.replay': '重播入场动效',
            'footer.col1': '六大领域',
            'footer.col2': '探索与支持',
            'footer.materials': '物理教学资料',
            'footer.labGuide': '实验指导',
            'footer.community': '学习社区',
            'footer.copyright': '© 2025–2026 ATELIER PHYSICS · ALL RIGHTS RESERVED.',
            'search.placeholder': '搜索物理实验...',
            'search.popular': '热门推荐',
            'search.results': '搜索结果',
            'toast.wip': '该实验模拟正在精心研发中，敬请期待'
        },
        en: {
            'brand.title': 'Physics Visual Lab',
            'brand.subtitle': 'ATELIER PHYSICS',
            'nav.home': 'Home',
            'nav.domains': '6 Domains',
            'nav.modules': 'Simulations',
            'nav.mechanics': 'Mechanics',
            'nav.em': 'Electromagnetism',
            'nav.waves': 'Waves & Oscillations',
            'nav.optics': 'Optics',
            'nav.atomic': 'Atomic & Modern',
            'nav.inter': 'Interdisciplinary & Lab',
            'filter.all': 'All Labs',
            'filter.ready': 'Interactive',
            'filter.wip': 'Coming Soon',
            'status.ready': 'Interactive',
            'status.wip': 'In Progress',
            'level.basic': 'Beginner',
            'level.medium': 'Intermediate',
            'level.advanced': 'Advanced',
            'action.launch': 'Launch Lab',
            'action.coming': 'Coming Soon',
            'action.backHome': 'Back to Gallery',
            'footer.brand': 'Atelier Physics Visual Lab',
            'footer.tagline': 'Revealing the quiet beauty of physical laws through luminous interactive design.',
            'footer.replay': 'Replay Entrance',
            'footer.col1': 'Six Domains',
            'footer.col2': 'Explore & Support',
            'footer.materials': 'Physics Materials',
            'footer.labGuide': 'Lab Guides',
            'footer.community': 'Community',
            'footer.copyright': '© 2025–2026 ATELIER PHYSICS · ALL RIGHTS RESERVED.',
            'search.placeholder': 'Search physics labs...',
            'search.popular': 'Popular Labs',
            'search.results': 'Search Results',
            'toast.wip': 'This interactive simulation is under active development'
        }
    };

    let currentLang = localStorage.getItem('physics_lab_lang') || 'zh';
    let mergedDict = { zh: Object.assign({}, COMMON_I18N.zh), en: Object.assign({}, COMMON_I18N.en) };
    let toastTimer = null;

    function getLang() {
        return currentLang;
    }

    function showToast(zhMsg, enMsg) {
        const toast = document.getElementById('luminous-toast');
        if (!toast) return;
        const msg = currentLang === 'zh' ? zhMsg : (enMsg || zhMsg);
        toast.textContent = msg;
        toast.classList.remove('opacity-0', 'translate-y-4');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-4');
        }, 2600);
    }

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('physics_lab_lang', lang);
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

        const dict = mergedDict[lang] || mergedDict.zh;
        if (dict['page.title']) {
            document.title = dict['page.title'];
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll('.lang-toggle .lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
        });

        const audioBtn = document.getElementById('audio-guide-btn');
        if (audioBtn && dict['hero.audioGuide']) {
            audioBtn.innerHTML = `<i class="fas fa-headphones mr-2"></i>${dict['hero.audioGuide']}`;
        }

        const searchInput = document.querySelector('.search-input');
        if (searchInput) searchInput.placeholder = dict['search.placeholder'];
        const popTitle = document.querySelector('.popular-section h3');
        if (popTitle) popTitle.textContent = dict['search.popular'];
        const resTitle = document.querySelector('.results-section h3');
        if (resTitle) resTitle.textContent = dict['search.results'];
    }

    function toggleLanguage() {
        applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    }

    function initI18N(pageDict) {
        if (pageDict) {
            if (pageDict.zh) Object.assign(mergedDict.zh, pageDict.zh);
            if (pageDict.en) Object.assign(mergedDict.en, pageDict.en);
        }

        const desktopBtn = document.getElementById('lang-toggle-btn');
        const mobileBtn = document.getElementById('lang-toggle-mobile');
        if (desktopBtn) desktopBtn.addEventListener('click', toggleLanguage);
        if (mobileBtn) mobileBtn.addEventListener('click', toggleLanguage);

        applyLanguage(currentLang);
        setTimeout(() => applyLanguage(currentLang), 180);
    }

    // =========================================================================
    // Tactile Motion Suite
    // =========================================================================
    function initMotionSuite() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Cursor glow
        const glow = document.getElementById('cursor-glow');
        if (glow && !reduced && window.matchMedia('(pointer: fine)').matches) {
            let tx = -500, ty = -500, cx = -500, cy = -500;
            window.addEventListener('mousemove', (e) => {
                tx = e.clientX;
                ty = e.clientY;
                glow.style.opacity = '1';
            });
            document.addEventListener('mouseleave', () => {
                glow.style.opacity = '0';
            });
            (function loopGlow() {
                cx += (tx - cx) * 0.14;
                cy += (ty - cy) * 0.14;
                glow.style.left = cx + 'px';
                glow.style.top = cy + 'px';
                requestAnimationFrame(loopGlow);
            })();
        }

        // Global quantum click ripple
        if (!reduced) {
            document.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                ripple.className = 'quantum-ripple';
                ripple.style.left = e.clientX + 'px';
                ripple.style.top = e.clientY + 'px';
                document.body.appendChild(ripple);
                setTimeout(() => ripple.remove(), 860);
            });
        }

        // 3D card tilt + specular spotlight
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);
                if (!reduced) {
                    const rx = ((y / rect.height) - 0.5) * -5.2;
                    const ry = ((x / rect.width) - 0.5) * 5.2;
                    card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
                }
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });

        // Magnetic buttons
        if (!reduced) {
            document.querySelectorAll('.magnetic-btn').forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.15;
                    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.17;
                    btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
                });
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = '';
                });
            });
        }

        // Scroll progress + navbar elevation
        const progressEl = document.getElementById('scroll-progress');
        const navEl = document.getElementById('main-nav');
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (progressEl && docHeight > 0) {
                progressEl.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
            }
            if (navEl) {
                navEl.classList.toggle('nav-scrolled', scrollTop > 18);
            }
        }, { passive: true });

        // Scroll reveal observer
        const reveals = document.querySelectorAll('.reveal-up');
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
            reveals.forEach(el => observer.observe(el));
        } else {
            reveals.forEach(el => el.classList.add('is-visible'));
        }

        // Mobile menu toggle
        const mobileBtn = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // Domain dropdown toggle
        const dropdownBtn = document.getElementById('category-dropdown');
        const dropdownMenu = document.getElementById('category-menu');
        if (dropdownBtn && dropdownMenu) {
            dropdownBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropdownMenu.classList.toggle('hidden');
            });
            document.addEventListener('click', (e) => {
                if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                    dropdownMenu.classList.add('hidden');
                }
            });
        }

        // Smooth anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId.length <= 1) return;
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
        });

        // WIP module links show graceful toast
        document.querySelectorAll('[data-wip-link="true"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                showToast(
                    '该交互实验正在研发打磨中，敬请期待 ✨',
                    'This interactive simulation is under active development ✨'
                );
            });
        });

        // Filter pills on domain pages
        const filterButtons = document.querySelectorAll('.filter-pill');
        const moduleCards = document.querySelectorAll('.module-card');
        if (filterButtons.length && moduleCards.length) {
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const filter = btn.getAttribute('data-filter');
                    moduleCards.forEach(card => {
                        const status = card.getAttribute('data-status');
                        const show = filter === 'all' || filter === status;
                        card.style.display = show ? '' : 'none';
                        if (show) {
                            card.classList.add('is-visible');
                        }
                    });
                });
            });
        }
    }

    // =========================================================================
    // 6 Bespoke Physics Opening Curtain Renderers (60fps Canvas)
    // =========================================================================
    function createCurtainDrawer(domainKey, w, h) {
        // Pre-seed deterministic particles per domain
        const embers = Array.from({ length: 48 }, () => ({
            angle: (Math.random() - 0.5) * 0.9,
            speed: 1.5 + Math.random() * 3.5,
            size: 1.5 + Math.random() * 3,
            life: Math.random()
        }));

        const solarArcs = Array.from({ length: 7 }, (_, i) => ({
            ang: (i / 7) * Math.PI * 2 + 0.25,
            radius: 75 + (i % 3) * 44,
            tilt: 0.35 + (i % 2) * 0.25,
            col: i % 2 === 0 ? '#E8834A' : (i % 3 === 0 ? '#4B7DD1' : '#8B6CD9')
        }));

        const bokeh = Array.from({ length: 34 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 2 + Math.random() * 6,
            col: ['#E8834A', '#E6B450', '#3AA89A', '#4B7DD1', '#8B6CD9'][Math.floor(Math.random() * 5)],
            phase: Math.random() * Math.PI * 2
        }));

        // Hydrogen 1s + 2p probability cloud points
        const cloudPts = Array.from({ length: 560 }, (_, i) => {
            const is2p = i % 3 !== 0;
            if (!is2p) {
                // 1s spherical core
                const u = Math.random() * 2 - 1;
                const theta = Math.random() * Math.PI * 2;
                const r = Math.pow(Math.random(), 0.7) * 54;
                const s = Math.sqrt(1 - u * u);
                return {
                    x: r * s * Math.cos(theta),
                    y: r * s * Math.sin(theta),
                    z: r * u,
                    col: '#E8834A',
                    sz: 1.4 + Math.random() * 1.4,
                    phase: Math.random() * Math.PI * 2
                };
            } else {
                // 2p dual-lobe orbital + nodal ring
                const lobe = i % 2 === 0 ? 1 : -1;
                const phi = Math.random() * Math.PI * 2;
                const spread = (Math.random() - 0.5) * 1.1;
                const d = 48 + Math.random() * 88;
                const rad = Math.sin((d - 40) / 96 * Math.PI) * 38 * Math.random();
                return {
                    x: lobe * d + spread * 12,
                    y: Math.cos(phi) * rad,
                    z: Math.sin(phi) * rad,
                    col: i % 5 === 0 ? '#3AA89A' : (i % 4 === 0 ? '#8B6CD9' : '#4B7DD1'),
                    sz: 1.5 + Math.random() * 1.8,
                    phase: Math.random() * Math.PI * 2
                };
            }
        });

        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
        const easeOutBack = (t) => {
            const c1 = 1.70158;
            const c3 = c1 + 1;
            return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
        };

        return function draw(ctx, p, cw, ch) {
            ctx.clearRect(0, 0, cw, ch);
            const cx = cw * 0.5;
            const cy = ch * 0.44;

            if (domainKey === 'mechanics') {
                // === ROCKET LAUNCH & ORBITAL TRAJECTORY ===
                // Concentric telemetry rings
                [110, 175, 240].forEach((r, idx) => {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(23, 21, 19, ${(0.07 - idx * 0.015).toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.setLineDash([4, 6]);
                    ctx.arc(cx, cy + 50, r, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.setLineDash([]);
                });

                // Launchpad horizon line
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(23, 21, 19, 0.16)';
                ctx.lineWidth = 1.5;
                ctx.moveTo(cx - 160, cy + 125);
                ctx.lineTo(cx + 160, cy + 125);
                ctx.stroke();

                // Parabolic trajectory curve from bottom-left to upper-right
                const t = easeOutCubic(Math.min(1, p * 1.05));
                const p0 = { x: cx - 120, y: cy + 122 };
                const p1 = { x: cx - 10, y: cy + 20 };
                const p2 = { x: cx + 190, y: cy - 175 };

                const getBezier = (u) => ({
                    x: (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x,
                    y: (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y
                });

                // Dashed planned orbit
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(23, 21, 19, 0.1)';
                ctx.lineWidth = 1.2;
                ctx.setLineDash([5, 6]);
                ctx.moveTo(p0.x, p0.y);
                ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
                ctx.stroke();
                ctx.setLineDash([]);

                // Glowing exhaust trail behind rocket
                ctx.beginPath();
                for (let u = 0; u <= t; u += 0.02) {
                    const pt = getBezier(u);
                    if (u === 0) ctx.moveTo(pt.x, pt.y);
                    else ctx.lineTo(pt.x, pt.y);
                }
                const trailGrad = ctx.createLinearGradient(p0.x, p0.y, p2.x, p2.y);
                trailGrad.addColorStop(0, 'rgba(200, 109, 45, 0.05)');
                trailGrad.addColorStop(0.5, 'rgba(232, 131, 74, 0.55)');
                trailGrad.addColorStop(1, 'rgba(230, 180, 80, 0.9)');
                ctx.strokeStyle = trailGrad;
                ctx.lineWidth = 4;
                ctx.lineCap = 'round';
                ctx.stroke();

                // Rocket position & tangent angle
                const pos = getBezier(t);
                const prev = getBezier(Math.max(0, t - 0.02));
                const angle = Math.atan2(pos.y - prev.y, pos.x - prev.x);

                // Shockwave ring on launchpad ignition
                if (p > 0.05 && p < 0.7) {
                    const shockR = (p - 0.05) * 190;
                    const shockA = Math.max(0, 0.45 - (p - 0.05) * 0.7);
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(200, 109, 45, ${shockA.toFixed(3)})`;
                    ctx.lineWidth = 1.6;
                    ctx.ellipse(p0.x, p0.y, shockR, shockR * 0.28, 0, 0, Math.PI * 2);
                    ctx.stroke();
                }

                // Exhaust embers
                embers.forEach((em, idx) => {
                    const dist = ((p * 2.5 + em.life) % 1) * 58;
                    const backAngle = angle + Math.PI + em.angle * 0.45;
                    const ex = pos.x + Math.cos(backAngle) * dist;
                    const ey = pos.y + Math.sin(backAngle) * dist;
                    ctx.beginPath();
                    ctx.fillStyle = idx % 2 === 0 ? '#E8834A' : '#E6B450';
                    ctx.globalAlpha = Math.max(0, (1 - dist / 58) * 0.75);
                    ctx.arc(ex, ey, em.size * (1 - dist / 75), 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;

                // Architectural sleek rocket silhouette
                ctx.save();
                ctx.translate(pos.x, pos.y);
                ctx.rotate(angle + Math.PI / 2);

                // Exhaust flame cone
                const flameH = 22 + Math.sin(p * 45) * 5;
                const flameGrad = ctx.createLinearGradient(0, 14, 0, 14 + flameH);
                flameGrad.addColorStop(0, '#FFD470');
                flameGrad.addColorStop(0.5, '#E8834A');
                flameGrad.addColorStop(1, 'rgba(232,131,74,0)');
                ctx.beginPath();
                ctx.moveTo(-6, 14);
                ctx.lineTo(0, 14 + flameH);
                ctx.lineTo(6, 14);
                ctx.closePath();
                ctx.fillStyle = flameGrad;
                ctx.fill();

                // Rocket fins
                ctx.fillStyle = '#C86D2D';
                ctx.beginPath();
                ctx.moveTo(-8, 6);
                ctx.lineTo(-15, 16);
                ctx.lineTo(-7, 14);
                ctx.closePath();
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(8, 6);
                ctx.lineTo(15, 16);
                ctx.lineTo(7, 14);
                ctx.closePath();
                ctx.fill();

                // Sleek obsidian & ivory hull
                ctx.beginPath();
                ctx.moveTo(0, -24);
                ctx.quadraticCurveTo(10, -6, 8, 14);
                ctx.lineTo(-8, 14);
                ctx.quadraticCurveTo(-10, -6, 0, -24);
                ctx.closePath();
                ctx.fillStyle = '#171513';
                ctx.fill();

                // Porthole highlight
                ctx.beginPath();
                ctx.arc(0, -4, 3.3, 0, Math.PI * 2);
                ctx.fillStyle = '#FAF7F2';
                ctx.fill();
                ctx.restore();

            } else if (domainKey === 'electromagnetism') {
                // === SOLAR EM STORM & COHERENT LASER SWEEPS ===
                const grow = easeOutCubic(Math.min(1, p * 1.25));

                // Solar corona glow
                const sunGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 130 * grow + 20);
                sunGrad.addColorStop(0, 'rgba(232, 131, 74, 0.42)');
                sunGrad.addColorStop(0.45, 'rgba(230, 180, 80, 0.16)');
                sunGrad.addColorStop(1, 'rgba(250, 247, 242, 0)');
                ctx.fillStyle = sunGrad;
                ctx.beginPath();
                ctx.arc(cx, cy, 150, 0, Math.PI * 2);
                ctx.fill();

                // Erupting solar coronal dipole plasma loops
                solarArcs.forEach((arc, i) => {
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.rotate(arc.ang + p * 0.5 * (i % 2 === 0 ? 1 : -1));
                    const r = arc.radius * grow;
                    ctx.beginPath();
                    ctx.strokeStyle = arc.col;
                    ctx.globalAlpha = 0.65;
                    ctx.lineWidth = 2;
                    ctx.ellipse(r * 0.48, 0, r * 0.52, r * arc.tilt, 0, 0, Math.PI * 2);
                    ctx.stroke();

                    // Plasma pulse bead along loop
                    const theta = p * 7 + i;
                    const px = r * 0.48 + Math.cos(theta) * (r * 0.52);
                    const py = Math.sin(theta) * (r * arc.tilt);
                    ctx.beginPath();
                    ctx.fillStyle = '#FAF7F2';
                    ctx.strokeStyle = arc.col;
                    ctx.lineWidth = 1.5;
                    ctx.globalAlpha = 0.95;
                    ctx.arc(px, py, 3.4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();
                });

                // Razor-sharp coherent laser sweeps crossing stage
                if (p > 0.12) {
                    const lp = Math.min(1, (p - 0.12) / 0.72);
                    const laserPalette = ['#4B7DD1', '#8B6CD9', '#E8834A', '#3AA89A', '#E6B450'];
                    laserPalette.forEach((col, i) => {
                        const angle = -0.38 + i * 0.19 + p * 0.18;
                        const span = Math.max(cw, ch) * 0.85 * easeOutCubic(lp);
                        const x1 = cx - Math.cos(angle) * span;
                        const y1 = cy - Math.sin(angle) * span;
                        const x2 = cx + Math.cos(angle) * span;
                        const y2 = cy + Math.sin(angle) * span;

                        ctx.beginPath();
                        ctx.strokeStyle = col;
                        ctx.globalAlpha = 0.18;
                        ctx.lineWidth = 8;
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.strokeStyle = col;
                        ctx.globalAlpha = 0.85;
                        ctx.lineWidth = 1.6;
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.stroke();
                    });
                    ctx.globalAlpha = 1;
                }

                // Solar core sphere
                ctx.beginPath();
                ctx.fillStyle = '#171513';
                ctx.arc(cx, cy, 14 * Math.min(1, p * 2.5), 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.strokeStyle = '#E6B450';
                ctx.lineWidth = 2;
                ctx.arc(cx, cy, 19 * Math.min(1, p * 2.5), 0, Math.PI * 2);
                ctx.stroke();

            } else if (domainKey === 'waves') {
                // === PEBBLE DROPPING INTO STILL LAKE -> EXPANDING RIPPLES ===
                const impactTime = 0.28;
                const waterY = cy + 28;

                // Subtle calm water horizon line
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(58, 168, 154, 0.25)';
                ctx.lineWidth = 1.2;
                ctx.moveTo(cw * 0.15, waterY);
                ctx.lineTo(cw * 0.85, waterY);
                ctx.stroke();

                if (p < impactTime) {
                    // Pebble falling gracefully
                    const fall = p / impactTime;
                    const dropY = (cy - 165) + (fall * fall) * (waterY - (cy - 165));
                    // Motion trail
                    ctx.beginPath();
                    ctx.strokeStyle = 'rgba(23, 21, 19, 0.18)';
                    ctx.lineWidth = 1.5;
                    ctx.moveTo(cx, dropY - 26);
                    ctx.lineTo(cx, dropY);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.fillStyle = '#171513';
                    ctx.ellipse(cx, dropY, 7, 5.5, 0.2, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    const rp = (p - impactTime) / (1 - impactTime);

                    // Delicate rebounding water crown droplet
                    if (rp < 0.45) {
                        const dp = rp / 0.45;
                        const jumpY = waterY - Math.sin(dp * Math.PI) * 52;
                        ctx.beginPath();
                        ctx.fillStyle = '#3AA89A';
                        ctx.globalAlpha = 1 - dp * 0.6;
                        ctx.arc(cx, jumpY, 3.5 * (1 - dp * 0.4), 0, Math.PI * 2);
                        ctx.fill();
                        ctx.globalAlpha = 1;
                    }

                    // 8 concentric damped lake ripples in perspective ellipse
                    for (let k = 0; k < 8; k++) {
                        const delay = k * 0.085;
                        const localP = rp - delay;
                        if (localP <= 0) continue;
                        const radius = easeOutCubic(Math.min(1, localP)) * Math.max(cw, ch) * 0.46;
                        const alpha = Math.max(0, (1 - localP) * 0.55);
                        ctx.beginPath();
                        ctx.strokeStyle = k % 2 === 0
                            ? `rgba(58, 168, 154, ${alpha.toFixed(3)})`
                            : `rgba(75, 125, 209, ${(alpha * 0.85).toFixed(3)})`;
                        ctx.lineWidth = Math.max(0.8, 2.4 - k * 0.2);
                        ctx.ellipse(cx, waterY, radius, radius * 0.34, 0, 0, Math.PI * 2);
                        ctx.stroke();
                    }

                    // Subtle secondary harmonic sine reflection along horizon
                    ctx.beginPath();
                    ctx.strokeStyle = 'rgba(200, 109, 45, 0.25)';
                    ctx.lineWidth = 1.3;
                    for (let x = cw * 0.15; x <= cw * 0.85; x += 8) {
                        const d = Math.abs(x - cx);
                        const amp = Math.exp(-d / 200) * Math.sin(d * 0.05 - rp * 14) * (1 - rp) * 18;
                        const y = waterY + amp;
                        if (x === cw * 0.15) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                }

            } else if (domainKey === 'optics') {
                // === LUMINOUS 7-BAND RAINBOW & SUNLIT CAUSTICS (distinct from EM) ===
                const arcCenterY = cy + 95;
                const drawArc = easeOutCubic(Math.min(1, p * 1.15));
                const rainbowColors = [
                    '#E85D5D',
                    '#E88B4A',
                    '#E8C050',
                    '#4CB38B',
                    '#4B8BD1',
                    '#5D65C9',
                    '#9B6AD6'
                ];

                // Soft warm atmospheric glow behind rainbow
                const glow = ctx.createRadialGradient(cx, arcCenterY - 40, 60, cx, arcCenterY - 40, 290);
                glow.addColorStop(0, 'rgba(255, 244, 224, 0.55)');
                glow.addColorStop(1, 'rgba(250, 247, 242, 0)');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(cx, arcCenterY - 40, 290, 0, Math.PI * 2);
                ctx.fill();

                // Primary 7-band rainbow arc sweeping from left to right
                const startAngle = Math.PI * 1.06;
                const endAngle = Math.PI * 1.06 + Math.PI * 0.88 * drawArc;
                const baseRadius = Math.min(cw * 0.34, 240);

                rainbowColors.forEach((col, i) => {
                    ctx.beginPath();
                    ctx.strokeStyle = col;
                    ctx.globalAlpha = 0.52;
                    ctx.lineWidth = 8.5;
                    ctx.lineCap = 'round';
                    ctx.arc(cx, arcCenterY, baseRadius - i * 8, startAngle, endAngle);
                    ctx.stroke();
                });

                // Faint reversed secondary outer rainbow arc
                if (p > 0.25) {
                    const secP = easeOutCubic(Math.min(1, (p - 0.25) / 0.75));
                    const secEnd = Math.PI * 1.06 + Math.PI * 0.88 * secP;
                    [...rainbowColors].reverse().forEach((col, i) => {
                        ctx.beginPath();
                        ctx.strokeStyle = col;
                        ctx.globalAlpha = 0.16;
                        ctx.lineWidth = 4;
                        ctx.lineCap = 'round';
                        ctx.arc(cx, arcCenterY, baseRadius + 46 - i * 4.5, startAngle, secEnd);
                        ctx.stroke();
                    });
                }

                // Sunlit bokeh droplets along sky
                bokeh.forEach((b) => {
                    const pulse = 0.3 + 0.5 * Math.sin(p * 6 + b.phase);
                    ctx.beginPath();
                    ctx.fillStyle = b.col;
                    ctx.globalAlpha = Math.max(0.08, pulse * 0.35);
                    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;

            } else if (domainKey === 'atomic') {
                // === HYDROGEN NUCLEUS & LIVING 3D ELECTRON PROBABILITY CLOUD ===
                const rotY = p * 2.4;
                const rotX = 0.35 + Math.sin(p * Math.PI) * 0.25;
                const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                const birth = easeOutCubic(Math.min(1, p * 1.3));

                // Faint quantum orbital reference rings
                [56, 122].forEach((r, idx) => {
                    ctx.beginPath();
                    ctx.strokeStyle = idx === 0 ? 'rgba(200, 109, 45, 0.14)' : 'rgba(75, 125, 209, 0.12)';
                    ctx.lineWidth = 1;
                    ctx.setLineDash([3, 5]);
                    ctx.ellipse(cx, cy, r * birth, r * 0.42 * birth, idx * 0.6, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.setLineDash([]);
                });

                // 3D-projected shimmering electron cloud
                cloudPts.forEach(pt => {
                    const sx = pt.x * birth;
                    const sy = pt.y * birth;
                    const sz = pt.z * birth;

                    // Rotate around Y then X
                    const x1 = sx * cosY - sz * sinY;
                    const z1 = sx * sinY + sz * cosY;
                    const y2 = sy * cosX - z1 * sinX;
                    const z2 = sy * sinX + z1 * cosX;

                    const perspective = 320 / (320 + z2);
                    const px = cx + x1 * perspective;
                    const py = cy + y2 * perspective;
                    const shimmer = 0.45 + 0.55 * Math.sin(p * 12 + pt.phase);

                    ctx.beginPath();
                    ctx.fillStyle = pt.col;
                    ctx.globalAlpha = Math.max(0.12, Math.min(0.85, perspective * 0.55 * shimmer));
                    ctx.arc(px, py, pt.sz * perspective, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;

                // Radiant Hydrogen Proton Nucleus (1p+)
                const nucGlow = ctx.createRadialGradient(cx, cy, 1, cx, cy, 34);
                nucGlow.addColorStop(0, 'rgba(232, 131, 74, 0.9)');
                nucGlow.addColorStop(0.45, 'rgba(200, 109, 45, 0.25)');
                nucGlow.addColorStop(1, 'rgba(200, 109, 45, 0)');
                ctx.fillStyle = nucGlow;
                ctx.beginPath();
                ctx.arc(cx, cy, 34, 0, Math.PI * 2);
                ctx.fill();

                ctx.beginPath();
                ctx.fillStyle = '#C86D2D';
                ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.strokeStyle = '#FAF7F2';
                ctx.lineWidth = 1.5;
                ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
                ctx.stroke();

            } else {
                // === INTERDISCIPLINARY: PRECISION INSTRUMENT MODULAR ASSEMBLY ===
                const snap = easeOutBack(Math.min(1, p / 0.72));
                const spread = 1 - Math.min(1, easeOutCubic(Math.min(1, p / 0.68)));

                // Subtle blueprint alignment crosshairs
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(23, 21, 19, 0.08)';
                ctx.lineWidth = 1;
                ctx.setLineDash([4, 4]);
                ctx.moveTo(cx - 220, cy);
                ctx.lineTo(cx + 220, cy);
                ctx.moveTo(cx, cy - 140);
                ctx.lineTo(cx, cy + 140);
                ctx.stroke();
                ctx.setLineDash([]);

                // Part 1 (Top): Optical Microscope Tube / Lens Head
                ctx.save();
                ctx.translate(cx, cy - spread * 180);
                ctx.fillStyle = '#171513';
                ctx.beginPath();
                ctx.roundRect(-14, -78, 28, 52, 6);
                ctx.fill();
                ctx.fillStyle = '#C86D2D';
                ctx.fillRect(-10, -32, 20, 8);
                ctx.restore();

                // Part 2 (Bottom): Base Plate & Graduated Vernier Rail
                ctx.save();
                ctx.translate(cx, cy + spread * 170);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
                ctx.strokeStyle = '#171513';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.roundRect(-110, 42, 220, 22, 6);
                ctx.fill();
                ctx.stroke();
                // Vernier tick marks
                for (let t = -90; t <= 90; t += 12) {
                    ctx.beginPath();
                    ctx.moveTo(t, 42);
                    ctx.lineTo(t, t % 24 === 0 ? 52 : 48);
                    ctx.strokeStyle = '#171513';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
                ctx.restore();

                // Part 3 (Left): Brass Micrometer Precision Dial
                ctx.save();
                ctx.translate(cx - 58 - spread * 220, cy + 4);
                ctx.beginPath();
                ctx.arc(0, 0, 26, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
                ctx.fill();
                ctx.strokeStyle = '#C86D2D';
                ctx.lineWidth = 2.2;
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(snap * 2.2) * 16, Math.sin(snap * 2.2) * 16);
                ctx.strokeStyle = '#171513';
                ctx.lineWidth = 1.8;
                ctx.stroke();
                ctx.restore();

                // Part 4 (Right): Oscilloscope Waveform Module
                ctx.save();
                ctx.translate(cx + 62 + spread * 220, cy + 4);
                ctx.fillStyle = '#171513';
                ctx.beginPath();
                ctx.roundRect(-34, -24, 68, 48, 8);
                ctx.fill();
                ctx.beginPath();
                ctx.strokeStyle = '#3AA89A';
                ctx.lineWidth = 2;
                for (let x = -26; x <= 26; x += 4) {
                    const y = Math.sin(x * 0.18 + p * 12) * 11;
                    if (x === -26) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
                ctx.restore();

                // Part 5 (Center): Central Optical Sensor Bridge
                ctx.save();
                ctx.translate(cx, cy + 4);
                ctx.scale(Math.max(0.2, snap), Math.max(0.2, snap));
                ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
                ctx.strokeStyle = '#171513';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.roundRect(-24, -20, 48, 40, 10);
                ctx.fill();
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(0, 0, 9, 0, Math.PI * 2);
                ctx.fillStyle = '#4B7DD1';
                ctx.fill();
                ctx.restore();

                // Golden Calibration Lock Flash once assembled
                if (p > 0.68) {
                    const fp = (p - 0.68) / 0.32;
                    const flashR = fp * 170;
                    const flashA = Math.max(0, 0.65 * (1 - fp));
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(200, 109, 45, ${flashA.toFixed(3)})`;
                    ctx.lineWidth = 2;
                    ctx.arc(cx, cy, flashR, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }
        };
    }

    function initDomainCurtain(domainKey) {
        const curtain = document.getElementById('intro-curtain');
        const canvas = document.getElementById('curtain-canvas');
        if (!curtain) {
            document.body.classList.add('hero-entered');
            return;
        }
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            curtain.classList.add('curtain-dismissed');
            document.body.classList.add('hero-entered');
            return;
        }

        let rafId = null;
        let dismissed = false;

        function startAnimation() {
            dismissed = false;
            curtain.classList.remove('curtain-dismissed');
            document.body.classList.remove('hero-entered');

            const ctx = canvas ? canvas.getContext('2d') : null;
            let cw = window.innerWidth;
            let ch = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            if (canvas && ctx) {
                canvas.width = Math.floor(cw * dpr);
                canvas.height = Math.floor(ch * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }

            const drawer = ctx ? createCurtainDrawer(domainKey, cw, ch) : null;
            const duration = 1900;
            const startTime = performance.now();

            const dismiss = () => {
                if (dismissed) return;
                dismissed = true;
                if (rafId) cancelAnimationFrame(rafId);
                curtain.classList.add('curtain-dismissed');
                setTimeout(() => document.body.classList.add('hero-entered'), 120);
            };

            function step(now) {
                if (dismissed) return;
                const elapsed = now - startTime;
                const p = Math.min(1, elapsed / duration);
                if (drawer && ctx) {
                    drawer(ctx, p, cw, ch);
                }
                if (p < 1) {
                    rafId = requestAnimationFrame(step);
                } else {
                    setTimeout(dismiss, 140);
                }
            }

            rafId = requestAnimationFrame(step);
            curtain.addEventListener('click', dismiss, { once: true });
        }

        startAnimation();

        const replayBtn = document.getElementById('replay-intro-btn');
        if (replayBtn) {
            replayBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(startAnimation, 280);
            });
        }
    }

    // =========================================================================
    // Ambient Interactive Domain Hero Canvas
    // =========================================================================
    function initDomainHeroCanvas(domainKey) {
        const canvas = document.getElementById('domain-hero-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width = 0, height = 0, time = 0;
        const pointer = { x: 0.72, y: 0.5, active: false };
        const impulses = [];

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize);

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = (e.clientX - rect.left) / rect.width;
            pointer.y = (e.clientY - rect.top) / rect.height;
            pointer.active = true;
        });
        canvas.addEventListener('mouseleave', () => { pointer.active = false; });
        canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            impulses.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 8, a: 0.7 });
        });

        const atomicDots = Array.from({ length: 140 }, (_, i) => ({
            ang: (i / 140) * Math.PI * 2,
            rad: 36 + (i % 6) * 20 + Math.random() * 12,
            spd: (0.005 + 0.002 * (i % 4)) * (i % 2 === 0 ? 1 : -0.8),
            col: ['#C86D2D', '#4B7DD1', '#3AA89A', '#8B6CD9'][i % 4],
            sz: 1.5 + (i % 3) * 0.7
        }));

        function render() {
            ctx.clearRect(0, 0, width, height);
            time += 0.016;
            const fx = width * 0.78;
            const fy = height * 0.5;

            if (domainKey === 'mechanics') {
                // Orbital arcs & gliding vectors
                [70, 120, 175].forEach((r, idx) => {
                    ctx.beginPath();
                    ctx.strokeStyle = idx === 1 ? 'rgba(200, 109, 45, 0.16)' : 'rgba(23, 21, 19, 0.07)';
                    ctx.lineWidth = 1.2;
                    ctx.ellipse(fx, fy, r * 1.25, r * 0.72, -0.25, 0, Math.PI * 2);
                    ctx.stroke();

                    const ang = time * (0.6 - idx * 0.14);
                    const px = fx + Math.cos(ang) * r * 1.25 * Math.cos(-0.25) - Math.sin(ang) * r * 0.72 * Math.sin(-0.25);
                    const py = fy + Math.cos(ang) * r * 1.25 * Math.sin(-0.25) + Math.sin(ang) * r * 0.72 * Math.cos(-0.25);
                    ctx.beginPath();
                    ctx.fillStyle = idx === 1 ? '#C86D2D' : '#171513';
                    ctx.globalAlpha = 0.55;
                    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = 1;
                });
            } else if (domainKey === 'electromagnetism') {
                // Magnetic dipole field lines
                for (let k = 1; k <= 4; k++) {
                    ctx.beginPath();
                    ctx.strokeStyle = k % 2 === 0 ? 'rgba(75, 125, 209, 0.22)' : 'rgba(200, 109, 45, 0.18)';
                    ctx.lineWidth = 1.3;
                    ctx.ellipse(fx, fy, 45 * k, 24 * k, Math.sin(time * 0.3) * 0.15, 0, Math.PI * 2);
                    ctx.stroke();
                }
            } else if (domainKey === 'waves') {
                // Harmonic waves
                for (let r = 0; r < 6; r++) {
                    ctx.beginPath();
                    ctx.strokeStyle = r % 2 === 0 ? 'rgba(58, 168, 154, 0.22)' : 'rgba(75, 125, 209, 0.16)';
                    ctx.lineWidth = 1.4;
                    const baseY = height * (0.24 + r * 0.1);
                    for (let x = 0; x <= width; x += 14) {
                        const y = baseY + Math.sin(x * 0.01 + time * 1.4 + r * 0.6) * 16;
                        if (x === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                }
            } else if (domainKey === 'optics') {
                // Soft rainbow ribbons
                const cols = ['rgba(232,93,93,0.16)', 'rgba(232,139,74,0.16)', 'rgba(232,192,80,0.16)', 'rgba(76,179,139,0.16)', 'rgba(75,139,209,0.16)', 'rgba(155,106,214,0.16)'];
                cols.forEach((col, i) => {
                    ctx.beginPath();
                    ctx.strokeStyle = col;
                    ctx.lineWidth = 7;
                    ctx.arc(fx, height + 30, 180 + i * 9, Math.PI * 1.05, Math.PI * 1.95);
                    ctx.stroke();
                });
            } else if (domainKey === 'atomic') {
                // Rotating hydrogen cloud
                atomicDots.forEach(d => {
                    d.ang += d.spd;
                    const px = fx + Math.cos(d.ang) * d.rad * 1.15;
                    const py = fy + Math.sin(d.ang) * d.rad * 0.7;
                    ctx.beginPath();
                    ctx.fillStyle = d.col;
                    ctx.globalAlpha = 0.45;
                    ctx.arc(px, py, d.sz, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;
                ctx.beginPath();
                ctx.fillStyle = '#C86D2D';
                ctx.arc(fx, fy, 5, 0, Math.PI * 2);
                ctx.fill();
            } else {
                // Coordinate grid & spline
                ctx.strokeStyle = 'rgba(23, 21, 19, 0.05)';
                ctx.lineWidth = 1;
                for (let x = width * 0.45; x < width; x += 36) {
                    ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x, height - 20); ctx.stroke();
                }
                for (let y = 24; y < height; y += 36) {
                    ctx.beginPath(); ctx.moveTo(width * 0.45, y); ctx.lineTo(width - 20, y); ctx.stroke();
                }
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(200, 109, 45, 0.38)';
                ctx.lineWidth = 2;
                for (let x = width * 0.48; x <= width - 30; x += 12) {
                    const t = (x - width * 0.48) / (width * 0.5);
                    const y = height * 0.72 - Math.pow(t, 1.4) * height * 0.45 + Math.sin(t * 6 + time) * 6;
                    if (x === width * 0.48) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Click ripples
            for (let i = impulses.length - 1; i >= 0; i--) {
                const imp = impulses[i];
                imp.r += 3.6;
                imp.a *= 0.94;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(200, 109, 45, ${imp.a.toFixed(3)})`;
                ctx.lineWidth = 1.4;
                ctx.arc(imp.x, imp.y, imp.r, 0, Math.PI * 2);
                ctx.stroke();
                if (imp.a < 0.02) impulses.splice(i, 1);
            }

            requestAnimationFrame(render);
        }
        render();
    }

    global.AtelierCore = {
        initI18N,
        initMotionSuite,
        initDomainCurtain,
        initDomainHeroCanvas,
        getLang,
        showToast
    };
})(window);
