/* ==========================================================================
   YASHIR KHAN // OFFBEAT-INSPIRED INTERACTIVE ENGINE
   Custom Cursor, Kinetic Y Emblem, Manifesto Stage, Stat Deck, Artifact Desk
   ========================================================================== */

(function () {
    'use strict';

    // Reusable visibility toggle for Hostel & Doorstep Commerce venture/story
    // Flip to `true` anytime to re-enable all hostel cards, stories, and artifacts
    const SHOW_HOSTEL_VENTURE = false;
    document.body.classList.toggle('hide-hostel-venture', !SHOW_HOSTEL_VENTURE);

    // ==========================================
    // 1. CUSTOM INVERTED PINK TAILLESS CURSOR
    // ==========================================
    const cursor = document.getElementById('customCursor');

    if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const updateCursorColor = (target) => {
            if (!target || !(target instanceof Element)) return;
            const pinkTrigger = target.closest('.stepped-pill:not(.dark), .arrow-stepped-btn, .manifesto-tab-btn.active, .brand-pill-svg, .accent-word, .pink');
            cursor.classList.toggle('on-pink', Boolean(pinkTrigger));
            const interactive = target.closest('a, button, [role="button"], input, textarea, [data-cursor]');
            cursor.classList.toggle('is-hover', Boolean(interactive));
        };

        window.addEventListener('mousemove', (e) => {
            cursor.style.opacity = '1';
            // Offset by 2px so the SVG tip (2,2) aligns cleanly with the click hotspot
            cursor.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 2}px, 0)`;
            updateCursorColor(e.target);
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        window.addEventListener('mousedown', () => cursor.classList.add('is-pressed'));
        window.addEventListener('mouseup', () => cursor.classList.remove('is-pressed'));
    }

    // ==========================================
    // 2. SCROLL CHOREOGRAPHY, WAYFINDER & NAV SPY
    // ==========================================
    const progressBar = document.getElementById('scrollProgressBar');
    const wayfinderDots = document.querySelectorAll('.wayfinder-dot');
    const wayfinderPct = document.getElementById('wayfinderPct');
    const navSections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');

    const heroSection = document.getElementById('hero');
    const heroEmblemWrap = document.querySelector('.hero-aura');
    const marqueeTrack = document.querySelector('.marquee-track');

    const manifestoSection = document.getElementById('manifesto');
    const manifestoProgressFill = document.getElementById('manifestoProgressFill');
    const manifestoBtns = document.querySelectorAll(
        SHOW_HOSTEL_VENTURE
            ? '.manifesto-tab-btn[data-venture="hostel"]'
            : '.manifesto-tab-btn[data-venture="no-hostel"]'
    );
    const manifestoNum = document.getElementById('manifestoNum');
    const manifestoHeadline = document.getElementById('manifestoHeadline');
    const manifestoBody = document.getElementById('manifestoBody');
    const rings = document.querySelectorAll('.concentric-ring');

    const focusCards = document.querySelectorAll('.focus-card');
    const storyCards = document.querySelectorAll('.story-chapter-card');
    const objectsSection = document.getElementById('objects');
    const artifactTiles = document.querySelectorAll('.artifact-tile');

    const MANIFESTO_HOSTEL_CHAPTER = {
        num: '01',
        headline: 'MOST WAIT FOR PERMISSION. <span>I SHIP AT 10 PM.</span>',
        body: 'When college hostel gates locked at 10 PM and nobody could buy snacks or drinks, I did not complain. I struck a zero-cost consignment deal with a local vendor, sold out my first room stock in 48 hours, paid my own hostel fees, and engineered an ordering and doorstep delivery app for the whole campus.'
    };

    const MANIFESTO_CHAPTERS = SHOW_HOSTEL_VENTURE
        ? [
            MANIFESTO_HOSTEL_CHAPTER,
            {
                num: '02',
                headline: 'TOLL-FREE SAID 0%. <span>THE DATA SAID 10 MINS.</span>',
                body: 'When neighborhood electricity went out and official helplines never answered, everyone gave up. I scraped buried government departmental PDFs, mapped the hierarchy from District Manager down to our area lineman, and got power restored in 10 minutes. Did the same for water supply too.'
            },
            {
                num: '03',
                headline: 'CODE MEETS CULTURE. <span>BUILT TO SCALE.</span>',
                body: 'I co-founded Ghori Fashion Designer (1.6M+ YouTube, 800K+ Facebook, 200K+ Instagram) and built its Android app solo (5K+ downloads). From PrepSwipe AI UPSC prep on Play Store to real-time Indian Sign Language translation in Python, I build products people actually rely on.'
            }
        ]
        : [
            {
                num: '01',
                headline: 'TOLL-FREE SAID 0%. <span>THE DATA SAID 10 MINS.</span>',
                body: 'When neighborhood electricity went out and official helplines never answered, everyone gave up. I scraped buried government departmental PDFs, mapped the hierarchy from District Manager down to our area lineman, and got power restored in 10 minutes. Did the same for water supply too.'
            },
            {
                num: '02',
                headline: 'CODE MEETS CULTURE. <span>BUILT TO SCALE.</span>',
                body: 'I co-founded Ghori Fashion Designer (1.6M+ YouTube, 800K+ Facebook, 200K+ Instagram) and built its Android app solo (5K+ downloads). From PrepSwipe AI UPSC prep on Google Play to full-stack social apps in Flutter, I build products people actually rely on.'
            },
            {
                num: '03',
                headline: 'REAL-TIME AI &amp; <span>MATH-DRIVEN CRAFT.</span>',
                body: 'From training real-time Indian Sign Language-to-speech vision models to qualifying for State Level in the SOF International Mathematics Olympiad, I combine mathematical rigor with clean, interactive UI/UX execution.'
            }
        ];

    let activeManifestoIdx = 0;
    let swapTimer = null;

    function setManifestoChapter(idx, force = false) {
        if (!force && idx === activeManifestoIdx) return;
        activeManifestoIdx = idx;
        const ch = MANIFESTO_CHAPTERS[idx];
        if (!ch) return;

        manifestoBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
        if (manifestoNum) manifestoNum.textContent = ch.num;

        if (manifestoHeadline && manifestoBody) {
            manifestoHeadline.classList.add('is-swapping');
            manifestoBody.classList.add('is-swapping');
            clearTimeout(swapTimer);
            swapTimer = setTimeout(() => {
                manifestoHeadline.innerHTML = ch.headline;
                manifestoBody.textContent = ch.body;
                manifestoHeadline.classList.remove('is-swapping');
                manifestoBody.classList.remove('is-swapping');
            }, 140);
        }
    }

    manifestoBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            if (manifestoSection && window.innerWidth > 960) {
                const startTop = manifestoSection.offsetTop;
                const scrollable = Math.max(1, manifestoSection.offsetHeight - window.innerHeight);
                const targetStop = startTop + scrollable * (idx === 0 ? 0.05 : idx === 1 ? 0.48 : 0.9);
                window.scrollTo({ top: targetStop, behavior: 'smooth' });
            } else {
                setManifestoChapter(idx, true);
            }
        });
    });

    if ('IntersectionObserver' in window && navSections.length) {
        const navObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navItems.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                    wayfinderDots.forEach(dot => {
                        dot.classList.toggle('active', dot.getAttribute('data-target') === id);
                    });
                }
            });
        }, { threshold: 0.2, rootMargin: '-80px 0px -80px 0px' });
        navSections.forEach(s => navObs.observe(s));
    }

    // Scroll reveal observer for cards & blocks
    const revealTargets = document.querySelectorAll('.brand-card, .story-chapter-card, .contact-panel-box');
    revealTargets.forEach(el => el.classList.add('scroll-reveal'));
    if ('IntersectionObserver' in window && revealTargets.length) {
        const revObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                }
            });
        }, { threshold: 0.12 });
        revealTargets.forEach(el => revObs.observe(el));
    }

    // Unified rAF Scroll Loop
    let scrollTicking = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function runScrollChoreography() {
        scrollTicking = false;
        const sy = window.scrollY;
        const vh = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight - vh;
        const globalPct = docHeight > 0 ? Math.min(100, Math.max(0, (sy / docHeight) * 100)) : 0;

        if (progressBar) progressBar.style.width = `${globalPct}%`;
        if (wayfinderPct) wayfinderPct.textContent = `${Math.round(globalPct)}%`;

        if (reducedMotion) return;

        // A. Hero Scroll Parallax & Emblem Rotation
        if (heroSection && sy <= vh * 1.2) {
            const heroProg = Math.min(1, Math.max(0, sy / vh));
            if (heroEmblemWrap && window.innerWidth > 960) {
                const rot = heroProg * 20;
                const sc = 1 - heroProg * 0.14;
                heroEmblemWrap.style.transform = `translateY(calc(-50% + ${heroProg * 40}px)) rotate(${rot}deg) scale(${sc})`;
            }
            if (marqueeTrack) {
                marqueeTrack.style.marginLeft = `${-sy * 0.28}px`;
            }
        }

        // B. Pinned Manifesto Scroll Progress & Concentric Stepped Rings
        if (manifestoSection && window.innerWidth > 960) {
            const rect = manifestoSection.getBoundingClientRect();
            const totalTravel = Math.max(1, manifestoSection.offsetHeight - vh);
            const prog = Math.min(1, Math.max(0, -rect.top / totalTravel));

            if (manifestoProgressFill) {
                manifestoProgressFill.style.width = `${prog * 100}%`;
            }

            // Continuous ring expansion & counter-rotation
            rings.forEach((ring, i) => {
                const dir = i % 2 === 0 ? 1 : -1;
                const scale = 0.88 + prog * (0.28 + i * 0.04);
                const deg = prog * 28 * dir;
                ring.style.transform = `scale(${scale.toFixed(3)}) rotate(${deg.toFixed(2)}deg)`;
            });

            // Switch chapter cleanly at 0.33 and 0.66 scroll marks
            const chIdx = prog < 0.33 ? 0 : prog < 0.66 ? 1 : 2;
            setManifestoChapter(chIdx);
        }

        // C. Bidirectional Horizontal Scroll Slide + Scaling + Blur-to-Focus (#why-now)
        focusCards.forEach(card => {
            if (getComputedStyle(card).display === 'none') return;
            const r = card.getBoundingClientRect();
            const dir = card.getAttribute('data-slide') === 'ltr' ? -1 : 1; // +1 enters from right->left, -1 enters from left->right
            const maxSlide = window.innerWidth <= 720 ? 52 : 120;

            // Progress 0 (entering bottom of viewport) -> 1 (comfortably in reading focus)
            const rawEnter = (vh * 0.96 - r.top) / (vh * 0.44);
            const clamped = Math.min(1, Math.max(0, rawEnter));
            const eased = 1 - Math.pow(1 - clamped, 3);

            const slideX = ((1 - eased) * dir * maxSlide).toFixed(1);
            const scaleVal = (0.86 + eased * 0.14).toFixed(3);
            const yVal = ((1 - eased) * 18).toFixed(1);
            const blurVal = ((1 - eased) * 4.5).toFixed(2);
            const opVal = (0.35 + eased * 0.65).toFixed(2);
            const cornerOp = (0.15 + eased * 0.85).toFixed(2);

            card.style.setProperty('--slide-x', `${slideX}px`);
            card.style.setProperty('--focus-scale', scaleVal);
            card.style.setProperty('--focus-y', `${yVal}px`);
            card.style.setProperty('--focus-blur', `${blurVal}px`);
            card.style.setProperty('--focus-opacity', opVal);
            card.style.setProperty('--corner-opacity', cornerOp);
        });

        // D. Active Reading Highlight on Track Record Cards (#story)
        storyCards.forEach(card => {
            const r = card.getBoundingClientRect();
            const mid = r.top + r.height / 2;
            const reading = mid > vh * 0.18 && mid < vh * 0.78;
            card.classList.toggle('is-reading', reading);
        });

        // E. Even/Odd Artifact Desk Scroll Fan-Out & Parallax (#objects)
        if (objectsSection && window.innerWidth > 600) {
            const r = objectsSection.getBoundingClientRect();
            if (r.top < vh && r.bottom > 0) {
                const centerNorm = ((r.top + r.height / 2) - vh / 2) / vh; // -0.5 to +0.5
                artifactTiles.forEach((tile, i) => {
                    const dir = i % 2 === 0 ? 1 : -1;
                    const yOffset = centerNorm * 28 * dir;
                    const scale = 1 - Math.min(0.14, Math.abs(centerNorm) * 0.12);
                    tile.style.setProperty('--scroll-y', `${yOffset.toFixed(1)}px`);
                    tile.style.setProperty('--scroll-scale', `${scale.toFixed(3)}`);
                });
            }
        }
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(runScrollChoreography);
        }
    }, { passive: true });
    runScrollChoreography();

    // ==========================================
    // 3. KINETIC SLASHED Y EMBLEM IN HERO
    // ==========================================
    const heroEmblem = document.getElementById('heroEmblem');
    const heroEmblemCaption = document.getElementById('heroEmblemCaption');
    const EMBLEM_LINES = [
        'TAP // BUILDER. FOUNDER. ENGINEER.',
        '2.6M+ AUDIENCE // 5K+ APP DOWNLOADS',
        ...(SHOW_HOSTEL_VENTURE ? ['10 PM HOSTEL SHOP -> DELIVERY APP'] : []),
        'SCRAPED GOVT PDFs -> 10-MIN GRID FIX',
        'IMO STATE QUALIFIER // GIT JAIPUR'
    ];
    let emblemIdx = 0;

    if (heroEmblem && heroEmblemCaption) {
        heroEmblem.addEventListener('click', () => {
            emblemIdx = (emblemIdx + 1) % EMBLEM_LINES.length;
            heroEmblemCaption.textContent = EMBLEM_LINES[emblemIdx];
            heroEmblem.style.transform = 'scale(0.92) rotate(8deg)';
            setTimeout(() => {
                heroEmblem.style.transform = '';
            }, 180);
        });
    }

    // ==========================================
    // 4. STAT DECK CONTROLLER
    // ==========================================

    const STAT_DECK = [
        { kicker: 'STAT 01 // CREATOR & PRODUCT SCALE', quote: '2.6 MILLION+ FOLLOWERS ACROSS YOUTUBE, FACEBOOK & INSTAGRAM FOR GHORI FASHION DESIGNER.' },
        { kicker: 'STAT 02 // MATHEMATICAL FOUNDATION', quote: 'PASSED SOF INTERNATIONAL MATHEMATICS OLYMPIAD (IMO) & SCORED HIGH AT STATE LEVEL.' },
        ...(SHOW_HOSTEL_VENTURE
            ? [{ kicker: 'STAT 03 // ZERO-CAPITAL EXECUTION', quote: 'SOLD OUT ₹0-COST HOSTEL INVENTORY IN 48 HOURS & PAID FULL COLLEGE HOSTEL FEES.' }]
            : []),
        { kicker: 'STAT 03 // CIVIC DATA ENGINEERING', quote: 'SCRAPED GOVT PDFs TO RESOLVE AREA POWER & WATER OUTAGES IN UNDER 30 MINUTES.' },
        { kicker: 'STAT 04 // GOOGLE PLAY SHIPMENTS', quote: 'SOLE DEVELOPER OF GHORI FASHION DESIGNER APP (5K+ DLs) & CO-CREATOR OF PREPSWIPE AI.' }
    ];
    let statIdx = 0;
    const statKicker = document.getElementById('statDeckKicker');
    const statQuote = document.getElementById('statDeckQuote');
    const prevStatBtn = document.getElementById('prevStatBtn');
    const nextStatBtn = document.getElementById('nextStatBtn');

    function updateStatDeck(delta) {
        statIdx = (statIdx + delta + STAT_DECK.length) % STAT_DECK.length;
        if (statKicker) statKicker.textContent = STAT_DECK[statIdx].kicker;
        if (statQuote) statQuote.textContent = STAT_DECK[statIdx].quote;
    }

    if (prevStatBtn) prevStatBtn.addEventListener('click', () => updateStatDeck(-1));
    if (nextStatBtn) nextStatBtn.addEventListener('click', () => updateStatDeck(1));

    // ==========================================
    // 6. WORK FILTERING & CASE STUDY MODAL
    // ==========================================
    const filterBtns = document.querySelectorAll('.work-filter-btn');
    const workCards = document.querySelectorAll('.brand-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.getAttribute('data-filter');
            workCards.forEach(card => {
                const tags = card.getAttribute('data-cat') || '';
                card.style.display = (cat === 'all' || tags.includes(cat)) ? 'flex' : 'none';
            });
        });
    });

    const CASE_STUDIES = {
        prepswipe: {
            kicker: 'PRODUCTION APP // GOOGLE PLAY STORE',
            title: 'PrepSwipe — AI Gamified Exam Prep',
            body: 'Gamified preparation for UPSC and government competitive exams. Users swipe through crisp, bite-sized questions instead of staring at static PDFs. An AI generation pipeline creates fresh, syllabus-aligned practice questions calibrated directly to Past Year Questions (PYQs) and exam difficulty.',
            metrics: 'Live on Google Play Store • AI Question Generation • High-Retention Swipe UX',
            linkText: 'Open on Google Play ↗',
            linkUrl: 'https://play.google.com/store/apps/details?id=com.anuritinnovation.prepswipe'
        },
        ghori: {
            kicker: 'SOLE DEVELOPER & CO-FOUNDER // 2.6M+ ECOSYSTEM',
            title: 'Ghori Fashion Designer App & Institute',
            body: 'Co-founded the online + offline sewing and fashion designing institute and built the Android application completely solo. Enabled thousands of learners to browse, purchase, and learn structured courses with a dedicated admin panel for managing users, content, and payments. Simultaneously co-managed Ghori Fashion Designer across YouTube (1.6M+ subs), Facebook (800K+ followers), and Instagram (200K+ followers).',
            metrics: '5,000+ Play Store Downloads • 1.6M+ YouTube • 800K+ FB • 200K+ IG',
            linkText: 'Open on Google Play ↗',
            linkUrl: 'https://play.google.com/store/apps/details?id=com.gfd.ghori_fashion'
        },
        isl: {
            kicker: 'COMPUTER VISION & AI // OPEN SOURCE',
            title: 'ISL Translator — Indian Sign Language to Speech',
            body: 'Real-time assistive computer vision pipeline that translates Indian Sign Language (ISL) gestures into readable text and spoken audio at real-time speed. Engineered with an accessible training workflow so users can train new gestures directly into the model for practical everyday deployment.',
            metrics: 'Real-Time Inference • Live Speech Synthesis • Custom Gesture Training',
            linkText: 'Inspect on GitHub ↗',
            linkUrl: 'https://github.com/yashir5686/sign-language-translator'
        },
        faceclub: {
            kicker: 'FLUTTER SOCIAL PLATFORM // OPEN SOURCE',
            title: 'FACECLUB — Complete Social Media App',
            body: 'A full-featured, Instagram-inspired social media platform built in Flutter with real-time cloud synchronization. Supports user accounts, photo feeds, likes, threaded comments, and responsive mobile interactions engineered cleanly from the ground up.',
            metrics: 'Flutter & Dart • Cloud Firestore • Real-Time Social Feed',
            linkText: 'Inspect on GitHub ↗',
            linkUrl: 'https://github.com/yashir5686/Faceclub'
        },
        hostelshop: {
            kicker: 'ZERO-TO-ONE VENTURE & DELIVERY APP',
            title: 'The Inter-Hostel Night Commerce & App',
            body: 'Phase 1: When college closed gates at 10 PM, night-owl hostellers had zero access to snacks or drinks. I partnered with a local shopkeeper for high-quantity, low-margin stock at zero upfront cost (post-sale payment), sold out the first batch in 2 days, turned my room into organized storage, earned thousands in daily profit, and paid my hostel fees from profits. Phase 2: Built a full ordering app (signup with name, room no., hostel no., phone) with online & COD payments and peer student delivery riders paid per order.',
            metrics: '₹0 Initial Capital • Paid College Hostel Fees • Full Campus Ordering App',
            linkText: 'View GitHub Profile ↗',
            linkUrl: 'https://github.com/yashir5686'
        }
    };

    const modalBackdrop = document.getElementById('detailModal');
    const modalClose = document.getElementById('modalCloseBtn');
    const modalKicker = document.getElementById('modalKicker');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalMetrics = document.getElementById('modalMetrics');
    const modalActionLink = document.getElementById('modalActionLink');

    function openModal(data) {
        if (!modalBackdrop || !data) return;
        if (modalKicker) modalKicker.textContent = data.kicker;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalBody) modalBody.textContent = data.body;
        if (modalMetrics) modalMetrics.textContent = data.metrics;
        if (modalActionLink) {
            if (data.linkUrl) {
                modalActionLink.href = data.linkUrl;
                modalActionLink.textContent = data.linkText;
                modalActionLink.style.display = 'inline-flex';
            } else {
                modalActionLink.style.display = 'none';
            }
        }
        modalBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('open');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-case]').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-case');
            openModal(CASE_STUDIES[key]);
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ==========================================
    // 7. TAP ON ANY OBJECT (ARTIFACT DESK)
    // ==========================================
    const ARTIFACTS = {
        maggi: {
            kicker: 'ARTIFACT 01 // 10 PM HOSTEL SHOP',
            title: 'Midnight Snack Crate',
            body: 'College gates locked at 10 PM. No food delivery, no stores open. I negotiated ₹0 upfront stock from a local vendor (pay after sell), cleared the entire first batch in 2 days from my hostel room, earned thousands daily, and paid my college hostel fees from the profit.',
            metrics: 'Phase 1: Room Store -> Phase 2: Campus Delivery App with Peer Riders',
            linkText: 'Inspect Full Story',
            linkUrl: '#story'
        },
        pdf: {
            kicker: 'ARTIFACT 02 // SCRAPED GOVT PDF',
            title: 'The 10-Minute Grid Fix',
            body: 'Official electricity helplines had a 0% pickup rate while our area sat in blackouts. I scraped government websites, parsed buried PDFs, got the District Manager -> Locality Officer -> Area Electrician numbers, and got power fixed in 10 minutes. Did the same for water supply.',
            metrics: '0% Toll-Free Pickup -> Under 30-Min Community Outage Resolution',
            linkText: 'See Track Record',
            linkUrl: '#story'
        },
        olympiad: {
            kicker: 'ARTIFACT 03 // SOF IMO',
            title: 'Math Olympiad Distinction',
            body: 'Passed the SOF International Mathematics Olympiad (IMO), qualified for the State Level, and scored high at the State Level too. Mathematical intuition is why I love clean algorithms, optimization, and AI models.',
            metrics: 'SOF IMO Qualifier • High State-Level Score',
            linkText: 'See Track Record',
            linkUrl: '#story'
        },
        creator: {
            kicker: 'ARTIFACT 04 // GHORI FASHION DESIGNER',
            title: '2.6M+ Community Playbook',
            body: 'Co-founded Ghori Fashion Designer (Online App + Offline Sewing & Fashion Designing Institute) and managed digital growth across YouTube (1.6M+ subscribers), Facebook (800K+ followers), and Instagram (200K+ followers), while solo-developing the Play Store app.',
            metrics: '1.6M+ YT • 800K+ FB • 200K+ IG • 5K+ App Downloads',
            linkText: 'Open Android App ↗',
            linkUrl: 'https://play.google.com/store/apps/details?id=com.gfd.ghori_fashion'
        },
        swipe: {
            kicker: 'ARTIFACT 05 // PREPSWIPE APP',
            title: 'Tinder-Style UPSC Prep',
            body: 'Built PrepSwipe so aspirants preparing for UPSC and government exams can swipe through crisp practice cards instead of burning out on dry question PDFs. Powered by AI generating fresh, exam-level questions from PYQs and syllabus material.',
            metrics: 'Live on Google Play • AI PYQ Question Generation',
            linkText: 'Open PrepSwipe ↗',
            linkUrl: 'https://play.google.com/store/apps/details?id=com.anuritinnovation.prepswipe'
        },
        sign: {
            kicker: 'ARTIFACT 06 // ISL TRANSLATOR',
            title: 'Real-Time Sign to Speech',
            body: 'Built an Indian Sign Language (ISL) translator that converts sign gestures into live text and synthesized speech at real-time speed — plus lets anyone train new custom gestures into the model for immediate real-world use.',
            metrics: 'Computer Vision • Custom Model Training • Real-Time TTS',
            linkText: 'Open on GitHub ↗',
            linkUrl: 'https://github.com/yashir5686/sign-language-translator'
        },
        ylogo: {
            kicker: 'ARTIFACT 07 // THE SLASHED Y',
            title: 'Yashir Khan Blueprint',
            body: 'BTech CSE (3rd Year) at Global Institute of Technology, Jaipur. Full-stack engineer, UI/UX builder, and zero-to-one operator. Always looking for hard problems worth solving.',
            metrics: 'React • Next.js • Flutter • Android • Python • AI/ML',
            linkText: 'Connect on LinkedIn ↗',
            linkUrl: 'https://www.linkedin.com/in/yashirkhan/'
        }
    };

    const discovered = new Set();
    const discoveredCounter = document.getElementById('discoveredCount');
    const totalArtifacts = SHOW_HOSTEL_VENTURE ? 7 : 6;
    if (discoveredCounter) {
        discoveredCounter.textContent = `0 / ${totalArtifacts} DISCOVERED`;
    }

    document.querySelectorAll('[data-artifact]').forEach(tile => {
        tile.addEventListener('click', () => {
            const id = tile.getAttribute('data-artifact');
            discovered.add(id);
            if (discoveredCounter) {
                discoveredCounter.textContent = `${discovered.size} / ${totalArtifacts} DISCOVERED`;
            }
            tile.style.borderColor = '#FF00B4';
            openModal(ARTIFACTS[id]);
        });
    });

    if (modalActionLink) {
        modalActionLink.addEventListener('click', (e) => {
            const href = modalActionLink.getAttribute('href') || '';
            if (href.startsWith('#')) {
                closeModal();
            }
        });
    }

    // ==========================================
    // 9. MOBILE DRAWER, EMAIL COPY & FORM
    // ==========================================
    const mobileToggle = document.getElementById('mobileToggleBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.toggle('open');
        });
        document.querySelectorAll('.mobile-drawer-link').forEach(l => {
            l.addEventListener('click', () => mobileDrawer.classList.remove('open'));
        });
    }

    const toastBar = document.getElementById('toastBar');
    function showToast(msg) {
        if (!toastBar) return;
        toastBar.textContent = msg;
        toastBar.classList.add('show');
        setTimeout(() => toastBar.classList.remove('show'), 2600);
    }

    document.querySelectorAll('.btn-copy-email').forEach(btn => {
        btn.addEventListener('click', () => {
            const email = 'yashir5686@gmail.com';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(() => {
                    showToast('COPIED: yashir5686@gmail.com');
                }).catch(() => {
                    window.location.href = `mailto:${email}`;
                });
            } else {
                window.location.href = `mailto:${email}`;
            }
        });
    });

    const contactForm = document.getElementById('contactForm');
    const cfName = document.getElementById('cfName');
    const cfEmail = document.getElementById('cfEmail');
    const cfMsg = document.getElementById('cfMsg');
    const cfHoney = document.getElementById('cfHoney');
    const cfStatus = document.getElementById('cfStatus');
    const cfSubmitBtn = document.getElementById('cfSubmitBtn');
    const cfSuccessCard = document.getElementById('cfSuccessCard');
    const cfSuccessCopy = document.getElementById('cfSuccessCopy');
    const cfResetBtn = document.getElementById('cfResetBtn');

    function setFormStatus(html, isError = false) {
        if (!cfStatus) return;
        if (!html) {
            cfStatus.hidden = true;
            cfStatus.innerHTML = '';
            cfStatus.classList.remove('is-error');
            return;
        }
        cfStatus.hidden = false;
        cfStatus.innerHTML = html;
        cfStatus.classList.toggle('is-error', isError);
    }

    [cfName, cfEmail, cfMsg].forEach(input => {
        if (!input) return;
        input.addEventListener('input', () => {
            input.classList.remove('is-invalid');
            if (cfStatus && !cfStatus.hidden) setFormStatus('');
        });
    });

    if (cfResetBtn && contactForm && cfSuccessCard) {
        cfResetBtn.addEventListener('click', () => {
            cfSuccessCard.hidden = true;
            contactForm.hidden = false;
            setFormStatus('');
            if (cfName) cfName.focus();
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (cfHoney && cfHoney.value.trim() !== '') return;

            const name = (cfName?.value || '').trim();
            const email = (cfEmail?.value || '').trim();
            const msg = (cfMsg?.value || '').trim();
            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            [cfName, cfEmail, cfMsg].forEach(el => el && el.classList.remove('is-invalid'));

            if (!name) {
                cfName?.classList.add('is-invalid');
                setFormStatus('Please enter your name or organization.', true);
                cfName?.focus();
                return;
            }
            if (!emailValid) {
                cfEmail?.classList.add('is-invalid');
                setFormStatus('Please enter a valid email address so Yashir can reply.', true);
                cfEmail?.focus();
                return;
            }
            if (!msg) {
                cfMsg?.classList.add('is-invalid');
                setFormStatus('Please write a short note before dispatching.', true);
                cfMsg?.focus();
                return;
            }

            setFormStatus('');
            if (cfSubmitBtn) {
                cfSubmitBtn.disabled = true;
                cfSubmitBtn.textContent = 'DISPATCHING...';
            }

            const mailtoUrl = `mailto:yashir5686@gmail.com?subject=${encodeURIComponent('Direct Note from ' + name)}&body=${encodeURIComponent(msg + '\n\nFrom: ' + name + '\nReply-to: ' + email)}`;

            try {
                if (window.location.protocol === 'file:') {
                    throw new Error('Local file:// origin cannot use AJAX form dispatch.');
                }

                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), 12000);

                const res = await fetch('https://formsubmit.co/ajax/44140aca31290e75e25fa1b79b98767f', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        _replyto: email,
                        _subject: `Portfolio Direct Note from ${name}`,
                        _template: 'table',
                        _captcha: 'false',
                        message: msg
                    }),
                    signal: controller.signal
                });
                clearTimeout(timer);

                const data = await res.json().catch(() => ({}));
                if (!res.ok || (data.success !== true && data.success !== 'true')) {
                    throw new Error(data.message || 'Unable to deliver message automatically.');
                }

                contactForm.reset();
                contactForm.hidden = true;
                if (cfSuccessCopy) {
                    cfSuccessCopy.textContent = `Thanks ${name} — your note has been dispatched to yashir5686@gmail.com. Reply will go to ${email}.`;
                }
                if (cfSuccessCard) cfSuccessCard.hidden = false;
                showToast('MESSAGE DISPATCHED TO YASHIR');
            } catch (err) {
                const safeReason = err && err.name === 'AbortError'
                    ? 'Request timed out.'
                    : 'Direct delivery could not complete right now (or needs first-time activation on this domain).';

                setFormStatus(
                    `<strong>${safeReason}</strong> You can still send it in one click:`,
                    true
                );

                if (cfStatus) {
                    const actions = document.createElement('div');
                    actions.className = 'form-fallback-actions';

                    const mailLink = document.createElement('a');
                    mailLink.href = mailtoUrl;
                    mailLink.className = 'form-fallback-btn';
                    mailLink.textContent = 'Open Email App ↗';

                    const copyFallbackBtn = document.createElement('button');
                    copyFallbackBtn.type = 'button';
                    copyFallbackBtn.className = 'form-fallback-btn';
                    copyFallbackBtn.textContent = 'Copy Note & Email';
                    copyFallbackBtn.addEventListener('click', () => {
                        const fullText = `To: yashir5686@gmail.com\nFrom: ${name} (${email})\n\n${msg}`;
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            navigator.clipboard.writeText(fullText).then(() => {
                                showToast('NOTE & EMAIL COPIED');
                            });
                        }
                    });

                    actions.appendChild(mailLink);
                    actions.appendChild(copyFallbackBtn);
                    cfStatus.appendChild(actions);
                }
            } finally {
                if (cfSubmitBtn) {
                    cfSubmitBtn.disabled = false;
                    cfSubmitBtn.textContent = 'Dispatch Message →';
                }
            }
        });
    }

})();
