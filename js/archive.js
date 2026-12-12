/* Continuous-Scroll Archival Portfolio Controller
   - Giant Typography Kraft Opening Cover (Auto + Click-to-Skip Upward Peel)
   - Hero Kraft Archival Envelope -> Blur Backdrop -> Envelope Left + Resume Slides Right -> Enlarges Center & Envelope Fades Out
   - GSAP ScrollTrigger Physical Upward-Peeling Kraft Chapter Covers
   - Zero Fabricated PDF / Art Page Captions
   - Pure-Icon Interactive 25-Tool Matrix (Hover / Tap to Reveal Name & Practical Usage)
   - Live DeepSeek Q&A Desk on Closing Spread + Bilingual (中 / EN) Instant Toggle
*/
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const hasGsap = typeof window.gsap !== 'undefined';
  const hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  const byId = Object.fromEntries(DATA.projects.map(p => [p.id, p]));
  let currentLang = 'zh';
  let activeToolIdx = 0;
  let aiHasChatted = false;
  let peelTriggers = [];
  let envelopeTl = null;

  function tUi(key) {
    return (DATA.ui[currentLang] && DATA.ui[currentLang][key] !== undefined)
      ? DATA.ui[currentLang][key]
      : DATA.ui.zh[key];
  }

  /* ── 1. AUDIO: CLEAN VINYL BGM PLAYER ("SUNFLOWER" — SPIDER-VERSE OST) ── */
  const btnVinylBgm = document.getElementById('btnVinylBgm');
  const bgmAudio = document.getElementById('bgmAudio');

  function playTypeClick() {}
  function playPaperFlip() {}

  function syncVinylUi() {
    const playing = Boolean(bgmAudio && !bgmAudio.paused && !bgmAudio.ended);
    if (btnVinylBgm) {
      btnVinylBgm.setAttribute('aria-pressed', String(playing));
      btnVinylBgm.setAttribute('aria-label', tUi('bgmButton'));
    }
  }

  if (bgmAudio) {
    bgmAudio.volume = 0.55;
    bgmAudio.addEventListener('play', syncVinylUi);
    bgmAudio.addEventListener('pause', syncVinylUi);
    bgmAudio.addEventListener('ended', syncVinylUi);
  }

  btnVinylBgm?.addEventListener('click', () => {
    if (!bgmAudio) return;
    if (bgmAudio.paused) {
      bgmAudio.play().then(syncVinylUi).catch(() => syncVinylUi());
    } else {
      bgmAudio.pause();
      syncVinylUi();
    }
  });

  /* Auto-pause BGM whenever any project showcase <video> starts playing */
  document.addEventListener('play', (e) => {
    if (e.target && e.target.tagName === 'VIDEO' && bgmAudio && !bgmAudio.paused) {
      bgmAudio.pause();
      syncVinylUi();
    }
  }, true);

  /* Custom Ring Cursor */
  const ringCursor = document.getElementById('ringCursor');
  if (ringCursor && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      ringCursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });
    document.addEventListener('mouseover', (e) => {
      const hit = e.target.closest('a, button, input, video, [data-card-id], [data-frame-idx], [data-plate-i], [data-tool-i]');
      ringCursor.classList.toggle('hover', Boolean(hit));
    });
  }

  /* Mobile Burger */
  const snBurger = document.getElementById('snBurger');
  const snLinks = document.getElementById('snLinks');
  snBurger?.addEventListener('click', () => snLinks?.classList.toggle('open'));
  snLinks?.addEventListener('click', (e) => {
    if (e.target.closest('a')) snLinks.classList.remove('open');
  });

  /* Shared Physical Paper-Curl Geometry Renderer (Replicates 翻页感.mp4) */
  function applyPaperCurlGeometry(containerW, containerH, sheetEl, flapEl, shadowEl, p) {
    if (!sheetEl) return;
    if (p <= 0.001) {
      sheetEl.style.clipPath = 'none';
      if (flapEl) {
        flapEl.style.opacity = '0';
        flapEl.style.height = '0px';
      }
      if (shadowEl) shadowEl.style.opacity = '0';
      return;
    }
    if (p >= 0.999) {
      sheetEl.style.clipPath = 'polygon(0px 0px, 100% 0px, 100% 0px, 0px 0px)';
      if (flapEl) flapEl.style.opacity = '0';
      if (shadowEl) shadowEl.style.opacity = '0';
      return;
    }

    /* Bottom-left lifts slightly ahead of bottom-right (~4.8deg natural hand-peel angle) */
    const lag = Math.sin(Math.pow(p, 0.82) * Math.PI) * (containerH * 0.135);
    const yL = containerH * (1 - p * 1.12);
    const yR = Math.min(containerH, yL + lag);
    const midY = (yL + yR) * 0.5;
    const angleRad = Math.atan2(yR - yL, Math.max(320, containerW));
    const angleDeg = (angleRad * 180) / Math.PI;

    const cL = Math.max(0, yL);
    const cR = Math.max(0, yR);
    sheetEl.style.clipPath = `polygon(0px 0px, 100% 0px, 100% ${cR.toFixed(1)}px, 0px ${cL.toFixed(1)}px)`;

    /* Rolled-back cylindrical paper underside flap thickness */
    const maxFlap = Math.min(215, containerH * 0.26);
    const flapH = Math.max(10, Math.sin(Math.pow(p, 0.62) * Math.PI * 0.93) * maxFlap);
    const endFade = p > 0.93 ? Math.max(0, 1 - (p - 0.93) / 0.07) : 1;
    const startFade = p < 0.025 ? p / 0.025 : 1;
    const visOp = Math.min(startFade, endFade);

    if (flapEl) {
      flapEl.style.height = `${flapH.toFixed(1)}px`;
      flapEl.style.opacity = visOp.toFixed(3);
      /* Anchor bottom of flap (transform-origin: 50% 100%) right on the diagonal fold line */
      flapEl.style.transform = `translate3d(0, ${(midY - flapH).toFixed(1)}px, 0) rotate(${angleDeg.toFixed(2)}deg)`;
    }

    if (shadowEl) {
      const shH = 38 + Math.sin(p * Math.PI) * 78;
      shadowEl.style.height = `${shH.toFixed(1)}px`;
      shadowEl.style.opacity = (visOp * 0.95).toFixed(3);
      /* Anchor top of cast shadow (transform-origin: 50% 0%) right on the diagonal fold line */
      shadowEl.style.transform = `translate3d(0, ${midY.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(2)}deg)`;
    }
  }

  /* ── 2. OPENING LARGE-TITLE SEALED KRAFT COVER (Rolled-Paper Peel on Ready or Click) ── */
  function runEnvelopeLoader() {
    const loader = document.getElementById('envelopeLoader');
    const sheetSurface = document.getElementById('loaderSheetSurface');
    const curlFlap = document.getElementById('loaderCurlFlap');
    const curlShadow = document.getElementById('loaderCurlShadow');
    const bar = document.getElementById('loaderBarFill');
    if (!loader) return;

    let dismissed = false;
    function finishOpening() {
      loader.classList.add('done');
      loader.style.display = 'none';
      if (window.location.hash) scrollToSectionId(window.location.hash, false);
      updateChapterFlips();
      if (hasST) ScrollTrigger.refresh();
    }

    function peelAway() {
      if (dismissed) return;
      dismissed = true;
      if (hasGsap && sheetSurface) {
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 1,
          duration: 1.28,
          ease: 'power2.inOut',
          onUpdate: () => {
            applyPaperCurlGeometry(
              loader.clientWidth || window.innerWidth,
              loader.clientHeight || window.innerHeight,
              sheetSurface,
              curlFlap,
              curlShadow,
              proxy.p
            );
          },
          onComplete: finishOpening
        });
      } else {
        finishOpening();
      }
    }

    loader.addEventListener('click', peelAway);

    let pct = 0;
    const timer = setInterval(() => {
      if (dismissed) {
        clearInterval(timer);
        return;
      }
      pct = Math.min(100, pct + 4);
      if (bar) bar.style.width = pct + '%';
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(peelAway, 580);
      }
    }, 105);
  }

  /* ── 3. HERO STICKERS & 3D TILT KRAFT RESUME ENVELOPE ── */
  function renderHero() {
    const isEn = currentLang === 'en';
    const hsBox = document.getElementById('heroStickers');
    if (hsBox) {
      hsBox.innerHTML = DATA.heroStickers.map(s => `
        <article class="hs-card ${s.isPrimary ? 'hs-primary-tencent' : ''}">
          <span class="hs-badge">${s.badge}</span>
          <strong class="hs-title">${isEn ? s.enTitle : s.zhTitle}</strong>
          <small class="hs-sub">${isEn ? s.enSub : s.zhSub}</small>
        </article>
      `).join('');
    }
  }

  const heroBinderWrap = document.getElementById('heroBinderWrap');
  const heroEnvelopeBtn = document.getElementById('heroEnvelopeBtn');
  if (heroBinderWrap && heroEnvelopeBtn && window.matchMedia('(pointer: fine)').matches) {
    heroBinderWrap.addEventListener('mousemove', (e) => {
      const r = heroBinderWrap.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroEnvelopeBtn.style.transform = `rotateY(${(-6 + nx * 13).toFixed(2)}deg) rotateX(${(2 - ny * 10).toFixed(2)}deg)`;
    });
    heroBinderWrap.addEventListener('mouseleave', () => {
      heroEnvelopeBtn.style.transform = 'rotateY(-6deg) rotateX(2deg)';
    });
  }

  /* ── 4. SECTION 01: TENCENT INTERNSHIP & EDUCATION RECORD + CLEAN POSITIONING ── */
  function renderOriginSection() {
    const isEn = currentLang === 'en';
    const listEl = document.getElementById('workOriginList');
    if (listEl) {
      listEl.innerHTML = DATA.workAndOrigin.map(item => {
        const org = isEn ? item.orgEn : item.orgZh;
        const role = isEn ? item.roleEn : item.roleZh;
        const period = isEn ? item.enPeriod : item.period;
        const badge = isEn ? item.badgeEn : item.badgeZh;
        const bullets = isEn ? item.bulletsEn : item.bulletsZh;
        return `
          <article class="mwp-rec ${item.isInternship ? 'is-featured' : ''}">
            <div class="mwp-rec-top">
              <span class="oval-year-pill">${period}</span>
              <strong class="mwp-org">${org}</strong>
              <span class="mwp-arrow-sm" aria-hidden="true">→</span>
              <span class="mwp-role-cell">
                <span class="mwp-role">${role}</span>
                ${badge ? `<em class="mwp-badge">${badge}</em>` : ''}
              </span>
            </div>
            ${bullets ? `<ul class="mwp-bullets">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
          </article>
        `;
      }).join('');
    }

    const powersEl = document.getElementById('corePowersGrid');
    if (powersEl) {
      powersEl.innerHTML = DATA.corePowers.map(p => `
        <article class="cp-card">
          <h4>${isEn ? p.enT : p.zhT}</h4>
          <p>${isEn ? p.enD : p.zhD}</p>
        </article>
      `).join('');
    }
  }

  /* ── 5. SECTION 02: EXAMINATION SCORE TABLE (01–10) & 10 CALM ARCHIVAL COVER CARDS ── */
  function renderScoreTableAndCards() {
    const isEn = currentLang === 'en';
    const numsTr = document.getElementById('scoreTableNums');
    const namesTr = document.getElementById('scoreTableNames');

    if (numsTr && namesTr) {
      numsTr.innerHTML = `<th class="est-head">${isEn ? 'NO.' : '题号 NO.'}</th>` +
        DATA.projects.map(p => `<th><a href="#${p.id}">${p.num}</a></th>`).join('');

      const shortZh = {
        jinling: '金陵残梦',
        longwatch: '长夜守望者',
        lico: '狸的旅行日记',
        farm: '闹鬼农场',
        moba: '玛卡薇',
        aipm: 'AI 项目管理',
        events: '无畏契约赛',
        pawnshop: '记忆当铺',
        system: '你就是系统',
        gameart: '游戏美术集'
      };
      namesTr.innerHTML = `<td class="est-head">${isEn ? 'FILE' : '项 目'}</td>` +
        DATA.projects.map(p => `<td><a href="#${p.id}">${isEn ? p.code : (shortZh[p.id] || p.title)}</a></td>`).join('');
    }

    const grid = document.getElementById('cardsGrid');
    if (grid) {
      grid.innerHTML = DATA.projects.map(p => `
        <article class="ac-card" data-card-id="${p.id}" tabindex="0" role="button" aria-label="${isEn ? p.enTitle : p.title}">
          <div class="ac-mat">
            <span class="ac-num">FILE ${p.num}</span>
            <img src="${p.coverImg}" alt="${isEn ? p.enTitle : p.title}" loading="lazy">
          </div>
          <div class="ac-info">
            <strong>${isEn ? p.enTitle.split('·')[0].trim() : p.title}</strong>
            <small>${isEn ? p.cardTagEn : p.cardTagZh}</small>
          </div>
        </article>
      `).join('');

      grid.querySelectorAll('[data-card-id]').forEach(card => {
        const openFn = () => openQuickCardModal(card.dataset.cardId);
        card.addEventListener('click', openFn);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFn();
          }
        });
      });
    }
  }

  /* ── 6. ALL 10 EXPANDED PROJECT CASE STUDIES (ZERO FABRICATED PDF / ART CAPTIONS!) ── */
  function buildContactStripHtml(proj, uid, isEn) {
    if (!proj.docStrips || !proj.docStrips.length) return '';
    return `
      <details class="doc-strip-block" data-strip-host="${uid}">
        <summary>${isEn ? 'Project Documents' : '项目文档'}</summary>
        <div class="dsb-head">
          <div class="dsb-tabs">
            ${proj.docStrips.map((s, idx) => `
              <button class="dsb-tab ${idx === 0 ? 'active' : ''}" type="button" data-st-idx="${idx}">
                ${isEn ? (s.enTitle || s.title) : s.title}
              </button>
            `).join('')}
          </div>
          <div class="dsb-nav-btns">
            <button type="button" data-st-dir="-1" aria-label="Scroll Left">‹</button>
            <button type="button" data-st-dir="1" aria-label="Scroll Right">›</button>
          </div>
        </div>
        <div class="dsb-doc-link" data-st-doc></div>
        <div class="dsb-track" data-st-track></div>
      </details>
    `;
  }

  function wireContactStrip(hostEl, proj) {
    const track = hostEl.querySelector('[data-st-track]');
    const tabs = hostEl.querySelectorAll('[data-st-idx]');
    const documentLink = hostEl.querySelector('[data-st-doc]');
    const featured = new Set(proj.gallery.map(image => image.src.split('?')[0]));

    function loadTab(idx) {
      const strip = proj.docStrips[idx];
      if (!strip || !track) return;
      tabs.forEach((b, i) => b.classList.toggle('active', i === idx));
      const remaining = strip.pages
        .map((page, index) => ({ src: page.src, index }))
        .filter(page => !featured.has(page.src.split('?')[0]));
      const count = Math.min(4, remaining.length);
      const samples = Array.from({ length: count }, (_, index) =>
        remaining[count === 1 ? 0 : Math.round(index * (remaining.length - 1) / (count - 1))]
      );
      track.innerHTML = samples.map(page => `
        <button type="button" class="dsb-frame" data-frame-idx="${page.index}">
          <img src="${page.src}" alt="${currentLang === 'en' ? 'Page preview' : '文档页览'} ${page.index + 1}" loading="lazy">
        </button>
      `).join('');
      documentLink.innerHTML = strip.pdf
        ? `<a class="archival-btn" href="${strip.pdf}" target="_blank" rel="noopener">${tUi('lbOpenPdf')}</a>`
        : '';
      track.scrollLeft = 0;

      track.querySelectorAll('[data-frame-idx]').forEach(fig => {
        fig.addEventListener('click', () => {
          const items = strip.pages.map(pg => ({ src: pg.src }));
          openLightboxGroup(items, parseInt(fig.dataset.frameIdx, 10), strip.pdf || '');
        });
      });
    }

    hostEl.addEventListener('toggle', () => {
      if (hostEl.open && !hostEl.dataset.loaded) {
        loadTab(0);
        hostEl.dataset.loaded = 'true';
      }
      scheduleChapterFlipUpdate();
    });
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        playPaperFlip();
        loadTab(parseInt(btn.dataset.stIdx, 10));
      });
    });
    hostEl.querySelectorAll('[data-st-dir]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = parseInt(btn.dataset.stDir, 10);
        track?.scrollBy({ left: dir * 480, behavior: 'smooth' });
      });
    });
  }

  function buildSingleProjectHtml(p, isEn) {
    const tags = (isEn ? p.solveCirclesEn : p.solveCirclesZh) || [];
    const steps = (isEn ? p.solveStepsEn : p.solveStepsZh) || [];
    const hls = (isEn ? p.enHighlights : p.highlights) || [];

    let mediaCardHtml = '';
    if (p.video && !p.hideTopMediaCard) {
      mediaCardHtml = `
          <div class="pcs-video-card">
            <video controls playsinline preload="none" poster="${p.poster || p.heroImg}">
              <source src="${p.video}" type="video/mp4">
            </video>
            <div class="pcs-video-cap">
              <span>▶ ${isEn ? (p.enVideoLabel || p.videoLabel) : p.videoLabel}</span>
              <span>FILE ${p.num}</span>
            </div>
          </div>
        `;
    }

    let specialHtml = '';
    if (p.eventLedger) {
      const el = p.eventLedger;
      const comms = isEn ? el.communitiesEn : el.communitiesZh;
      specialHtml += `
        <div class="pcs-event-ledger">
          <div class="pel-stats">
            ${el.stats.map(st => `
              <div class="pel-stat">
                <small>${isEn ? st.kEn : st.kZh}</small>
                <b>${st.v}</b>
                ${st.subZh ? `<span>${isEn ? st.subEn : st.subZh}</span>` : ''}
              </div>
            `).join('')}
          </div>
          <div class="pel-comms">
            <strong>${isEn ? 'Targeted Communities:' : '三大精准投放社群：'}</strong>
            ${comms.map(c => `<span>· ${c}</span>`).join('')}
          </div>
        </div>
      `;
    }
    if (p.flowSteps) {
      const fs = isEn ? p.flowSteps.en : p.flowSteps.zh;
      specialHtml += `
        <div class="pcs-flow-bar">
          ${fs.map(s => `<div class="pfb-step">${s}</div>`).join('')}
        </div>
      `;
    }

    const galleryHtml = `
      <div class="pcs-showcase">
        <h3>${isEn ? 'Selected Visuals' : '精选展板'}</h3>
        <div class="pcs-plates-grid" data-plates-for="${p.id}">
          ${p.gallery.map((image, index) => `
            <button type="button" class="pcs-plate" data-plate-i="${index}">
              <img src="${image.src}" alt="${isEn ? p.enTitle : p.title} · ${index + 1}" loading="lazy">
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const docs = new Set(p.docStrips.map(doc => doc.pdf));
    const externalLinks = (p.links || []).filter(link => !docs.has(link.href));
    const noteText = isEn ? p.enLedgerNote : p.ledgerNote;

    return `
      <section class="project-case-section" id="${p.id}">
        <div class="sec-inner">

          <div class="pcs-top-bar">
            <div class="pcs-title-wrap">
              <span class="pcs-file-num">FILE ${p.num} // ${isEn ? p.enCatLabel : p.catLabel}</span>
              <h2>${isEn ? p.enTitle.split('·')[0].trim() : p.title}</h2>
              <small>${p.enTitle}</small>
              <img class="archive-ink-icon project-ink" src="/art/marks/${p.id}.webp" alt="" aria-hidden="true" width="96" height="96">
            </div>
            <p class="pcs-meta-line">${isEn ? p.metaEn : p.metaZh}</p>
          </div>

          <!-- Clean Editorial Exam Prompt + Sharp Archival Design Reasoning (Zero Cheesy Cursive Font!) -->
          <div class="exam-problem-solution">
            <div class="eps-problem">
              <p class="eps-quote">${isEn ? p.quoteEn : p.quoteZh}</p>
              <p class="eps-prompt-text">${isEn ? p.examPromptEn : p.examPromptZh}</p>
              <div class="eps-req">${tUi('examReqLine')}</div>
            </div>

            <div class="eps-solution">
              <div class="eps-sol-head">
                <strong class="eps-sol-title">${tUi('handSolveTitle')}</strong>
                <div class="eps-sol-tags">
                  ${tags.map(c => `<span class="solve-archival-tag">${c}</span>`).join('')}
                </div>
              </div>
              <div class="eps-sol-steps">
                ${steps.map(s => `<p>${s}</p>`).join('')}
              </div>
              <div class="eps-sol-flow">${isEn ? p.solveFlowEn : p.solveFlowZh}</div>
            </div>
          </div>

          <!-- Main Narrative + Role Boundary + Playable PV Video -->
          <div class="pcs-main-grid ${mediaCardHtml ? '' : 'single-col'}">
            <div class="pcs-narrative-box">
              <p class="pcs-summary">${isEn ? p.enSummary : p.summary}</p>
              <div class="pcs-role-card">
                <b>${tUi('roleBoxTitle')}</b>
                <p>${isEn ? p.enRole : p.role}</p>
              </div>
            </div>
            ${mediaCardHtml}
          </div>

          ${hls.length ? `
            <div class="pcs-highlights-grid">
              ${hls.map((h, i) => `<div class="phg-item"><b>KEY 0${i + 1}</b><div>${h}</div></div>`).join('')}
            </div>
          ` : ''}

          ${specialHtml}
          ${galleryHtml}
          ${buildContactStripHtml(p, 'strip-' + p.id, isEn)}
          ${noteText ? `<div class="pcs-note-banner">${noteText}</div>` : ''}

          ${externalLinks.length ? `
          <div class="pcs-links-row">
            ${externalLinks.map(l => `
              <a class="archival-btn ${l.primary ? 'primary' : ''}" href="${l.href}" target="_blank" rel="noopener">
                ${isEn ? (l.enLabel || l.label) : l.label} ↗
              </a>
            `).join('')}
          </div>` : ''}
          <div class="archive-sticker reading-sticker" aria-hidden="true">
            <div class="ast-top"><b>CM • DESIGN ARCHIVE</b><span>2026</span></div>
            <div class="ast-print"><b>CYNTHIA MO</b><span>PROJECT FILE ${p.num}</span></div>
            <span class="ast-seal">A</span>
            <div class="ast-edge">PERSONAL PORTFOLIO</div>
          </div>

        </div>
      </section>
    `;
  }

  function renderAllProjectChapters() {
    const isEn = currentLang === 'en';
    const containers = {
      game: document.getElementById('chapterGameContainer'),
      pm: document.getElementById('chapterPmContainer'),
      art: document.getElementById('chapterArtContainer')
    };

    ['game', 'pm', 'art'].forEach(grp => {
      const box = containers[grp];
      if (!box) return;
      const list = DATA.projects.filter(p => p.chapterGroup === grp);
      box.innerHTML = list.map(p => buildSingleProjectHtml(p, isEn)).join('');
    });

    DATA.projects.forEach(p => {
      const stripHost = document.querySelector(`[data-strip-host="strip-${p.id}"]`);
      if (stripHost) wireContactStrip(stripHost, p);

      const platesBox = document.querySelector(`[data-plates-for="${p.id}"]`);
      if (platesBox && p.gallery) {
        const items = p.gallery.map(g => ({ src: g.src }));
        platesBox.querySelectorAll('[data-plate-i]').forEach(fig => {
          fig.addEventListener('click', () => {
            openLightboxGroup(items, parseInt(fig.dataset.plateI, 10), '');
          });
        });
      }
    });
  }

  /* ── 7. SECTION 04: COMPACT WORKFLOW TAGS + PURE-ICON 25-TOOL BOARD + PLAYER PROFILE ── */
  function selectToolStamp(idx) {
    activeToolIdx = idx;
    const t = DATA.toolsMatrix[idx];
    if (!t) return;
    document.querySelectorAll('.sib-icon-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
    const bar = document.getElementById('skillsReadoutBar');
    if (bar) {
      const cat = currentLang === 'en' ? t.catEn : t.catZh;
      const note = currentLang === 'en' ? t.noteEn : t.noteZh;
      bar.innerHTML = `
        <div class="sib-ro-head">
          <strong>${t.name}</strong>
          <em>${cat}</em>
        </div>
        <p>${note}</p>
      `;
    }
  }

  function renderSkillsAndPlayer() {
    const isEn = currentLang === 'en';
    const wfGrid = document.getElementById('wf4StepGrid');
    if (wfGrid) {
      wfGrid.innerHTML = DATA.aiWorkflow.map(w => `
        <div class="wfc-pill">
          <span class="wfc-num">${w.step}</span>
          <div class="wfc-txt">
            <strong>${isEn ? w.enT : w.zhT}</strong>
            <small>${isEn ? w.enD : w.zhD}</small>
          </div>
        </div>
      `).join('');
    }

    /* Pure-Icon Stamp Matrix — shows ONLY icons; name & usage appear on hover/tap! */
    const sGrid = document.getElementById('skillsStampGrid');
    if (sGrid) {
      sGrid.innerHTML = DATA.toolsMatrix.map((t, i) => {
        const ic = t.icon
          ? `<span class="ssb-ic-svg" style="--ic:url('/assets/img/icons/${t.icon}.svg')"></span>`
          : `<span class="ssb-ic-mono">${t.mono || '✦'}</span>`;
        const cat = isEn ? t.catEn : t.catZh;
        return `
          <button class="sib-icon-btn ${i === activeToolIdx ? 'active' : ''}" type="button" data-tool-i="${i}" aria-label="${t.name}">
            ${ic}
            <span class="sib-tooltip">${t.name} · ${cat}</span>
          </button>
        `;
      }).join('');

      sGrid.querySelectorAll('[data-tool-i]').forEach(btn => {
        const i = parseInt(btn.dataset.toolI, 10);
        btn.addEventListener('mouseenter', () => selectToolStamp(i));
        btn.addEventListener('focus', () => selectToolStamp(i));
        btn.addEventListener('click', () => {
          playTypeClick();
          selectToolStamp(i);
        });
      });
      selectToolStamp(activeToolIdx);
    }

    const pGrid = document.getElementById('playerCardsGrid');
    if (pGrid) {
      pGrid.innerHTML = DATA.playerProfile.map(c => `
        <article class="pcard-shelf">
          <div>
            <div class="pcs-shelf-head">
              <span>${c.code}</span>
              <em>${isEn ? c.badgeEn : c.badgeZh}</em>
            </div>
            <h4>${isEn ? c.titleEn : c.titleZh}</h4>
          </div>
          <div class="pcs-games-list">${isEn ? c.gamesEn : c.gamesZh}</div>
          <div class="pcs-shelf-note">${isEn ? c.noteEn : c.noteZh}</div>
        </article>
      `).join('');
    }
  }

  /* ── 8. GSAP SCROLLTRIGGER: UPWARD-PEELING KRAFT CHAPTER COVERS & REVEALS ── */
  /* ── 8. PINNED 3D BOTTOM-EDGE PAGE-FLIP CHAPTER COVERS & FULLSCREEN VIDEO GUARD ── */
  let isFullscreenActive = false;
  let preFullscreenScrollY = 0;
  let flipRafPending = false;

  function getNavHeight() {
    const navEl = document.getElementById('scrollNav');
    return navEl ? navEl.offsetHeight : 58;
  }

  function updateChapterFlips() {
    flipRafPending = false;
    if (isFullscreenActive) return;
    const navH = getNavHeight();

    document.querySelectorAll('[data-book-stage]').forEach(stage => {
      const overlay = stage.querySelector('[data-peel-overlay]');
      const sheet = stage.querySelector('[data-peel-sheet]');
      const flap = stage.querySelector('[data-peel-flap]');
      const shadow = stage.querySelector('[data-peel-shadow]');
      const spacer = stage.querySelector('[data-flip-spacer]');
      if (!overlay || !sheet || !spacer) return;

      const runway = Math.max(240, spacer.offsetHeight);
      const stageRect = stage.getBoundingClientRect();
      const elapsed = navH - stageRect.top;
      const p = Math.max(0, Math.min(1, elapsed / runway));

      if (p <= 0.001) {
        overlay.style.visibility = 'visible';
        sheet.style.pointerEvents = 'auto';
        applyPaperCurlGeometry(overlay.clientWidth, overlay.clientHeight, sheet, flap, shadow, 0);
      } else if (p >= 0.999) {
        overlay.style.visibility = 'hidden';
        sheet.style.pointerEvents = 'none';
        applyPaperCurlGeometry(overlay.clientWidth, overlay.clientHeight, sheet, flap, shadow, 1);
      } else {
        overlay.style.visibility = 'visible';
        sheet.style.pointerEvents = p < 0.08 ? 'auto' : 'none';
        applyPaperCurlGeometry(overlay.clientWidth, overlay.clientHeight, sheet, flap, shadow, p);
      }
    });
  }

  function scheduleChapterFlipUpdate() {
    if (!isFullscreenActive) {
      preFullscreenScrollY = window.scrollY;
    }
    if (!flipRafPending) {
      flipRafPending = true;
      requestAnimationFrame(updateChapterFlips);
    }
  }

  window.addEventListener('scroll', scheduleChapterFlipUpdate, { passive: true });
  window.addEventListener('resize', () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    scheduleChapterFlipUpdate();
  }, { passive: true });

  /* Guard against layout/scroll scramble when entering & exiting HTML5 <video> fullscreen */
  function onFullscreenTransition() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      isFullscreenActive = true;
    } else {
      const targetY = preFullscreenScrollY;
      isFullscreenActive = false;
      const restore = () => {
        window.scrollTo({ top: targetY, behavior: 'instant' });
        updateChapterFlips();
        if (hasST) ScrollTrigger.refresh();
      };
      restore();
      requestAnimationFrame(restore);
      setTimeout(restore, 90);
      setTimeout(restore, 260);
    }
  }
  document.addEventListener('fullscreenchange', onFullscreenTransition);
  document.addEventListener('webkitfullscreenchange', onFullscreenTransition);

  /* Smart anchor jump: automatically scrolls past the 3D cover-flip runway so target section opens directly */
  function scrollToSectionId(rawId, smooth = true) {
    const id = (rawId || '').replace(/^#/, '');
    if (!id) return false;
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'instant' });
      return true;
    }
    const el = document.getElementById(id);
    if (!el) return false;
    const navH = getNavHeight();
    const stage = el.closest('[data-book-stage]');
    if (stage) {
      const body = stage.querySelector('.chapter-sticky-body');
      const spacer = stage.querySelector('[data-flip-spacer]');
      const runway = spacer ? spacer.offsetHeight : 0;
      const stageDocTop = stage.getBoundingClientRect().top + window.scrollY;
      const offsetInBody = body ? (el.getBoundingClientRect().top - body.getBoundingClientRect().top) : 0;
      const targetY = Math.max(0, stageDocTop - navH + runway + offsetInBody);
      window.scrollTo({ top: targetY, behavior: smooth ? 'smooth' : 'instant' });
    } else {
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navH);
      window.scrollTo({ top: targetY, behavior: smooth ? 'smooth' : 'instant' });
    }
    return true;
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href && href.length > 1) {
      if (scrollToSectionId(href.slice(1), true)) {
        e.preventDefault();
      }
    } else if (href === '#top') {
      e.preventDefault();
      scrollToSectionId('top', true);
    }
  });

  function initScrollAnimations() {
    updateChapterFlips();
    if (!hasST) return;
    if (hasST && ScrollTrigger.config) {
      ScrollTrigger.config({ autoRefreshEvents: 'DOMContentLoaded,load,visibilitychange' });
    }
    peelTriggers.forEach(t => t.kill());
    peelTriggers = [];

    document.querySelectorAll('.reveal-up').forEach(el => {
      const tw = gsap.fromTo(el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.52,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true }
        }
      );
      if (tw.scrollTrigger) peelTriggers.push(tw.scrollTrigger);
    });

    ScrollTrigger.refresh();
  }

  /* ── 9. MODALS: KRAFT ENVELOPE SLIDE-OUT SINGLE RESUME, 3D CARD FLIP & LIGHTBOX ── */
  const dossierModal = document.getElementById('dossierModal');
  const remEnvelope = document.getElementById('remEnvelope');
  const remResumeSheet = document.getElementById('remResumeSheet');
  const remTopbar = document.getElementById('remTopbar');

  const cardQuickModal = document.getElementById('cardQuickModal');
  const cardQuickSheet = document.getElementById('cardQuickSheet');
  const cardQuickBody = document.getElementById('cardQuickBody');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCounter = document.getElementById('lbCounter');
  const lbPdfLink = document.getElementById('lbPdfLink');

  let lbGroup = [];
  let lbIndex = 0;

  function closeAllModals() {
    if (envelopeTl) {
      envelopeTl.kill();
      envelopeTl = null;
    }
    cardQuickBody?.querySelector('video')?.pause();
    dossierModal?.classList.remove('open');
    cardQuickModal?.classList.remove('open');
    lb?.classList.remove('open');
  }

  /* Exact Choreography:
     1) Blurred backdrop opens
     2) Kraft Envelope shifts left while Comprehensive Resume slides out right
     3) Resume centers & scales up large onto screen while Left Kraft Envelope fades away
  */
  function openResumeEnvelope() {
    playPaperFlip();
    closeAllModals();
    if (!dossierModal) return;
    dossierModal.classList.add('open');

    if (hasGsap && remEnvelope && remResumeSheet) {
      gsap.set(remEnvelope, { x: 0, scale: 0.96, opacity: 1, display: 'flex' });
      gsap.set(remResumeSheet, { x: -18, scale: 0.62, opacity: 1 });
      if (remTopbar) gsap.set(remTopbar, { opacity: 0, y: -10 });

      envelopeTl = gsap.timeline();
      // Step 1: Envelope moves left, single Resume sheet slides out right
      envelopeTl
        .to(remEnvelope, { x: -225, duration: 0.54, ease: 'power2.out' }, 0)
        .to(remResumeSheet, { x: 165, scale: 0.72, duration: 0.54, ease: 'power2.out' }, 0)
      // Step 2: Left Envelope fades away while Resume centers and enlarges full-screen
        .to(remEnvelope, {
          x: -360,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.inOut',
          onComplete: () => { remEnvelope.style.display = 'none'; }
        }, 0.54)
        .to(remResumeSheet, {
          x: 0,
          scale: 1,
          duration: 0.56,
          ease: 'power3.inOut'
        }, 0.54);

      if (remTopbar) {
        envelopeTl.to(remTopbar, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.82);
      }
    }
  }

  document.querySelectorAll('[data-open-dossier]').forEach(btn => {
    btn.addEventListener('click', openResumeEnvelope);
  });
  document.getElementById('btnCloseDossier')?.addEventListener('click', closeAllModals);
  dossierModal?.addEventListener('click', (e) => {
    if (e.target === dossierModal || e.target.id === 'remStage') closeAllModals();
  });

  function openQuickCardModal(id) {
    const p = byId[id];
    if (!p || !cardQuickModal || !cardQuickBody) return;
    playPaperFlip();
    const isEn = currentLang === 'en';
    const mediaHtml = p.video
      ? `<video controls playsinline preload="metadata" poster="${p.poster || p.heroImg}"><source src="${p.video}" type="video/mp4"></video>`
      : `<img src="${p.heroImg}" alt="${p.title}">`;

    cardQuickBody.innerHTML = `
      <span class="cqm-kicker">FILE ${p.num} // ${isEn ? p.enCatLabel : p.catLabel}</span>
      <h3 class="cqm-title">${isEn ? p.enTitle.split('·')[0].trim() : p.title}</h3>
      <p class="cqm-desc">${isEn ? p.enSummary : p.summary}</p>
      <div class="pcs-role-card" style="margin-bottom:14px">
        <b>${tUi('roleBoxTitle')}</b>
        <p>${isEn ? p.enRole : p.role}</p>
      </div>
      <div class="cqm-media">${mediaHtml}</div>
      <div class="pcs-links-row">
        <button class="archival-btn primary" type="button" id="cqmJumpFull">${tUi('cardModalJump')}</button>
        ${(p.links || []).slice(0, 2).map(l => `
          <a class="archival-btn" href="${l.href}" target="_blank" rel="noopener">${isEn ? (l.enLabel || l.label) : l.label} ↗</a>
        `).join('')}
      </div>
    `;

    cardQuickModal.classList.add('open');
    if (hasGsap && cardQuickSheet) {
      gsap.fromTo(cardQuickSheet,
        { rotationY: -80, scale: 0.88, opacity: 0 },
        { rotationY: 0, scale: 1, opacity: 1, duration: 0.46, ease: 'power3.out' }
      );
    }

    document.getElementById('cqmJumpFull')?.addEventListener('click', () => {
      closeAllModals();
      scrollToSectionId(id, true);
    });
  }
  document.getElementById('btnCloseCardModal')?.addEventListener('click', closeAllModals);
  cardQuickModal?.addEventListener('click', (e) => { if (e.target === cardQuickModal) closeAllModals(); });

  function updateLightboxFrame() {
    if (!lbGroup.length || !lbImg) return;
    const item = lbGroup[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = `Page ${lbIndex + 1}`;
    const c = lbIndex + 1 < 10 ? '0' + (lbIndex + 1) : '' + (lbIndex + 1);
    const tot = lbGroup.length < 10 ? '0' + lbGroup.length : '' + lbGroup.length;
    if (lbCounter) lbCounter.textContent = `[ ${c} / ${tot} ]`;
  }

  function openLightboxGroup(items, startIdx, pdfUrl) {
    if (!lb || !items || !items.length) return;
    playTypeClick();
    lbGroup = items;
    lbIndex = Math.max(0, Math.min(startIdx || 0, items.length - 1));
    if (lbPdfLink) {
      if (pdfUrl) {
        lbPdfLink.href = pdfUrl;
        lbPdfLink.hidden = false;
      } else {
        lbPdfLink.hidden = true;
      }
    }
    updateLightboxFrame();
    lb.classList.add('open');
  }

  function stepLightbox(d) {
    if (!lb || !lb.classList.contains('open') || lbGroup.length <= 1) return;
    playTypeClick();
    lbIndex = (lbIndex + d + lbGroup.length) % lbGroup.length;
    updateLightboxFrame();
  }

  document.getElementById('lbPrev')?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  document.getElementById('lbNext')?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  document.getElementById('lbClose')?.addEventListener('click', () => lb?.classList.remove('open'));
  lb?.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });

  document.addEventListener('keydown', (e) => {
    if (lb && lb.classList.contains('open')) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); return; }
    }
    if (e.key === 'Escape') closeAllModals();
  });

  /* ── 10. CLOSING SPREAD PROMINENT AI QUERY DESK (DeepSeek + Updated Local KB) ── */
  const aiLog = document.getElementById('aiChatLog');
  const aiForm = document.getElementById('aiChatForm');
  const aiInput = document.getElementById('aiChatInput');
  const aiSubmitBtn = document.getElementById('aiSubmitBtn');

  function findLocalKbMatch(q) {
    for (const item of DATA.aiKb) {
      if (item.k.test(q)) return item[currentLang] || item.zh;
    }
    return null;
  }

  function matchLocalKb(q) {
    return findLocalKbMatch(q) || (DATA.aiFallback[currentLang] || DATA.aiFallback.zh);
  }

  function typewriteMsg(el, text) {
    el.textContent = '';
    let i = 0;
    const iv = setInterval(() => {
      i += 2;
      el.textContent = text.slice(0, i);
      if (aiLog) aiLog.scrollTop = aiLog.scrollHeight;
      if (i >= text.length) clearInterval(iv);
    }, 14);
  }

  async function askAi(q) {
    const clean = (q || '').trim();
    if (!clean || !aiLog) return;
    aiHasChatted = true;

    const u = document.createElement('div');
    u.className = 'acs-msg user';
    u.textContent = clean;
    aiLog.appendChild(u);

    const a = document.createElement('div');
    a.className = 'acs-msg';
    a.textContent = currentLang === 'en' ? 'Searching archive…' : '正在检索档案库…';
    aiLog.appendChild(a);
    aiLog.scrollTop = aiLog.scrollHeight;

    if (aiSubmitBtn) aiSubmitBtn.disabled = true;

    /* Always check up-to-date 2026.12 local KB first so answers reflect latest Tencent internship & works */
    let finalAnswer = findLocalKbMatch(clean) || '';

    if (!finalAnswer) {
      const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
      const endpoint = isLocal ? '/api/ask' : DATA.aiProxyUrl;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 9000);
        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: clean, lang: currentLang }),
          signal: ctrl.signal
        });
        clearTimeout(timer);
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.answer && !json.fallback) {
            finalAnswer = json.answer
              .replace(/光核共创营课题[一二三四五六七八九十]+/g, '独立代表作')
              .replace(/[（(]?三份课题[^）)]*[）)]?/g, '')
              .replace(/独立剪辑/g, '协作剪辑');
          }
        }
      } catch (e) {}
    }

    if (!finalAnswer) finalAnswer = matchLocalKb(clean);
    typewriteMsg(a, finalAnswer);
    if (aiSubmitBtn) aiSubmitBtn.disabled = false;
  }

  function renderAiQuickChips() {
    const box = document.getElementById('aiQuickChips');
    const chips = tUi('aiQuick') || [];
    if (box && Array.isArray(chips)) {
      box.innerHTML = chips.map(c => `<button class="acs-chip" type="button">${c}</button>`).join('');
      box.querySelectorAll('.acs-chip').forEach(b => b.addEventListener('click', () => askAi(b.textContent)));
    }
    const welcome = document.getElementById('aiWelcomeMsg');
    if (welcome && !aiHasChatted) welcome.textContent = tUi('aiWelcome');
  }

  aiForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = aiInput.value.trim();
    if (!q) return;
    aiInput.value = '';
    askAi(q);
  });

  /* Back Cover Email Click-to-Copy */
  document.getElementById('btnCopyEmailTape')?.addEventListener('click', () => {
    const hint = document.getElementById('copyEmailHint');
    if (navigator.clipboard) {
      navigator.clipboard.writeText('2062491054@qq.com').then(() => {
        playTypeClick();
        if (hint) {
          hint.textContent = tUi('contactCopied');
          setTimeout(() => { hint.textContent = tUi('contactCopyHint'); }, 1800);
        }
      });
    }
  });

  /* ── 11. INSTANT BILINGUAL (中 / EN) SWITCHER ── */
  function applyLanguage(lang, sound = false) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    if (sound) playPaperFlip();
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

    document.querySelectorAll('[data-lang-ind]').forEach(el => {
      el.classList.toggle('active', el.dataset.langInd === currentLang);
    });
    document.querySelectorAll('[data-ui]').forEach(el => {
      const v = tUi(el.dataset.ui);
      if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-ui-html]').forEach(el => {
      const v = tUi(el.dataset.uiHtml);
      if (typeof v === 'string') el.innerHTML = v;
    });

    if (aiInput) aiInput.placeholder = tUi('aiPlaceholder');
    syncVinylUi();
    renderHero();
    renderOriginSection();
    renderScoreTableAndCards();
    renderAllProjectChapters();
    renderSkillsAndPlayer();
    renderAiQuickChips();

    updateChapterFlips();
    if (hasST) setTimeout(() => { updateChapterFlips(); ScrollTrigger.refresh(); }, 60);
  }

  document.getElementById('btnLangToggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh', true);
  });

  /* ── BOOTSTRAP ── */
  applyLanguage('zh', false);
  initScrollAnimations();
  runEnvelopeLoader();
})();
