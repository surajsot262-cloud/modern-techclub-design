/* =====================================================================
   KODE — MODERN TECH COLLECTIVE
   Interactive Parallax · Foreground Sway · Particles · Bento Switcher
===================================================================== */

(() => {
  'use strict';

  /* ---------- 1. Custom Magnetic Cursor ---------- */
  const ring = document.getElementById('cursorRing');
  const dot = document.getElementById('cursorDot');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }
  }, { passive: true });

  const hoverSelectors = 'a, button, .bento-card, .track-card, input, select';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSelectors)) ring?.classList.add('is-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSelectors)) ring?.classList.remove('is-hover');
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ---------- 2. Ambient Rising Ember / Data Spark Particles ---------- */
  const pCanvas = document.getElementById('particleCanvas');
  const pCtx = pCanvas ? pCanvas.getContext('2d') : null;
  let particles = [];

  function resizeParticleCanvas() {
    if (!pCanvas || !pCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    pCanvas.width = Math.floor(window.innerWidth * dpr);
    pCanvas.height = Math.floor(window.innerHeight * dpr);
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas);

  function initParticles() {
    const count = Math.min(68, Math.floor(window.innerWidth / 22));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.9 + 0.5,
      vy: -(Math.random() * 0.45 + 0.14),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
      isCrimson: Math.random() < 0.38
    }));
  }
  initParticles();

  function renderParticles(time) {
    if (!pCtx || !pCanvas) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    pCtx.clearRect(0, 0, vw, vh);

    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(time * 0.001 + p.phase) * 0.15;

      if (p.y < -10) {
        p.y = vh + 10;
        p.x = Math.random() * vw;
      }
      if (p.x < -10) p.x = vw + 10;
      if (p.x > vw + 10) p.x = -10;

      const twinkle = 0.6 + 0.4 * Math.sin(time * 0.002 + p.phase);
      const a = p.alpha * twinkle;

      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      if (p.isCrimson) {
        pCtx.fillStyle = `rgba(230, 57, 70, ${a})`;
        pCtx.shadowColor = 'rgba(230, 57, 70, 0.85)';
      } else {
        pCtx.fillStyle = `rgba(245, 208, 169, ${a * 0.85})`;
        pCtx.shadowColor = 'rgba(245, 185, 113, 0.6)';
      }
      pCtx.shadowBlur = p.r * 5;
      pCtx.fill();
    }
    pCtx.shadowBlur = 0;
    requestAnimationFrame(renderParticles);
  }
  requestAnimationFrame(renderParticles);

  /* ---------- 3. Animated Foreground Swaying Ridge Blades ---------- */
  const gCanvas = document.getElementById('grassCanvas');
  const gCtx = gCanvas ? gCanvas.getContext('2d') : null;
  let blades = [];

  function initGrass() {
    if (!gCanvas || !gCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const gw = window.innerWidth;
    const gh = Math.floor(window.innerHeight * 0.55);
    gCanvas.width = Math.floor(gw * dpr);
    gCanvas.height = Math.floor(gh * dpr);
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const total = Math.min(320, Math.floor(gw / 4.5));
    blades = [];

    for (let i = 0; i < total; i++) {
      const t = i / total;
      // Match SVG mound contour roughly so blades sit organically along the crest
      const ridgeY =
        gh * (0.68 - Math.sin(t * Math.PI * 1.15) * 0.16 - Math.exp(-Math.pow((t - 0.36) / 0.15, 2)) * 0.2);
      blades.push({
        x: t * gw + (Math.random() - 0.5) * 14,
        y: ridgeY + (Math.random() - 0.3) * 28,
        h: Math.random() * 44 + 18,
        lean: (Math.random() - 0.5) * 12,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0014 + 0.0008,
        crimsonTip: Math.random() < 0.08
      });
    }
  }
  initGrass();
  window.addEventListener('resize', initGrass);

  function renderGrass(time) {
    if (!gCtx || !gCanvas) return;
    gCtx.clearRect(0, 0, window.innerWidth, Math.floor(window.innerHeight * 0.55));

    for (const b of blades) {
      const sway = Math.sin(time * b.speed + b.phase) * 9;
      gCtx.beginPath();
      gCtx.moveTo(b.x, b.y + 8);
      gCtx.quadraticCurveTo(
        b.x + b.lean * 0.5 + sway * 0.4,
        b.y - b.h * 0.55,
        b.x + b.lean + sway,
        b.y - b.h
      );
      gCtx.lineWidth = 1.45;
      gCtx.strokeStyle = b.crimsonTip
        ? 'rgba(230, 57, 70, 0.52)'
        : 'rgba(130, 155, 118, 0.26)';
      gCtx.stroke();
    }
    requestAnimationFrame(renderGrass);
  }
  requestAnimationFrame(renderGrass);

  /* ---------- 4. Scroll-Driven 3D Parallax + Mouse Tilt ---------- */
  const heroSection = document.getElementById('hero');
  const parallaxLayers = Array.from(document.querySelectorAll('.parallax-layer'));
  const wmChars = Array.from(document.querySelectorAll('.wm-char'));
  const siteNav = document.getElementById('siteNav');
  const quickDock = document.getElementById('quickDock');
  const manifestoImg = document.querySelector('.manifesto-bg-img');
  const tracksImg = document.querySelector('.tracks-bg-img');

  let targetMX = 0;
  let targetMY = 0;
  let smoothMX = 0;
  let smoothMY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function updateParallax() {
    smoothMX += (targetMX - smoothMX) * 0.06;
    smoothMY += (targetMY - smoothMY) * 0.06;

    const sy = window.scrollY;
    if (siteNav) {
      siteNav.classList.toggle('scrolled', sy > 50);
    }
    if (quickDock) {
      quickDock.classList.toggle('is-visible', sy > window.innerHeight * 0.65);
    }

    if (heroSection) {
      const heroMax = heroSection.offsetHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, sy / Math.max(1, heroMax)));

      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || '0.2');
        const moveX = -smoothMX * depth * 28;
        const moveY = -smoothMY * depth * 18 - p * depth * 220;
        const scale = 1 + p * depth * 0.14;
        layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`;
      });

      // Subtle parting & fading of the giant "TECH" letters as user scrolls deeper
      wmChars.forEach((ch, idx) => {
        const centerOffset = idx - 1.5;
        const spreadX = centerOffset * p * 75;
        const dropY = p * -38;
        ch.style.opacity = String(Math.max(0.35, 1 - p * 0.58));
        ch.style.transform = `translate3d(${spreadX}px, ${dropY}px, 0)`;
      });
    }

    // Subtle parallax on section backgrounds
    if (manifestoImg) {
      const r = manifestoImg.parentElement.getBoundingClientRect();
      manifestoImg.style.transform = `translateY(${(r.top * -0.1).toFixed(1)}px)`;
    }
    if (tracksImg) {
      const r = tracksImg.parentElement.getBoundingClientRect();
      tracksImg.style.transform = `translateY(${(r.top * -0.09).toFixed(1)}px)`;
    }

    requestAnimationFrame(updateParallax);
  }
  requestAnimationFrame(updateParallax);

  /* ---------- 5. Reveal on Scroll & Active Nav Highlighting ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealIO.observe(el));

  const sections = ['manifesto', 'labs', 'tracks', 'hub', 'afterglow'];
  const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
  const chBtns = document.querySelectorAll('.ch-btn');

  const secIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === id));
          const chIndex = sections.indexOf(id);
          if (chIndex >= 0) {
            chBtns.forEach((btn, i) => btn.classList.toggle('active', i === chIndex));
          }
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) secIO.observe(el);
  });

  /* ---------- 6. Animated Metric Counters ---------- */
  const metricNums = document.querySelectorAll('.metric-num');
  const metricIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target || '0', 10);
        const pad = parseInt(el.dataset.pad || '2', 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.round(target * eased);
          el.textContent = String(value).padStart(pad, '0') + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        metricIO.unobserve(el);
      });
    },
    { threshold: 0.45 }
  );
  metricNums.forEach((el) => metricIO.observe(el));

  /* ---------- 7. Interactive Bento Lab Switcher ---------- */
  const labData = [
    {
      img: 'assets/showcase_main.jpg',
      badge: 'FLAGSHIP LAB',
      kicker: 'AI & SPATIAL WEB',
      title: 'NEURAL COURT',
      desc: 'Autonomous agents, real-time shaders, and spatial UI experiments engineered under one roof.',
      location: 'THE MAIN COURT'
    },
    {
      img: 'assets/showcase_hardware.jpg',
      badge: 'HARDWARE BAY',
      kicker: 'EMBEDDED & ROBOTICS',
      title: 'QUANTUM CORE',
      desc: 'Custom PCBs, sensor fusion rigs, and autonomous micro-rovers built inside the midnight fabrication lab.',
      location: 'FABRICATION LEVEL 02'
    },
    {
      img: 'assets/hero_bg.jpg',
      badge: 'DEFENSE WING',
      kicker: 'ZERO-TRUST & CTF',
      title: 'MIRROR POOL',
      desc: 'Live offensive/defensive sandboxes, cryptographic puzzles, and weekly red-team simulations.',
      location: 'THE VAULT SECTOR'
    }
  ];

  let activeLab = 0;
  const spotImg = document.getElementById('spotlightImg');
  const spotBadge = document.getElementById('spotlightBadge');
  const spotKicker = document.getElementById('spotlightKicker');
  const spotTitle = document.getElementById('spotlightTitle');
  const spotDesc = document.getElementById('spotlightDesc');
  const labCounter = document.getElementById('labCounter');
  const labLocation = document.getElementById('labLocationLabel');
  const labDots = document.querySelectorAll('#labDots span');

  function setLab(index) {
    activeLab = (index + labData.length) % labData.length;
    const item = labData[activeLab];
    if (spotImg) {
      spotImg.style.opacity = '0.25';
      setTimeout(() => {
        spotImg.src = item.img;
        spotImg.style.opacity = '1';
      }, 180);
    }
    if (spotBadge) spotBadge.textContent = item.badge;
    if (spotKicker) spotKicker.textContent = item.kicker;
    if (spotTitle) spotTitle.textContent = item.title;
    if (spotDesc) spotDesc.textContent = item.desc;
    if (labCounter) labCounter.textContent = `0${activeLab + 1} / 0${labData.length}`;
    if (labLocation) labLocation.textContent = item.location;
    labDots.forEach((d, i) => d.classList.toggle('active', i === activeLab));
  }

  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.dataset.lab || '0', 10);
      setLab(idx);
    });
  });
  document.getElementById('prevLabBtn')?.addEventListener('click', () => setLab(activeLab - 1));
  document.getElementById('nextLabBtn')?.addEventListener('click', () => setLab(activeLab + 1));

  /* ---------- 8. Modals (Application, Showreel, Help & Share Idea) ---------- */
  const applyModal = document.getElementById('applyModal');
  const reelModal = document.getElementById('reelModal');
  const helpModal = document.getElementById('helpModal');
  const ideaModal = document.getElementById('ideaModal');
  const applyForm = document.getElementById('applyForm');
  const formSuccess = document.getElementById('formSuccess');

  function openModal(modal) {
    modal?.classList.add('is-open');
    modal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(modal) {
    modal?.classList.remove('is-open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.openModal);
      openModal(target);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      closeModal(target);
    });
  });

  document.getElementById('openApplyBtn')?.addEventListener('click', () => {
    if (applyForm) applyForm.hidden = false;
    if (formSuccess) formSuccess.hidden = true;
    openModal(applyModal);
  });
  document.getElementById('closeModalBtn')?.addEventListener('click', () => closeModal(applyModal));
  document.getElementById('openReelBtn')?.addEventListener('click', () => openModal(reelModal));
  document.getElementById('closeReelBtn')?.addEventListener('click', () => closeModal(reelModal));

  [applyModal, reelModal, helpModal, ideaModal].forEach((m) => {
    m?.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [applyModal, reelModal, helpModal, ideaModal].forEach(closeModal);
    }
  });

  applyForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    applyForm.hidden = true;
    if (formSuccess) formSuccess.hidden = false;
  });

  /* ---------- 8B. PW IOI Tech Club Interest Form + Help/Idea Community Board ---------- */
  const INTEREST_KEY = 'pwioi_techclub_interests_v1';
  const POSTS_KEY = 'pwioi_techclub_posts_v1';

  const defaultPosts = [
    {
      id: 'seed-1',
      type: 'IDEA',
      domain: 'AI & ML',
      title: 'Campus Doubt-Solver RAG Assistant',
      details: 'An internal AI tutor indexed on PW IOI lecture notes, lab sheets, and past hackathon codebases for instant revision.',
      author: 'Aarav S.',
      link: '',
      votes: 14,
      voted: false,
      time: '2h ago'
    },
    {
      id: 'seed-2',
      type: 'HELP',
      domain: 'Web Development',
      title: 'WebSocket state sync glitch on React whiteboard',
      details: 'Building a collaborative coding canvas with Socket.io + Next.js. Cursors duplicate after reconnect—need a quick pair-debug!',
      author: 'Meera K.',
      link: '',
      votes: 8,
      voted: false,
      time: '5h ago'
    },
    {
      id: 'seed-3',
      type: 'IDEA',
      domain: 'Cloud Computing',
      title: 'One-Click Student Deploy Sandbox',
      details: 'Lightweight Docker + GitHub Actions template so first-year teams can ship APIs with HTTPS and monitoring in under 3 minutes.',
      author: 'Rohan D.',
      link: '',
      votes: 11,
      voted: false,
      time: '1d ago'
    },
    {
      id: 'seed-4',
      type: 'HELP',
      domain: 'Cyber Security',
      title: 'Setting up safe JWT rotation for our CTF portal',
      details: 'Looking for someone experienced in refresh-token security and rate limiting to review our auth middleware before demo day.',
      author: 'Ananya P.',
      link: '',
      votes: 6,
      voted: false,
      time: '1d ago'
    }
  ];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { /* ignore quota errors */ }
  }

  let interests = loadJson(INTEREST_KEY, [
    { name: 'Siddharth', email: 'siddharth@pwioi.com', interest: 'AI & ML' },
    { name: 'Priya', email: 'priya@pwioi.com', interest: 'Web Development' },
    { name: 'Karan', email: 'karan@pwioi.com', interest: 'Cloud Computing' }
  ]);
  let posts = loadJson(POSTS_KEY, defaultPosts);
  let activeFilter = 'ALL';

  const interestForm = document.getElementById('interestForm');
  const interestCountText = document.getElementById('interestCountText');
  const boardFeed = document.getElementById('boardFeed');
  const boardCount = document.getElementById('boardCount');

  function updateInterestStatus(msg) {
    if (!interestCountText) return;
    interestCountText.textContent = msg || `${interests.length} students registered their domain interest`;
  }
  updateInterestStatus();

  interestForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(interestForm);
    const entry = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      interest: String(fd.get('interest') || 'Web Development')
    };
    if (!entry.name || !entry.email) return;
    interests.unshift(entry);
    saveJson(INTEREST_KEY, interests);
    interestForm.reset();
    updateInterestStatus(`Saved! Welcome ${entry.name} (${entry.interest}) · ${interests.length} total`);
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderBoard() {
    if (!boardFeed) return;
    const filtered = posts.filter((p) => {
      if (activeFilter === 'ALL') return true;
      if (activeFilter === 'IDEA' || activeFilter === 'HELP') return p.type === activeFilter;
      return p.domain === activeFilter;
    });

    if (boardCount) {
      boardCount.textContent = `${String(filtered.length).padStart(2, '0')} POST${filtered.length === 1 ? '' : 'S'}`;
    }

    if (filtered.length === 0) {
      boardFeed.innerHTML = `<div class="board-empty">NO POSTS IN THIS FILTER YET &mdash; BE THE FIRST TO SHARE.</div>`;
      return;
    }

    boardFeed.innerHTML = filtered
      .map((item) => {
        const isIdea = item.type === 'IDEA';
        const linkHtml = item.link
          ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener">View link &rarr;</a>`
          : `<span>${escapeHtml(item.time || 'Just now')}</span>`;
        return `
          <article class="board-item">
            <div class="board-item-top">
              <div class="item-badges">
                <span class="type-pill ${isIdea ? 'idea' : 'help'}">${isIdea ? 'IDEA' : 'HELP NEEDED'}</span>
                <span class="domain-pill">${escapeHtml(item.domain)}</span>
              </div>
              <button type="button" class="upvote-btn ${item.voted ? 'is-voted' : ''}" data-vote-id="${escapeHtml(item.id)}">
                <span>&#9650;</span>
                <span>${item.votes}</span>
              </button>
            </div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.details)}</p>
            <div class="board-item-foot">
              <span>by ${escapeHtml(item.author)}</span>
              ${linkHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }
  renderBoard();

  boardFeed?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-vote-id]');
    if (!btn) return;
    const id = btn.dataset.voteId;
    const post = posts.find((p) => p.id === id);
    if (!post) return;
    post.voted = !post.voted;
    post.votes += post.voted ? 1 : -1;
    saveJson(POSTS_KEY, posts);
    renderBoard();
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter || 'ALL';
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderBoard();
    });
  });

  // Clicking a domain card in #tracks scrolls straight to the filtered Hub feed
  document.querySelectorAll('.track-card[data-domain-filter]').forEach((card) => {
    card.addEventListener('click', () => {
      const domain = card.dataset.domainFilter;
      activeFilter = domain;
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c.dataset.filter === domain));
      renderBoard();
      document.getElementById('hub')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  function addPostFromForm(form, type, modalToClose) {
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const newPost = {
        id: `post-${Date.now()}`,
        type,
        domain: String(fd.get('domain') || 'Web Development'),
        title: String(fd.get('title') || '').trim(),
        details: String(fd.get('details') || '').trim(),
        author: String(fd.get('author') || 'Student').trim(),
        link: String(fd.get('link') || '').trim(),
        votes: 1,
        voted: true,
        time: 'Just now'
      };
      if (!newPost.title || !newPost.details) return;
      posts.unshift(newPost);
      saveJson(POSTS_KEY, posts);
      form.reset();
      closeModal(modalToClose);
      activeFilter = 'ALL';
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c.dataset.filter === 'ALL'));
      renderBoard();
      document.getElementById('hub')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  addPostFromForm(document.getElementById('helpForm'), 'HELP', helpModal);
  addPostFromForm(document.getElementById('ideaForm'), 'IDEA', ideaModal);

  /* ---------- 9. Subtle Web Audio Ambient Drone Toggle ---------- */
  const audioBtn = document.getElementById('audioToggle');
  let audioCtx = null;
  let gainNode = null;
  let isPlaying = false;

  audioBtn?.addEventListener('click', () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      gainNode = audioCtx.createGain();

      osc1.type = 'sine';
      osc1.frequency.value = 55; // Deep A1 ambient sub
      osc2.type = 'triangle';
      osc2.frequency.value = 110.4; // Subtle detuned harmonic

      filter.type = 'lowpass';
      filter.frequency.value = 240;

      gainNode.gain.value = 0.0;
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc1.start();
      osc2.start();
    }

    if (audioCtx.state === 'suspended') audioCtx.resume();
    isPlaying = !isPlaying;
    audioBtn.classList.toggle('is-playing', isPlaying);
    const now = audioCtx.currentTime;
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.linearRampToValueAtTime(isPlaying ? 0.075 : 0, now + 0.6);
  });
})();
