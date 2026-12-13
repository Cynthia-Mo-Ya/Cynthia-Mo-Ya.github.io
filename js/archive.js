/* Continuous-Scroll Archival Portfolio Controller
   - Giant Typography Kraft Opening Cover (Auto + Click-to-Skip Upward Peel)
   - Hero Kraft Archival Envelope -> Blur Backdrop -> Envelope Left + Resume Slides Right -> Enlarges Center & Envelope Fades Out
   - GSAP ScrollTrigger Physical Upward-Peeling Kraft Chapter Covers
   - Zero Fabricated PDF / Art Page Captions
   - Pure-Icon Interactive Tool Matrix (Hover / Tap to Reveal Name & Practical Usage)
   - Local archive Q&A Desk on Closing Spread + Bilingual (中 / EN) Instant Toggle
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

  const asset = window.archiveAsset || (url => url);
  const tr = (zh,en) => currentLang==='en' ? en : zh;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function playTypeClick() {}
  function playPaperFlip() {}
  document.addEventListener('play',event => {
    if (event.target.tagName==='VIDEO') document.querySelectorAll('video').forEach(v=>{if(v!==event.target && !v.paused)v.pause()});
  },true);

  /* Keep the cursor light while reading. Scrolling can synthesize enter/leave
     events, so only a deliberate mouse move can arm a drawing. */
  const ringCursor = document.getElementById('ringCursor');
  // Decorative ink is confined to short labels, title lettering and small drawings.
  const accentTargets = [
    '.ht-en > span', '.ht-zh', '.hs-card', '.mwp-zh-title h2', '.mwp-org', '.oval-year-pill',
    '.eih-title', '.chapter-title h2', '.pcs-title-wrap h2', '.pcs-file-num', '.solve-archival-tag',
    '.pcs-role-card b', '.ability-heading h2', '.cp-card h4', '.identity-copy h2',
    '.esh-title-row h2', '.ppb-title', '.pcard-shelf h4', '.pcs-shelf-head em',
    '.kbs-thankyou-word', '.acs-phone-stamp'
  ].join(',');
  const inkTargets = [
    '.hero-envelope-wrap', '.identity-file', '.contact-slip', '.ac-card',
    '.exam-score-table a', '.dsb-frame', '.dsb-tab', '.dsb-nav-btns button',
    '.pcs-video-card', '.sib-icon-btn', '.archival-btn', '.acs-chip', '.acs-form button',
    '.answer-copy', '.copy-study', '.trip-reset', '.next-point', '.peel-next',
    '.hero-scroll-cue', '.ink-print', '.archive-sticker:not(.opening-sticker)',
    '.role-stamp', '.red-square-pass-stamp', 'a', 'button', 'input', 'video'
  ].join(',');

  function enableIntentHover() {
    let current, pending, timer, pointerX, pointerY;
    const reset = () => {
      clearTimeout(timer);
      pending = null;
      if (!current) return;
      current.classList.remove('ink-hover');
      if (current.matches('.exam-score-table a,[data-card-id]')) highlight(null);
      if (current === heroBinderWrap) heroEnvelopeBtn.style.removeProperty('transform');
      current = null;
      if (ringCursor) {
        ringCursor.classList.remove('hover');
        ringCursor.dataset.icon = '';
      }
    };

    const tilt = () => {
      if (reduced.matches) return;
      const r = heroBinderWrap.getBoundingClientRect();
      const nx = (pointerX - r.left) / r.width - 0.5;
      const ny = (pointerY - r.top) / r.height - 0.5;
      heroEnvelopeBtn.style.transform = `rotateY(${(-6 + nx * 13).toFixed(2)}deg) rotateX(${(2 - ny * 10).toFixed(2)}deg)`;
    };

    const activate = () => {
      const target = pending;
      pending = null;
      if (!target || !target.isConnected || !target.matches(':hover')) return;
      current = target;
      current.classList.add('ink-hover');
      if (current === heroBinderWrap) tilt();
      if (current.matches('.exam-score-table a,[data-card-id]')) highlight(current);
      if (current.matches('[data-tool-i],[data-ai-tool]')) selectToolStamp(Number(current.dataset.toolI ?? current.dataset.aiTool));
      if (ringCursor) {
        const hit = current.matches('a,button,input,video,.hero-envelope-wrap,.pcs-video-card');
        ringCursor.classList.toggle('hover',hit);
        ringCursor.dataset.icon = current.matches('[data-open-dossier]') ? '✋︎' :
          current.matches('[data-frame-idx],.study-zoom') ? '⊕' :
          current.matches('video,.pcs-video-card') ? '▶' :
          current.matches('a[href^="#"],[data-card-id]') ? '↗' : '';
      }
    };

    document.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || e.buttons) return;
      const {clientX:x,clientY:y} = e;
      if (ringCursor) {
        ringCursor.style.removeProperty('opacity');
        ringCursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (pointerX !== undefined && Math.hypot(x-pointerX,y-pointerY) < 2) return;
      pointerX = x;
      pointerY = y;
      // The envelope and the media frame each act as a single hit area.
      const accent = !reduced.matches && e.target.closest(accentTargets);
      const target = accent || e.target.closest('.hero-envelope-wrap,.pcs-video-card') || e.target.closest(inkTargets);
      if (target && target === current) {
        if (current === heroBinderWrap) tilt();
        return;
      }
      reset();
      if (!target) return;
      pending = target;
      timer = setTimeout(activate, accent ? 190 : 125);
    }, {passive:true});

    document.addEventListener('pointerout', e => {
      const target = current || pending;
      if (target && !target.contains(e.relatedTarget)) reset();
    });
    document.addEventListener('pointerleave', () => {
      reset();
      pointerX = pointerY = undefined;
      if (ringCursor) ringCursor.style.opacity = '0';
    });
    // Never re-arm on scrollend. A stationary mouse should stay quiet.
    for (const event of ['wheel','scroll','pointerdown','pointercancel','resize','blur']) {
      window.addEventListener(event, reset, {capture:true, passive:true});
    }
  }
  /* Mobile Burger */
  const snBurger = document.getElementById('snBurger');
  const snLinks = document.getElementById('snLinks');
  function setMenu(open=false) {
    snLinks?.classList.toggle('open',open);
    snBurger?.setAttribute('aria-expanded',open);
    if(!open)document.querySelectorAll('.sn-group').forEach(g=>{
      g.classList.remove('open');g.querySelector('button').setAttribute('aria-expanded','false')
    })
  }
  snBurger.onclick=()=>{setMenu(!snLinks.classList.contains('open'))};
  document.querySelectorAll('.sn-parent').forEach(button=>{
    button.setAttribute('aria-expanded','false');
    button.onclick=()=>{
      const group=button.closest('.sn-group'), open=!group.classList.contains('open');
      document.querySelectorAll('.sn-group').forEach(g=>{
        g.classList.toggle('open',g===group&&open);
        g.querySelector('button').setAttribute('aria-expanded',g===group&&open);
      });
    }
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.sn-group,#snBurger')||e.target.closest('a'))setMenu();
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
  // Observe the stationary seat. The flying ink itself must not trigger the stamp.
  function armProfileStamp() {
    const seat = document.querySelector('#profile .stamp-seat');
    if (!seat || reduced.matches || !window.IntersectionObserver) return;
    seat.classList.add('awaiting-stamp');
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= 0.9)) return;
      observer.disconnect();
      seat.classList.replace('awaiting-stamp','stamped');
    }, {rootMargin:'-58px 0px -72px',threshold:0.9});
    observer.observe(seat);
  }

  function runEnvelopeLoader() {
    const loader = document.getElementById('envelopeLoader');
    const sheetSurface = document.getElementById('loaderSheetSurface');
    const curlFlap = document.getElementById('loaderCurlFlap');
    const curlShadow = document.getElementById('loaderCurlShadow');
    const bar = document.getElementById('loaderBarFill');
    if (!loader) {
      hero.inert = false;
      document.body.classList.add('archive-ready');
      return;
    }

    let dismissed = false;
    function finishOpening() {
      // Under the turning cover the page stays blank until this single reveal.
      hero.inert = false;
      document.body.classList.add('archive-ready');
      loader.classList.add('done');
      loader.style.display = 'none';
      if (hasST) ScrollTrigger.refresh();
      if (window.location.hash) scrollToSectionId(window.location.hash, false);
      updateChapterFlips();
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
          <span class="hs-badge">${isEn && s.enBadge ? s.enBadge : s.badge}</span>
          <strong class="hs-title">${(isEn ? s.enTitle : s.zhTitle).replace(' · ', '<span class="hs-divider"> · </span>')}</strong>
          <small class="hs-sub">${isEn ? s.enSub : s.zhSub}</small>
        </article>
      `).join('');
    }
  }

  const heroBinderWrap = document.getElementById('heroBinderWrap');
  const heroEnvelopeBtn = document.getElementById('heroEnvelopeBtn');
  if (window.matchMedia("(any-pointer: fine)").matches) enableIntentHover();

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
      grid.classList.remove('paired-grid');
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
    const label = isEn ? 'Project Documents' : '项目文档';
    return `
      <section class="doc-strip-block ${proj.id === 'gameart' ? 'doc-strip-tall-art' : ''}"
               data-strip-host="${uid}" aria-label="${label}">
        <div class="dsb-head">
          <div class="dsb-tabs">
            ${proj.docStrips.map((strip, index) => `
              <button class="dsb-tab" type="button" data-st-idx="${index}" aria-pressed="false">
                ${isEn ? (strip.enTitle || strip.title) : strip.title}
              </button>
            `).join('')}
          </div>
          <div class="dsb-nav-btns">
            <button type="button" data-st-dir="-1" aria-label="${isEn ? 'Scroll left' : '向左翻阅'}">‹</button>
            <button type="button" data-st-dir="1" aria-label="${isEn ? 'Scroll right' : '向右翻阅'}">›</button>
          </div>
        </div>
        <div class="dsb-track" data-st-track tabindex="0" aria-label="${isEn ? 'Document pages' : '横向逐页翻阅'}"></div>
        <div class="dsb-doc-link" data-st-doc></div>
      </section>
    `;
  }

  function wireContactStrip(hostEl, proj) {
    const track = hostEl.querySelector('[data-st-track]');
    const tabs = hostEl.querySelectorAll('[data-st-idx]');
    const documentLink = hostEl.querySelector('[data-st-doc]');
    const pageLabel = currentLang === 'en' ? 'Page' : '第';
    const pageSuffix = currentLang === 'en' ? '' : '页';

    function loadTab(index) {
      const strip = proj.docStrips[index];
      if (!strip) return;
      tabs.forEach((button, tabIndex) => {
        const active = tabIndex === index;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      track.innerHTML = strip.pages.map((page, pageIndex) => `
        <button type="button" class="dsb-frame" data-frame-idx="${pageIndex}"
                aria-label="${pageLabel} ${pageIndex + 1}${pageSuffix}">
          <img src="${page.src}" alt="" loading="lazy" decoding="async">
          <span class="dsb-page-number" aria-hidden="true">${pageIndex + 1} / ${strip.pages.length}</span>
        </button>
      `).join('');
      documentLink.innerHTML = strip.pdf
        ? `<a class="archival-btn" href="${strip.pdf}" target="_blank" rel="noopener">${tUi('lbOpenPdf')}</a>`
        : '';
      track.scrollLeft = 0;
      track.onclick = event => {
        const page = event.target.closest('[data-frame-idx]');
        if (page) openLightboxGroup(strip.pages, Number(page.dataset.frameIdx), strip.pdf || '');
      };
    }

    enableStripDrag(track);
    tabs.forEach(button => button.addEventListener('click', () => {
      playPaperFlip();
      loadTab(Number(button.dataset.stIdx));
    }));
    hostEl.querySelectorAll('[data-st-dir]').forEach(button => button.addEventListener('click', () => {
      const frame = track.firstElementChild;
      if (!frame) return;
      const step = frame.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
      track.scrollBy({ left: step * Number(button.dataset.stDir), behavior: 'smooth' });
    }));
    loadTab(0);
  }

  function buildSingleProjectHtml(p, isEn) {
    const tags = (isEn ? p.solveCirclesEn : p.solveCirclesZh) || [];
    const steps = (isEn ? p.solveStepsEn : p.solveStepsZh) || [];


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
              <img class="archive-ink-icon project-ink" src="${asset('/art/marks/'+p.id+'.webp')}" alt="" aria-hidden="true" width="96" height="96">
            </div>
            <p class="pcs-meta-line">${isEn ? p.metaEn : p.metaZh}</p>
          </div>

          <div class="case-line">
            <p>${isEn ? p.enSummary : p.summary}</p>
            <button type="button" class="copy-study" data-copy="${p.id}">${tr('复制项目链接','Copy link')} ↗</button>
          </div>
          <div class="exam-problem-solution">
            <div class="eps-problem">
              <p class="eps-quote">${isEn ? p.quoteEn : p.quoteZh}</p>
              <p class="eps-prompt-text">${isEn ? p.examPromptEn : p.examPromptZh}</p>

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


          <div class="pcs-main-grid ${mediaCardHtml ? '' : 'single-col'}">
            <div class="pcs-narrative-box">

              <div class="pcs-role-card">
                <b>${tUi('roleBoxTitle')}</b>
                <p>${isEn ? p.enRole : p.role}</p>
              </div>
            </div>
            ${mediaCardHtml}
          </div>

          ${specialHtml}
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
    });
  }

  /* ── 7. SECTION 04: COMPACT WORKFLOW TAGS + PURE-ICON TOOL BOARD + PLAYER PROFILE ── */
  function selectToolStamp(idx) {
    activeToolIdx = idx;
    const t = DATA.toolsMatrix[idx];
    if (!t) return;
    document.querySelectorAll('#skills [data-tool-i],#skills [data-ai-tool]').forEach(btn => {
      const selected = Number(btn.dataset.toolI ?? btn.dataset.aiTool) === idx;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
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

    // Build the headings and highlighted icons from the same agent flags.
    const lineup = document.getElementById('aiLineup');
    if (lineup) {
      const names = DATA.toolsMatrix.map((t,i) => t.agent ?
        `<button type="button" data-ai-tool="${i}" aria-controls="skillsReadoutBar">${t.name}</button>` : '').join('');
      lineup.innerHTML = `<span>${tr('主力 AI','AI Agents')}</span>${names}`;
    }

    const sGrid = document.getElementById('skillsStampGrid');
    if (sGrid) {
      sGrid.innerHTML = DATA.toolsMatrix.map((t, i) => {
        const ic = t.icon
          ? `<span class="ssb-ic-svg" style="--ic:url('${asset('/assets/img/icons/'+t.icon+'.svg')}')"></span>`
          : `<span class="ssb-ic-mono">${t.mono || '✦'}</span>`;
        const cat = isEn ? t.catEn : t.catZh;
        return `
          <button class="sib-icon-btn${t.agent ? ' agent-tool' : ''}" type="button" data-tool-i="${i}" aria-label="${t.name}" aria-controls="skillsReadoutBar">
            ${ic}
            <span class="sib-tooltip">${t.name} · ${cat}</span>
          </button>
        `;
      }).join('');

      document.querySelectorAll('#skills [data-tool-i],#skills [data-ai-tool]').forEach(btn => {
        const i = Number(btn.dataset.toolI ?? btn.dataset.aiTool);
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

  // The last part of the sticky distance holds the uncovered page in place.
  // Keep cover, navigation progress and deep links on the same timeline.
  function peelDistance(spacer) {
    return reduced.matches ? 0 : spacer.offsetHeight * 0.62;
  }

  function updateChapterFlips() {
    flipRafPending = false;
    trackProjects();
    if (isFullscreenActive) return;
    const navH = getNavHeight();

    document.querySelectorAll('[data-book-stage]').forEach(stage => {
      const overlay = stage.querySelector('[data-peel-overlay]');
      const sheet = stage.querySelector('[data-peel-sheet]');
      const flap = stage.querySelector('[data-peel-flap]');
      const shadow = stage.querySelector('[data-peel-shadow]');
      const spacer = stage.querySelector('[data-flip-spacer]');
      if (!overlay || !sheet || !spacer) return;

      const runway = peelDistance(spacer);
      const stageRect = stage.getBoundingClientRect();
      const elapsed = navH - stageRect.top;
      const p = runway ? Math.max(0, Math.min(1, elapsed / runway)) : 1;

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

  reduced.addEventListener('change', scheduleChapterFlipUpdate);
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
      // First page opens with a short cushion. Later sections must clear the full pin.
      const release = offsetInBody < 1 && spacer ? Math.max(peelDistance(spacer), runway - 64) : runway;
      const targetY = Math.max(0, stageDocTop - navH + release + offsetInBody);
      window.scrollTo({ top: targetY, behavior: smooth ? 'smooth' : 'instant' });
    } else {
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navH);
      window.scrollTo({ top: targetY, behavior: smooth ? 'smooth' : 'instant' });
    }
    return true;
  }

  document.addEventListener('click', (e) => {
    if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href && href.length > 1) {
      if (navigate(href.slice(1))) {
        e.preventDefault();
      }
    } else if (href === '#top') {
      e.preventDefault();
      scrollToSectionId('top', true);
    }
  });

  function initScrollAnimations() {
    updateChapterFlips();
    if (!hasST || reduced.matches) return;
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
    syncDialogs();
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
    syncDialogs();

    if (hasGsap && remEnvelope && remResumeSheet) {
      gsap.set(remEnvelope,{display:'flex',x:0,scale:1,opacity:1});
      const w=remEnvelope.offsetWidth, travel=w*.92;
      const scale=travel/remResumeSheet.offsetHeight;
      // Keep the A4 sheet sideways until its trailing edge is clear of the pocket.
      gsap.set(remResumeSheet,{x:w*.085,rotation:90,scale,opacity:1});
      gsap.set(remTopbar,{opacity:0,y:-8});
      const tie=remEnvelope.querySelector('.rem-tie'),flap=remEnvelope.querySelector('.rem-env-flap');
      gsap.set(flap,{rotationY:0,transformOrigin:'right center',transformPerspective:680});
      gsap.set(tie,{opacity:1});
      gsap.set(tie.querySelector('path'),{strokeDasharray:1,strokeDashoffset:0});
      envelopeTl=gsap.timeline()
        .to(tie.querySelector('path'),{strokeDashoffset:1,duration:.38,ease:'power2.inOut'})
        .to(tie,{opacity:0,duration:.13},.31)
        .to(flap,{rotationY:174,duration:.34,ease:'power2.inOut'},.36)
        .to(remEnvelope,{x:-w*.70,duration:.62,ease:'power2.inOut'},.67)
        .to(remResumeSheet,{x:w*.49,duration:.62,ease:'power2.inOut'},.67)
        .to(remEnvelope,{x:-w*.98,opacity:0,duration:.32,onComplete:()=>{remEnvelope.style.display='none'}},1.26)
        .to(remResumeSheet,{x:0,rotation:0,scale:1,duration:.63,ease:'power3.inOut'},1.34)
        .to(remTopbar,{opacity:1,y:0,duration:.25},1.62);
      if(reduced.matches)envelopeTl.progress(1);
    } else if(remEnvelope) remEnvelope.style.display='none';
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
      ? `<video controls playsinline preload="none" poster="${p.poster || p.heroImg}"><source src="${p.video}" type="video/mp4"></video>`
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
    syncDialogs();
    cardQuickSheet.scrollTop=0;
    if (hasGsap && cardQuickSheet && !reduced.matches) {
      gsap.fromTo(cardQuickSheet,
        { rotationY: -80, scale: 0.88, opacity: 0 },
        { rotationY: 0, scale: 1, opacity: 1, duration: 0.46, ease: 'power3.out' }
      );
    }

    document.getElementById('cqmJumpFull')?.addEventListener('click', () => {
      closeAllModals();
      navigate(id);
    });
  }
  document.getElementById('btnCloseCardModal')?.addEventListener('click', closeAllModals);
  cardQuickModal?.addEventListener('click', (e) => { if (e.target === cardQuickModal) closeAllModals(); });

  function updateLightboxFrame() {
    if (!lbGroup.length || !lbImg) return;
    const item = lbGroup[lbIndex];
    lbImg.classList.remove('zoomed');
    lbImg.src = item.src;
    lb.querySelectorAll('.lb-nav').forEach(b=>b.hidden=lbGroup.length<2);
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
    syncDialogs();
  }

  function stepLightbox(d) {
    if (!lb || !lb.classList.contains('open') || lbGroup.length <= 1) return;
    playTypeClick();
    lbIndex = (lbIndex + d + lbGroup.length) % lbGroup.length;
    updateLightboxFrame();
  }

  document.getElementById('lbPrev')?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  document.getElementById('lbNext')?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  document.getElementById('lbClose')?.addEventListener('click', closeAllModals);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeAllModals(); });

  document.addEventListener('keydown', (e) => {
    if (lb && lb.classList.contains('open')) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); return; }
    }
    if (e.key === 'Escape') closeAllModals();
  });

  /* ── 10. CLOSING SPREAD PROMINENT AI QUERY DESK (Local archive index) ── */
  const aiLog = document.getElementById('aiChatLog');
  const aiForm = document.getElementById('aiChatForm');
  const aiInput = document.getElementById('aiChatInput');
  const aiSubmitBtn = document.getElementById('aiSubmitBtn');

  const cases = {
    jinling:[/金陵|红楼|双人|石青|温遇|黛玉|jinling|daiyu/i,'让两位玩家看见不同的线索，靠沟通把结构和记忆拼在一起。','Two players trade clues to connect physical structures with memories.'],
    longwatch:[/长夜|守望者|陨王|河谷|godot|铸誓|long\s*watch/i,'用同一张地图承接两种节奏，白天找路整备，晚上回到营地守火。','One valley supports two rhythms, daytime exploration and nighttime defense.'],
    lico:[/狸|旅行日记|lico|travel diary/i,'把一句旅行愿望变成一张有狸陪伴、可以拍照留念的风景。','Turn a travel wish into a scene for a photo with Lico.'],
    farm:[/农场|闹鬼|ue\s*5|白盒|blockout|farm/i,'六件遗物串起老莫的一生，三种灯光让玩家在夜色里自由找路。','Six keepsakes tell a life story. Three kinds of light guide exploration after dark.'],
    moba:[/玛卡薇|缚命|船医|替死契|悠米|makavi|moba|yuumi/i,'救下队友的代价由谁承担？这名辅助可以把伤害转到自己身上。','Who pays the cost of a rescue? This support can take an ally’s damage.'],
    aipm:[/游戏项目管理|AI.{0,4}管理|风险看板|7\.1|ai\s*pm|kanban|dashboard/i,'人手、需求、测试同时告急，怎样在三周内保住核心体验？','How would you protect the core experience with three weeks left and three competing risks?'],
    events:[/无畏|水友赛|光核共创杯|valorant/i,'从报名到直播，把三个玩家社群带进同一场娱乐赛。','Bring three player communities together, from registration through the live event.'],
    pawnshop:[/记忆当铺|当铺|五感|pawnshop/i,'用一张典当单串起五感，让观众带着一段自己的记忆走完四站。','A pawn ticket takes visitors through four stations with a memory of their own.'],
    system:[/你就是系统|互动画布|人体画布|human canvas|you are the system/i,'让观众用身体参与一次图像渲染，在行动和反馈之间理解系统。','Visitors become part of a rendering pipeline through movement and feedback.'],
    gameart:[/游戏美术|手绘|速写|美术集|画集|game art|sketch/i,'从速写到场景设定，用画面提前验证角色关系和空间氛围。','From studies to environments, test relationships and atmosphere through images.']
  };
  const pitch=id=>tr(cases[id][1],cases[id][2]);
  const projectName=p=>tr(p.title,p.enTitle.split('·')[0].trim());
  const roleText=p=>tr(p.role,p.enRole);
  // Keep the portfolio's online fallback for questions outside its curated index.
  async function supplementAnswer(clean, answer, lang) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    const placeholder = document.createElement('p');
    placeholder.textContent = tr('正在查找补充资料…', 'Searching the archive…');
    const fallback = Array.from(answer.childNodes);
    answer.replaceChildren(placeholder);
    aiSubmitBtn.disabled = true;
    try {
      const resp = await fetch(DATA.aiProxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({question: clean, lang}),
        signal: controller.signal
      });
      const json = resp.ok ? await resp.json() : null;
      if (json && !json.fallback && typeof json.answer === 'string' && json.answer.trim()) {
        placeholder.textContent = json.answer
          .replace(/光核共创营课题[一二三四五六七八九十]+/g, '独立代表作')
          .replace(/[（(]?三份课题[^）)]*[）)]?/g, '')
          .replace(/独立剪辑/g, '协作剪辑');
        return;
      }
    } catch {
      // Keep the project and contact links available if the service is offline.
    } finally {
      clearTimeout(timeout);
      aiSubmitBtn.disabled = false;
    }
    answer.replaceChildren(...fallback);
  }

  function askAi(q) {
    const clean=(q||'').trim();
    if(!clean||!aiLog)return;
    aiHasChatted=true;
    const question=document.createElement('div');
    question.className='acs-msg user';
    question.textContent=clean;
    const answer=document.createElement('div');
    answer.className='acs-msg search-result';
    const link=(id,text)=>{
      const a=document.createElement('a');
      a.href='#'+id;a.textContent=text+' ↗';answer.appendChild(a)
    };
    const text=value=>{const p=document.createElement('p');p.textContent=value;answer.appendChild(p)};
    const direct=Object.keys(cases).filter(id=>cases[id][0].test(clean));
    const role=/分工|个人|贡献|负责|职责|承担|role|contribut|responsib/i.test(clean);
    const topic=[
      [13,/简历|resume|\bcv\b/i,['top']],[15,/联系|微信|wechat|邮箱|电话|合作|contact|email|phone/i,['contact']],
      [2,/腾讯|实习|光子|bst|fps|pvp|intern|tencent/i,['about']],
      [11,/学历|学校|教育|大学|共创营|school|education|camp\b/i,['about']],
      [1,/叙事|系统|机制|剧情|system|narrative|story/i,['jinling','moba','longwatch']],
      [4,/关卡|引导|迷路|动线|layout|level|map design/i,['longwatch','farm']],
      [6,/管理|统筹|进度|敏捷|风险|复盘|\bpm\b|management/i,['aipm','pawnshop','system']],
      [5,/英雄|平衡|数值|hero|balance/i,['moba']],[8,/赛事|水友|赛程|解说|集锦|tournament/i,['events']],
      [10,/路演|展览|installation/i,['pawnshop','system']],
      [12,/\bai\b|工具|工作流|workflow|tool|codex|claude\s*code|antigravity|反重力|agents?\b/i,['skills','lico','aipm']],
      [14,/游戏阅历|玩过|偏好|player|games played/i,['skills']],
      [0,/目前|现在|状态|介绍|是谁|适合|方向|定位|亮点|优势|status|target|role|who|about/i,['about','cards']]
    ].find(([,pattern])=>pattern.test(clean));
    if(direct.length || (role&&!topic)){
      for(const id of direct.length?direct:['longwatch','lico']){
        const p=byId[id];
        link(id,p.num+' · '+projectName(p));
        text(role?roleText(p):direct.length>1?pitch(id):tr(p.summary,p.enSummary));
      }
    }else if(topic){
      const [idx,,ids]=topic;
      text(DATA.aiKb[idx][currentLang]||DATA.aiKb[idx].zh);
      for(const id of ids)link(id,byId[id]?projectName(byId[id]):tUi(({about:'navOrigin',contact:'navContact',top:'navOrigin',skills:'navSkills',cards:'navCards'})[id]));
      if(idx===15){
        const copyWechat=document.createElement('button');
        copyWechat.type='button';
        copyWechat.className='answer-copy';
        copyWechat.textContent=tr('复制微信号','Copy WeChat ID');
        copyWechat.addEventListener('click',()=>document.getElementById('btnCopyWechatTape').click());
        answer.appendChild(copyWechat);
      }
      if(idx===13){
        answer.lastElementChild.remove();
        const pdf=document.createElement('a');pdf.href=asset(DATA.resumePdf);pdf.target='_blank';pdf.rel='noopener';pdf.textContent=tr('综合简历 PDF ↗','Résumé PDF ↗');answer.appendChild(pdf)
      }
    }else{
      text(tr('没有找到对应条目。试试项目名，或问“长夜和狸分别负责什么？”','No entry found. Try a project name or “Role in Long Watch and Lico?”'));
      link('cards',tUi('navCards'));link('contact',tUi('navContact'));
      if (DATA.aiProxyUrl && !aiSubmitBtn.disabled) supplementAnswer(clean,answer,currentLang);
    }
    aiLog.append(question,answer);
    aiLog.scrollTop=question.getBoundingClientRect().top-aiLog.getBoundingClientRect().top+aiLog.scrollTop-10;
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

  document.querySelectorAll('.contact-slip').forEach(row => {
    row.addEventListener('pointerenter', event => {
      row.classList.toggle('touched', event.pointerType === 'touch');
    });
  });
  document.querySelectorAll('[data-copy-contact]').forEach(row => {
    const value = row.querySelector('.slip-value').textContent.trim();
    const hint = row.querySelector('.slip-action');
    let reset;
    function showReceipt(copied) {
      row.classList.toggle('copied', copied);
      hint.firstElementChild.hidden = copied;
      hint.lastElementChild.hidden = !copied;
    }
    row.addEventListener('click', async () => {
      const success = row.id === 'btnCopyWechatTape'
        ? tr('微信号已复制', 'WeChat ID copied') : tr('邮箱已复制', 'Email address copied');
      if (!await copyText(value, success)) return;
      clearTimeout(reset);
      showReceipt(true);
      reset = setTimeout(() => showReceipt(false), 2000);
    });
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

    document.querySelector('.slip-mobile').title = tUi('contactCityHint');
    if (aiInput) aiInput.placeholder = tUi('aiPlaceholder');

    renderHero();
    renderOriginSection();
    renderScoreTableAndCards();
    renderAllProjectChapters();
    renderSkillsAndPlayer();
    renderAiQuickChips();
    bindEdition();

    updateChapterFlips();
    if (hasST) setTimeout(() => { updateChapterFlips(); ScrollTrigger.refresh(); }, 60);
  }

  document.getElementById('btnLangToggle')?.addEventListener('click', () => {
    const id=activeProject;
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh', true);
    if(id)scrollToSectionId(id,false);
  });


  // Reading controls and focus management
  const nav=document.getElementById('scrollNav'), hero=document.getElementById('top');
  const mobilePlace=document.getElementById('mobilePlace');
  const readKey='cynthia:read:v1', cards=document.getElementById('cards'), grid=document.getElementById('cardsGrid');
  const read=new Set();
  try{JSON.parse(sessionStorage.getItem(readKey)||'[]').filter(id=>byId[id]).forEach(id=>read.add(id))}catch{}
  let activeProject='', dwell, sections=[], previouslyFocused, flashTimer;
  const navName=p=>tr(p.title,p.code);
  function updateRead(id){
    document.querySelectorAll(`[data-card-id="${id}"],#scoreTableNums a[href="#${id}"],#scoreTableNames a[href="#${id}"]`).forEach(el=>{
      el.classList.add('was-read');
      el.setAttribute('aria-label',projectName(byId[id])+tr('，已读',', viewed'));
    });
  }
  function markRead(id){
    if(!byId[id]||read.has(id))return;
    read.add(id);updateRead(id);
    try{sessionStorage.setItem(readKey,JSON.stringify([...read]))}catch{}
  }
  const sectionsNav=['game','pm','art'].map((group,n)=>{
    const host=n===2?nav.querySelector('a[href="#gameart"]'):nav.querySelectorAll('.sn-parent')[n];
    const stamps=document.createElement('span');
    stamps.className='stamps';stamps.setAttribute('aria-hidden','true');
    host.appendChild(stamps);host.classList.add('category');
    const files=DATA.projects.filter(p=>p.chapterGroup===group);
    return {host,stamps,files};
  });
  function drawProgress(id) {
    const current=byId[id];
    nav.classList.toggle('reading',!!current);
    nav.querySelectorAll('.sn-dropdown a').forEach(a=>{
      if(a.hash==='#'+id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    for(const {host,stamps,files} of sectionsNav){
      const index=files.findIndex(p=>p.id===id);
      if(!stamps.isConnected)host.appendChild(stamps);
      const name=host.querySelector('[data-ui]')?.textContent||tUi('navArt');
      host.classList.toggle('here',index>=0);
      host.setAttribute('aria-label',index<0?name:name+' · '+current.num+' '+navName(current));
      stamps.innerHTML=files.map((p,i)=>`<i class="${i===index?'lit':''}">${i===index?p.num:''}</i>`).join('');
      if(index>=0){
        mobilePlace.innerHTML=`<b>${current.num}</b><span>${name}<span class="stamps">${stamps.innerHTML}</span></span>`;
        mobilePlace.setAttribute('aria-label',name+' · '+navName(current));
      }
    }
    if(!current)mobilePlace.replaceChildren();
  }
  function trackProjects(){
    if(!sections.length)return;
    const n=getNavHeight(), show=hero.getBoundingClientRect().bottom<=n+1;
    if(nav.classList.contains('pinned')!==show){
      nav.classList.toggle('pinned',show);
      nav.inert=!show;
      if(!show)setMenu();
    }
    const probe=n+Math.min(innerHeight*.30,210);
    let id='';
    for(const s of sections){
      const r=s.getBoundingClientRect();
      if(r.top>probe)break;
      if(r.bottom>=probe){id=s.id;break}
    }
    if(id){
      const stage=document.getElementById(id).closest('[data-book-stage]');
      if(stage&&n-stage.getBoundingClientRect().top<peelDistance(stage.querySelector('[data-flip-spacer]'))-2)id='';
    }
    nav.querySelector('a[href="#cards"]').classList.toggle('on-page',cards.getBoundingClientRect().top<=probe&&cards.getBoundingClientRect().bottom>probe);
    if(id===activeProject)return;
    clearTimeout(dwell);
    activeProject=id;
    drawProgress(id);
    if(id)dwell=setTimeout(()=>{if(document.visibilityState==='visible'&&activeProject===id)markRead(id)},1350);
  }
  function navigate(id){
    if(!document.getElementById(id))return false;
    
    setMenu();
    if(location.hash!=='#'+id){
      try{history.pushState({id},'', '#'+id)}catch{location.hash=id}
    }
    const section=document.getElementById(id);section.setAttribute('tabindex','-1');section.focus({preventScroll:true});
    return scrollToSectionId(id,!reduced.matches);
  }
  window.addEventListener('popstate',()=>{
    closeAllModals();
    requestAnimationFrame(()=>scrollToSectionId(location.hash||'top',false));
  });
  window.addEventListener('hashchange',()=>scrollToSectionId(location.hash||'top',false));
  async function copyText(value,success) {
    const toast=document.querySelector('.archive-toast');
    let ok=false;
    try {await navigator.clipboard.writeText(value);ok=true}catch {
      const target=document.createElement('textarea'), restore=document.activeElement;
      target.value=value;target.style.cssText='position:fixed;left:-5000px';document.body.appendChild(target);target.select();
      try{ok=document.execCommand('copy')}catch{}
      target.remove();restore?.focus({preventScroll:true});
    }
    if(!ok){window.prompt(tr('复制下方内容','Copy this text'),value);return}
    toast.textContent=success;toast.classList.add('shown');clearTimeout(flashTimer);
    flashTimer=setTimeout(()=>toast.classList.remove('shown'),2000);
    return true;
  }
  function enableStripDrag(track){
    let start=null,dragged=false;
    track.addEventListener('dragstart',e=>e.preventDefault());
    track.addEventListener('pointerdown',e=>{
      dragged=false;
      if(e.pointerType!=='mouse'||e.button!==0)return;
      start={x:e.clientX,scroll:track.scrollLeft};
    });
    track.addEventListener('pointermove',e=>{
      if(!start||!(e.buttons&1))return;
      const dx=e.clientX-start.x;
      if(!dragged && Math.abs(dx)<6)return;
      if(!dragged){dragged=true;track.setPointerCapture(e.pointerId);track.classList.add('dragging')}
      track.scrollLeft=start.scroll-dx;
    });
    const end=()=>{start=null;track.classList.remove('dragging')};
    ['pointercancel','pointerup','lostpointercapture'].forEach(name=>track.addEventListener(name,end));
    track.addEventListener('click',e=>{
      if(dragged&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
      dragged=false;
    },true);
    track.addEventListener('wheel',e=>{
      if(!e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
      const before=track.scrollLeft;track.scrollLeft+=e.deltaY;
      if(track.scrollLeft!==before)e.preventDefault();
    },{passive:false});
    track.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const dir=e.key==='ArrowLeft'?-1:1, frame=e.target.closest('.dsb-frame');
      if(frame){(dir<0?frame.previousElementSibling:frame.nextElementSibling)?.focus()}
      else track.closest('.doc-strip-block').querySelector(`[data-st-dir="${dir}"]`).click();
    });
  }
  function highlight(target){
    const item=target?.closest?.('.exam-score-table a,[data-card-id]');
    const id=item?.dataset.cardId||item?.hash?.slice(1);
    if(item?.classList.contains('paired')) return;
    cards.querySelectorAll('.paired').forEach(el=>el.classList.remove('paired'));
    grid.classList.toggle('paired-grid',!!id);
    if(id){
      cards.querySelectorAll(`[data-card-id="${id}"],.exam-score-table a[href="#${id}"]`).forEach(el=>el.classList.add('paired'));
    }
  }
  cards.addEventListener('focusin',e=>{ if (e.target.matches(':focus-visible')) highlight(e.target) });
  cards.addEventListener('focusout',e=>highlight(e.relatedTarget));
  const focusables='a[href],button:not(:disabled),input,video[controls],[tabindex="0"]';
  const dialogs=[dossierModal,cardQuickModal,lb];
  function syncDialogs(){
    const open=dialogs.find(d=>d.classList.contains('open'));
    document.body.classList.toggle('modal-on',!!open);
    if(open){
      previouslyFocused=document.activeElement;
      open.setAttribute('aria-hidden','false');
      open.querySelector('.rem-close-btn,.cqm-close,.lb-close')?.focus({preventScroll:true});
    }else{
      previouslyFocused?.focus({preventScroll:true});previouslyFocused=null;
      dialogs.forEach(d=>d.setAttribute('aria-hidden','true'));
    }
  }
  let touch;
  lb.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  lb.addEventListener('touchend',e=>{
    if(!touch||lbImg.classList.contains('zoomed'))return;
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))stepLightbox(dx<0?1:-1);
    touch=null;
  },{passive:true});
  const zoomBody=document.createElement('div');
  zoomBody.className='lightbox-window';lbImg.replaceWith(zoomBody);zoomBody.appendChild(lbImg);
  lbImg.onclick=()=>{
    lbImg.classList.toggle('zoomed');
    zoomBody.scrollTo({left:Math.max(0,(zoomBody.scrollWidth-zoomBody.clientWidth)/2),top:0,behavior:'instant'});
  };
  zoomBody.onclick=e=>{if(e.target===zoomBody)closeAllModals()};
  lbImg.tabIndex=0;lbImg.setAttribute('role','button');
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){setMenu();}
    if(e.target===lbImg&&['Enter',' '].includes(e.key)){e.preventDefault();lbImg.click()}
    const focusRoot=dialogs.find(d=>d.classList.contains('open'));
    if(!focusRoot||e.key!=='Tab')return;
    const list=Array.from(focusRoot.querySelectorAll(focusables)).filter(el=>el.offsetWidth>0&&!el.hidden);
    if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1)?.focus()}
    else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0]?.focus()}
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-copy]');
    if(button)copyText('https://cynthia-mo-ya.github.io/#'+button.dataset.copy,tr('已复制正式站项目链接','Public project link copied'));
    const sheet=e.target.closest('[data-peel-sheet]');
    if(sheet&&!e.target.closest('a,button'))navigate(sheet.closest('[data-book-stage]').querySelector('.chapter-sticky-body section[id]')?.id);
  });
  const stampObserver=new IntersectionObserver(entries=>entries.forEach(row=>{
    if(row.isIntersecting){row.target.classList.add('ink-on');stampObserver.unobserve(row.target)}
  }),{threshold:.4});
  Object.assign(DATA.ui.zh,{aiNoteKicker:'ARCHIVE Q&A　/　本地档案检索',navAi:'档案问答',aiWelcome:'可以输入一个或多个项目名，查找设计思路和团队分工。回答来自作品集现有资料。',aiNoteTitle:'想了解哪件作品，或我在团队里的分工？',roleBoxTitle:'我的工作'});
  Object.assign(DATA.ui.en,{aiNoteKicker:'ARCHIVE Q&A　/　LOCAL INDEX',navAi:'Q&A',aiWelcome:'Ask about one or more projects, design decisions or team roles. Replies use the local archive.',aiNoteTitle:'Which project or team role would you like to explore?',roleBoxTitle:'My contribution'});
  if (DATA.aiProxyUrl) {
    Object.assign(DATA.ui.zh, {aiNoteKicker:'ARCHIVE Q&A　/　在线档案问答', aiWelcome:'可以输入一个或多个项目名，了解设计思路和团队分工。档案中未匹配到的问题会交给 DeepSeek 补充回答。'});
    Object.assign(DATA.ui.en, {aiNoteKicker:'ARCHIVE Q&A　/　ONLINE', aiWelcome:'Ask about projects, design decisions or team roles. Questions without a matching archive entry go to DeepSeek.'});
  }
  function bindEdition(){
    attachInkDetails();
    stampObserver.disconnect();
    document.querySelectorAll('.project-ink,.chapter-ink,.archive-sticker,.work-ink,.index-ink').forEach(el=>stampObserver.observe(el));
    document.querySelector('.sn-resume-btn').textContent=tr('综合简历 ↗','Résumé ↗');
    heroEnvelopeBtn.setAttribute('aria-label',tr('打开莫心雅综合简历','Open Cynthia’s résumé'));
    document.querySelectorAll('.sn-dropdown a').forEach(a=>{
      const p=byId[a.hash.slice(1)];if(p)a.textContent=p.num+' · '+navName(p);
    });
    document.querySelectorAll('.copy-study').forEach(b=>b.title=tr('复制正式站的章节地址','Copy the public section URL'));
    dialogs.forEach((d,i)=>{
      d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',tr(['综合简历','作品速览','文档看图'],['Résumé','Quick view','Image viewer'])[i]);
    });
    read.forEach(updateRead);
    drawProgress('');
    document.querySelectorAll('.lb-nav').forEach((b,k)=>{
      const name=tr(k?'下一页':'上一页',k?'Next':'Prev');
      b.setAttribute('aria-label',name);b.querySelector('span').textContent=name;
    });
    sections=DATA.projects.map(p=>document.getElementById(p.id));
    activeProject='';
    document.querySelectorAll('[data-peel-sheet]').forEach(s=>{
      const target=s.closest('[data-book-stage]').querySelector('.chapter-sticky-body section[id]');
      const hint=s.querySelector('.kps-center');
      hint?.querySelector('.peel-next')?.remove();
      if(hint&&target)hint.insertAdjacentHTML('beforeend',`<a class="peel-next" href="#${target.id}">${tr('翻开本章 ↓','Open chapter ↓')}</a>`);
    });
    lbImg.setAttribute('aria-label',tr('切换放大','Toggle zoom'));
    aiInput.setAttribute('aria-label',tr('检索作品档案','Ask about the archive'));
    document.querySelectorAll('[data-st-track]').forEach(track=>track.title=tr('左右滑动或拖动翻页，点击放大','Swipe or drag to browse. Click to enlarge.'));
  }



  /* ── BOOTSTRAP ── */
  applyLanguage('zh', false);
  initScrollAnimations();
  armProfileStamp();
  runEnvelopeLoader();
})();
