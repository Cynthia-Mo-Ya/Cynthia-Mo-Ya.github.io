/* Continuous-Scroll Archival Portfolio Controller
   - Giant Typography Kraft Opening Cover (Auto + Click-to-Skip Upward Peel)
   - Open pocket and vertically extracted résumé
   - Physical Upward-Peeling Kraft Chapter Covers
   - Zero Fabricated PDF / Art Page Captions
   - Pure-Icon Interactive Tool Matrix (Hover / Tap to Reveal Name & Practical Usage)
   - Contact links and bilingual (中 / EN) Instant Toggle
*/
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const hasGsap = typeof window.gsap !== 'undefined';

  const byId = Object.fromEntries(DATA.projects.map(p => [p.id, p]));
  let currentLang = 'zh';
  let activeToolIdx = 0;
  let envelopeTl = null;

  function tUi(key) {
    return (DATA.ui[currentLang] && DATA.ui[currentLang][key] !== undefined)
      ? DATA.ui[currentLang][key]
      : DATA.ui.zh[key];
  }

  const asset = window.archiveAsset || (url => url);
  const tr = (zh,en) => currentLang==='en' ? en : zh;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function sound(name, direction) {
    // Before the async audio module loads, this name can resolve to the nav button.
    if (typeof window.archiveSound === 'function') window.archiveSound(name, direction);
  }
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
    '.kbs-thankyou-word'
  ].join(',');
  const inkTargets = [
    '.hero-envelope-wrap', '.identity-file', '.contact-slip', '.ac-card',
    '.exam-score-table a', '.dsb-frame', '.dsb-tab', '.dsb-nav-btns button',
    '.pcs-video-card', '.sib-icon-btn', '.archival-btn',
    '.copy-study', '.fold-note > summary', '.trip-reset', '.next-point', '.peel-next',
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
        ringCursor.dataset.icon = current.matches('[data-open-dossier]') ? 'hand' :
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
  snBurger.onclick=()=>{
    const open = !snLinks.classList.contains('open');
    sound('toggle', open ? 1 : -1);
    setMenu(open);
  };
  document.querySelectorAll('.sn-parent').forEach(button=>{
    button.setAttribute('aria-expanded','false');
    button.onclick=()=>{
      const group=button.closest('.sn-group'), open=!group.classList.contains('open');
      sound('toggle', open ? 1 : -1);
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
        const role = isEn ? item.roleEn : item.roleZh.replace(' · ', ' · <wbr>');
        const period = isEn ? item.enPeriod : item.period;
        const badge = isEn ? item.badgeEn : item.badgeZh;
        const rows = item.highlights;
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
            ${rows ? `<dl class="work-index">
              ${rows.map(row => `<div><dt>${row[currentLang][0]}</dt><dd>${row[currentLang][1]}</dd></div>`).join('')}
            </dl>` : ''}
          </article>
        `;
      }).join('');
    }

    const powersEl = document.getElementById('corePowersGrid');
    if (powersEl) {
      powersEl.innerHTML = DATA.corePowers.map(p => `
        <article class="cp-card">
          <div class="cp-reference">
            <h4>${isEn ? p.enT : p.zhT}</h4>
            <a class="cp-project" href="#${p.project}">${projectName(byId[p.project])}<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 12 12 2M3 2h9v9"/></svg></a>
          </div>
          <p>${isEn ? p.enD : p.zhD}</p>
        </article>
      `).join('');
    }
  }

  /* ── 5. SECTION 02: EXAMINATION SCORE TABLE (01–11) & 11 CALM ARCHIVAL COVER CARDS ── */
  function renderScoreTableAndCards() {
    const isEn = currentLang === 'en';
    const numsTr = document.getElementById('scoreTableNums');
    const namesTr = document.getElementById('scoreTableNames');

    if (numsTr && namesTr) {
      numsTr.innerHTML = `<th class="est-head">${isEn ? 'NO.' : '编号 NO.'}</th>` +
        DATA.projects.map(p => `<th><a href="#${p.id}">${p.num}</a></th>`).join('');

      const shortZh = {
        jinling: '金陵残梦',
        longwatch: '长夜守望者',
        forest: '一腚要发柴',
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

  /* ── 6. ALL EXPANDED PROJECT CASE STUDIES (ZERO FABRICATED PDF / ART CAPTIONS!) ── */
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
      const linkLabel = strip.linkLabelZh ? tr(strip.linkLabelZh,strip.linkLabelEn) : tUi('lbOpenPdf');
      documentLink.innerHTML = strip.pdf
        ? `<a class="archival-btn" href="${strip.pdf}" target="_blank" rel="noopener">${linkLabel}</a>`
        : '';
      track.scrollLeft = 0;
      track.onclick = event => {
        const page = event.target.closest('[data-frame-idx]');
        if (page) openLightboxGroup(strip.pages, Number(page.dataset.frameIdx), strip.pdf || '', linkLabel);
      };
    }

    enableStripDrag(track);
    tabs.forEach(button => button.addEventListener('click', () => {
      const selected = button.getAttribute('aria-pressed') === 'true';
      if (selected && !track.scrollLeft) return;
      sound(selected ? 'slide' : 'card', -1);
      loadTab(Number(button.dataset.stIdx));
    }));
    hostEl.querySelectorAll('[data-st-dir]').forEach(button => button.addEventListener('click', () => {
      const frame = track.firstElementChild;
      if (!frame) return;
      const step = frame.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
      const dir = Number(button.dataset.stDir);
      const remaining = dir > 0 ? track.scrollWidth - track.clientWidth - track.scrollLeft : track.scrollLeft;
      if (remaining < 1) return;
      sound('slide',dir);
      track.scrollBy({ left: step * dir, behavior: reduced.matches ? 'instant' : 'smooth' });
    }));
    loadTab(0);
  }

  function gameOverview(p) {
    const summary = tr(p.summary, p.enSummary);
    if (p.id !== 'forest') return summary;
    return summary.replace(/屁股攻击|队友互殴|butt attacks|turn those same moves on your teammates/g, text => `<strong>${text}</strong>`);
  }

  function contributionHtml(p) {
    if (!p.contributions) return `<p>${tr(p.briefZh, p.briefEn)}</p>`;
    return p.contributions.map(row => {
      const [label, text] = tr(row.zh, row.en);
      return `<p class="contribution"><strong>${label}</strong> ${text}</p>`;
    }).join('');
  }

  function featuredClips(p) {
    if (!p.film) return [];
    const main = {src:p.poster, clip:p.video, ...p.film};
    const featured = (p.scenes || []).filter(shot => shot.featured);
    const reel = p.reelTime && {
      src:p.poster, clip:p.video, zh:'实机集锦', en:'Highlights', time:p.reelTime
    };
    return [main, ...featured, p.duel, reel].filter(Boolean);
  }

  function clipPicker(clips) {
    const film = clips[0];
    const clock = t => [Math.floor(t / 60), t % 60].map(n => String(n).padStart(2, '0')).join(':');
    return `<div class="pcs-video-card featured-reel">
      <video controls playsinline preload="none" poster="${film.src}" aria-label="${tr(film.zh,film.en)}" src="${film.clip}"></video>
      <div class="film-bar">
        <button type="button" data-pick-clip="0" aria-pressed="true">${tr(film.zh,film.en)} <time>${film.time}</time></button>
        <span>${film.earlierBuild ? tr('早期版本 · ','Earlier build · ') : ''}${tr('点击章节跳转','Jump to a chapter')}</span>
      </div>
      <div class="film-chapters" role="group" aria-label="${tr('视频章节','Video chapters')}">
        ${film.chapters.map(([at,zh,en,highlight])=>`
          <button type="button" data-cue="${at}"${highlight ? ' class="key-moment"' : ''}>
            <time datetime="PT${at}S">${clock(at)}</time><span>${tr(zh,en)}</span>
          </button>`).join('')}
      </div>
      ${clips.length > 1 ? `<div class="clip-picker" role="group" aria-label="${tr('新版实机录像','Current gameplay clips')}">
        <strong>${tr('新版实机','Latest build')}</strong>
        ${clips.slice(1).map((shot,i)=>`<button type="button" data-pick-clip="${i+1}" aria-pressed="false">
          <span>${tr(shot.zh,shot.en)}</span><time>${shot.time}</time>
        </button>`).join('')}
      </div>` : ''}
    </div>`;
  }

  function bindClipPicker(section,p) {
    const reel = section?.querySelector('.featured-reel');
    if (!reel) return;
    const player = reel.querySelector('video');
    const clips = featuredClips(p);
    const choices = [...reel.querySelectorAll('[data-pick-clip]')];
    const cues = [...reel.querySelectorAll('[data-cue]')];
    let selected = 0;
    let pending = null;
    let marked;
    function markChapter() {
      const at = pending ?? player.currentTime;
      const active = selected === 0 ? cues.filter(b=>Number(b.dataset.cue) <= at + .02).pop() : null;
      if (marked === active) return;
      marked?.removeAttribute('aria-current');
      active?.setAttribute('aria-current','true');
      marked = active;
    }
    function seekWhenReady() {
      if (pending === null || player.readyState < 1) return;
      player.currentTime = pending;
      pending = null;
    }
    player.addEventListener('loadedmetadata',seekWhenReady);
    for (const event of ['timeupdate','seeking','seeked','ended']) player.addEventListener(event,markChapter);
    markChapter();
    reel.addEventListener('click',event=>{
      const btn = event.target.closest('[data-pick-clip],[data-cue]');
      if (!btn) return;
      const cue = btn.hasAttribute('data-cue');
      const index = cue ? 0 : Number(btn.dataset.pickClip);
      if (!cue && selected === index && !player.paused) {
        player.pause();
        return;
      }
      pending = cue ? Number(btn.dataset.cue) : null;
      if (selected !== index) {
        selected = index;
        const shot = clips[index];
        choices.forEach((button,i)=>button.setAttribute('aria-pressed', String(index === i)));
        player.pause();
        player.poster = shot.src;
        player.setAttribute('aria-label',tr(shot.zh,shot.en));
        player.src = shot.clip;
      }
      seekWhenReady();
      markChapter();
      player.play().catch(()=>{ /* Native controls remain available if playback needs a second tap. */ });
    });
  }

  const expandMark = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 14 14 2M2 9v5h5M9 2h5v5"/></svg>';
  function projectLinkLabel(link) {
    const label = tr(link.label, link.enLabel || link.label);
    return label
      .replace(/^⚡/, '<i class="archive-bolt" aria-hidden="true"></i>')
      .replace(/^[📄📑]/u, '<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 1h6l4 4v10H3zM9 1v4h4M5 8h6m-6 3h5"/></svg>');
  }

  function buildSingleProjectHtml(p, isEn) {
    const reels = featuredClips(p);
    let mediaCardHtml = reels.length ? clipPicker(reels) : '';
    if (!reels.length && p.video && !p.hideTopMediaCard) {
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
    if (p.scenes) {
      specialHtml += `<div class="case-gallery" data-case-media="${p.id}">
        ${p.scenes.map((shot, idx) => shot.featured ? '' : `
          <figure class="case-clip">
            <button type="button" data-clip="${idx}" aria-label="${tr('播放','Play')} ${tr(shot.zh,shot.en)}">
              <img loading="lazy" decoding="async" src="${shot.src}" alt="">
              <span aria-hidden="true">▶</span>
            </button>
            <figcaption>${tr(shot.zh,shot.en)} <time>${shot.time}</time></figcaption>
          </figure>`).join('')}
        ${(p.stills || []).map((shot, idx) => `
          <figure class="case-still">
            <button type="button" data-still="${idx}" aria-label="${tr('放大','Enlarge')} ${tr(shot.zh,shot.en)}">
              <img loading="lazy" decoding="async" src="${shot.src}" alt="${tr(shot.zh,shot.en)}">
              <span aria-hidden="true">${expandMark}</span>
            </button>
            <figcaption>${tr(shot.zh,shot.en)}</figcaption>
            <p>${tr(shot.note,shot.enNote)}</p>
          </figure>`).join('')}
      </div>`;
    }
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
            <strong>${isEn ? 'Player groups' : '参赛社群'}</strong>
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

          <div class="project-lead">
            <div class="project-copy">
              <div class="record-line">
                <span class="record-number">FILE ${p.num}</span>
                <span>${isEn ? p.metaEn : p.metaZh}</span>
              </div>
              <div class="pcs-title-wrap">
                <h2>${isEn ? p.enTitle.split('·')[0].trim() : p.title}</h2>
                <img class="archive-ink-icon project-ink" loading="lazy" decoding="async" src="${asset('/art/marks/'+p.id+(p.id==='forest'?'.svg':'.webp'))}" alt="" aria-hidden="true" width="96" height="96">
              </div>
              ${p.id==='forest' ? `<span class="nomination">${tr('抖音「头号玩家」最佳热梗创意奖提名','Douyin Top Player · Best Meme Concept nominee')}</span>` : ''}
              <p class="project-hook">${gameOverview(p)}</p>
              <div class="short-credit">
                <div class="credit-head">
                  <b>${tUi('roleBoxTitle')}</b>
                  <button type="button" class="copy-study" data-copy="${p.id}">${tr('复制链接','Copy link')} ↗</button>
                </div>
                ${contributionHtml(p)}
              </div>
            </div>
            ${mediaCardHtml || `<button type="button" class="project-still" data-hero-still="${p.id}" aria-label="${tr('放大','Enlarge')} ${tr(p.title,p.enTitle)}">
              <img loading="lazy" decoding="async" src="${p.heroImg}" alt="${tr(p.title,p.enTitle)}">
              <span class="pcs-video-cap"><span>${tr(p.videoLabel,p.enVideoLabel)}</span><span aria-hidden="true">${expandMark}</span></span>
            </button>`}
          </div>
          ${specialHtml}
          ${buildContactStripHtml(p, 'strip-' + p.id, isEn)}
          ${noteText ? `<div class="pcs-note-banner">${noteText}</div>` : ''}

          ${externalLinks.length ? `
          <div class="pcs-links-row">
            ${externalLinks.map(l => `
              <a class="archival-btn ${l.primary ? 'primary' : ''}" href="${l.href}" target="_blank" rel="noopener">
                ${projectLinkLabel(l)} ↗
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
      bindClipPicker(document.getElementById(p.id),p);
      const poster = document.querySelector('[data-hero-still="' + p.id + '"]');
      poster?.addEventListener('click', () => openLightboxGroup([{src:p.heroImg}],0,''));
      const gallery = document.querySelector('[data-case-media="' + p.id + '"]');
      if (gallery) gallery.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.hasAttribute('data-still')) {
          const shot = p.stills[Number(button.dataset.still)];
          const images = p.stills.flatMap(item => item.next ? [item, item.next] : [item]);
          openLightboxGroup(images, images.indexOf(shot), '');
        } else if (button.hasAttribute('data-clip')) {
          const scene = p.scenes[Number(button.dataset.clip)];
          const video = document.createElement('video');
          video.controls = video.playsInline = true;
          video.setAttribute('aria-label', tr(scene.zh, scene.en));
          video.poster = scene.src;
          video.src = scene.clip;
          button.replaceWith(video);
          video.focus({preventScroll:true});
          video.play().catch(() => { /* Native controls remain available. */ });
        }
      });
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
          sound('stamp');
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

            </div>
            <h4>${isEn ? c.titleEn : c.titleZh}</h4>
          </div>
          <div class="pcs-shelf-note">${isEn ? c.noteEn : c.noteZh}</div>
          <details class="fold-note shelf-games" data-fold="${c.code}">
            <summary><b>${tr('查看游戏清单','View games')}</b></summary>
            <div class="pcs-games-list">${isEn ? c.gamesEn : c.gamesZh}</div>
          </details>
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

  // Only direct scrolling can rustle a chapter. Anchor jumps and restored
  // positions may cross several chapters in one frame.
  let lastScrollInput = -Infinity;
  function noteScroll() { lastScrollInput = performance.now(); }
  window.addEventListener('wheel',noteScroll,{passive:true});
  window.addEventListener('touchmove',noteScroll,{passive:true});
  window.addEventListener('keydown',e=>{
    if (!e.defaultPrevented && ['PageDown','PageUp','ArrowDown','ArrowUp',' '].includes(e.key)) noteScroll();
  });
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
      if (stage.lastPeel === p && (p === 0 || p === 1)) return;
      const last = stage.lastPeel;
      stage.lastPeel = p;
      if (!reduced.matches && p > 0 && p < 1 && performance.now() - lastScrollInput < 240) {
        if (last === 0 || last === 1) sound('chapter',last === 0 ? 1 : -1);
      }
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
    lastScrollInput = -Infinity;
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
    if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;
    const observer = new IntersectionObserver(rows => {
      for (const row of rows) {
        if (!row.isIntersecting) continue;
        observer.unobserve(row.target);
        row.target.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],
          {duration:350,easing:'ease-out'});
      }
    }, {rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
  }

  /* ── 9. MODALS: KRAFT ENVELOPE SLIDE-OUT SINGLE RESUME, 3D CARD FLIP & LIGHTBOX ── */
  const dossierModal = document.getElementById('dossierModal');
  const pocket = document.querySelector('.rem-pocket-front');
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

  function closeAllModals(reason) {
    if (reason !== 'silent') {
      if (dossierModal?.classList.contains('open')) sound('return');
      else if (cardQuickModal?.classList.contains('open')) sound(reason === 'jump' ? 'chapter' : 'close');
      else if (lb?.classList.contains('open')) sound('close');
    }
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

  /* The dossier mouth is already open. The sheet rises from its inner pocket,
     then settles into the reader. */
  function openResumeEnvelope() {
    closeAllModals('silent');
    if (!dossierModal) return;
    if (!hasGsap || reduced.matches) sound('view');
    else window.dispatchEvent(new CustomEvent('portfolio:resume-extract'));
    dossierModal.classList.add('open');
    syncDialogs();

    const bag = [remEnvelope, pocket];
    const image = remResumeSheet.querySelector('img');
    image.loading = 'eager';
    image.fetchPriority = 'high';
    remResumeSheet.classList.remove('ready');
    function showSheet() {
      bag.forEach(layer => layer.style.display = 'none');
      remResumeSheet.classList.add('ready');
    }
    if (!hasGsap || reduced.matches) {
      showSheet();
      remResumeSheet.style.transform = 'none';
      remTopbar.style.cssText = '';
      return;
    }
    gsap.set(bag,{display:'flex',y:0,opacity:1});
    const h = remEnvelope.offsetHeight;
    // The bottom edge starts inside the pocket. Preserve this geometry at every aspect ratio.
    const scale = .88 * h / remResumeSheet.offsetHeight;
    gsap.set(remResumeSheet,{scale, x:0, y:0, rotation:0, opacity:1});
    gsap.set(remTopbar,{opacity:0,y:-8});
    envelopeTl=gsap.timeline()
      .to(remResumeSheet,{y:-.32*h,duration:.5,ease:'power2.inOut'},0)
      .to(bag,{y:.56*h,duration:.5,ease:'power2.inOut'},0)
      .to(bag,{opacity:0,y:.72*h,duration:.16,onComplete:showSheet},.50)
      .to(remResumeSheet,{y:0,scale:1,duration:.38,ease:'power3.out'},.62)
      .to(remTopbar,{opacity:1,y:0,duration:.2},.72);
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
    sound('card');
    const isEn = currentLang === 'en';
    const featured = featuredClips(p);
    const mediaHtml = featured.length
      ? clipPicker(featured)
      : p.video
      ? `<video controls playsinline preload="none" aria-label="${tr(p.title,p.enTitle)}" poster="${p.poster || p.heroImg}"><source src="${p.video}" type="video/mp4"></video>`
      : `<img src="${p.heroImg}" alt="${p.title}">`;

    cardQuickBody.innerHTML = `
      <span class="cqm-kicker">FILE ${p.num} // ${isEn ? p.enCatLabel : p.catLabel}</span>
      <h3 class="cqm-title">${isEn ? p.enTitle.split('·')[0].trim() : p.title}</h3>
      <p class="cqm-desc">${gameOverview(p)}</p>
      <div class="pcs-role-card" style="margin-bottom:14px">
        <b>${tUi('roleBoxTitle')}</b>
        ${contributionHtml(p)}
      </div>
      <div class="cqm-media">${mediaHtml}</div>
      <div class="pcs-links-row">
        <button class="archival-btn primary" type="button" id="cqmJumpFull">${tUi('cardModalJump')}</button>
        ${(p.links || []).slice(0, 2).map(l => `
          <a class="archival-btn" href="${l.href}" target="_blank" rel="noopener">${projectLinkLabel(l)} ↗</a>
        `).join('')}
      </div>
    `;

    bindClipPicker(cardQuickBody,p);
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
      closeAllModals('jump');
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
    lbImg.alt = item.zh ? tr(item.zh,item.en) : `Page ${lbIndex + 1}`;
    const c = lbIndex + 1 < 10 ? '0' + (lbIndex + 1) : '' + (lbIndex + 1);
    const tot = lbGroup.length < 10 ? '0' + lbGroup.length : '' + lbGroup.length;
    if (lbCounter) lbCounter.textContent = `[ ${c} / ${tot} ]`;
  }

  function openLightboxGroup(items, startIdx, pdfUrl, linkLabel = tUi('lbOpenPdf')) {
    if (!lb || !items || !items.length) return;
    sound('view');
    lbGroup = items;
    lbIndex = Math.max(0, Math.min(startIdx || 0, items.length - 1));
    if (lbPdfLink) {
      if (pdfUrl) {
        lbPdfLink.href = pdfUrl;
        lbPdfLink.textContent = linkLabel;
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
    sound('page', d);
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

  /* Project labels and credits */
  const projectName=p=>tr(p.title,p.enTitle.split('·')[0].trim());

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
  function applyLanguage(lang, announce = false) {
    const opened = new Set(Array.from(document.querySelectorAll('details[data-fold][open]'), el=>el.dataset.fold));
    currentLang = lang === 'en' ? 'en' : 'zh';
    if (announce) sound('language', currentLang === 'en' ? 1 : -1);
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

    const resumeLink = document.querySelector('.rem-resume-link');
    resumeLink.title = tUi('remOpenPdf');
    resumeLink.querySelector('img').alt = tr('莫心雅简历', 'Cynthia Mo’s résumé');

    if (hero.dataset.bound || currentLang !== "zh") renderHero();
    renderOriginSection();
    renderScoreTableAndCards();
    renderAllProjectChapters();
    renderSkillsAndPlayer();
    document.querySelectorAll('details[data-fold]').forEach(note=>{
      note.open = opened.has(note.dataset.fold);
    });
    bindEdition();

    updateChapterFlips();
    requestAnimationFrame(updateChapterFlips);
  }

  document.addEventListener('toggle', event=>{
    if (event.target.matches?.('details[data-fold]')) scheduleChapterFlipUpdate();
  },true);
  document.addEventListener('click', event=>{
    if (event.target.closest('.fold-note > summary')) sound('toggle', event.target.closest('details').open ? -1 : 1);
  });
  document.getElementById('btnLangToggle')?.addEventListener('click', () => {
    const ability = document.getElementById('ability');
    const bounds = ability.getBoundingClientRect();
    const probe = getNavHeight() + Math.min(innerHeight * .30, 210);
    const readingAbility = bounds.top <= probe && bounds.bottom >= probe &&
      (reduced.matches || ability.closest('[data-book-stage]').lastPeel >= .999);
    const id = readingAbility ? 'ability' : activeProject;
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
    closeAllModals('silent');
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
    sound('stamp');
    toast.textContent=success;toast.classList.add('shown');clearTimeout(flashTimer);
    flashTimer=setTimeout(()=>toast.classList.remove('shown'),2000);
    return true;
  }
  function enableStripDrag(track){
    let start=null,dragged=false;
    // Follow a real drag by distance, not every pointermove or scroll event.
    let lastX=0;
    function slide() {
      const distance=track.scrollLeft-lastX;
      if (Math.abs(distance) < 55) return;
      lastX=track.scrollLeft;
      sound('slide',Math.sign(distance));
    }
    track.addEventListener('touchstart',()=>{lastX=track.scrollLeft},{passive:true});
    track.addEventListener('touchmove',slide,{passive:true});
    track.addEventListener('dragstart',e=>e.preventDefault());
    track.addEventListener('pointerdown',e=>{
      dragged=false;
      if(e.pointerType!=='mouse'||e.button!==0)return;
      lastX=track.scrollLeft;
      start={x:e.clientX,scroll:lastX};
    });
    track.addEventListener('pointermove',e=>{
      if(!start||!(e.buttons&1))return;
      const dx=e.clientX-start.x;
      if(!dragged && Math.abs(dx)<6)return;
      if(!dragged){dragged=true;track.setPointerCapture(e.pointerId);track.classList.add('dragging')}
      track.scrollLeft=start.scroll-dx;
      slide();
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
      if(track.scrollLeft!==before){e.preventDefault();slide()}
    },{passive:false});
    track.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const dir=e.key==='ArrowLeft'?-1:1, frame=e.target.closest('.dsb-frame');
      if(frame){
        const next=dir<0?frame.previousElementSibling:frame.nextElementSibling;
        if(next){sound('slide',dir);next.focus()}
      }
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
    sound('zoom',lbImg.classList.toggle('zoomed') ? 1 : -1);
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
    if (sheet) sound('chapter');
    if(sheet&&!e.target.closest('a,button'))navigate(sheet.closest('[data-book-stage]').querySelector('.chapter-sticky-body section[id]')?.id);
  });
  const stampObserver=new IntersectionObserver(entries=>entries.forEach(row=>{
    if(row.isIntersecting){row.target.classList.add('ink-on');stampObserver.unobserve(row.target)}
  }),{threshold:.4});
  Object.assign(DATA.ui.zh,{roleBoxTitle:'我的工作'});
  Object.assign(DATA.ui.en,{roleBoxTitle:'My contribution'});
  function bindEdition(){
    attachInkDetails();
    stampObserver.disconnect();
    document.querySelectorAll('.project-ink,.chapter-ink,.archive-sticker,.work-ink,.index-ink').forEach(el=>stampObserver.observe(el));
    document.querySelector('.sn-resume-btn').textContent=tr('简历 ↗','Résumé ↗');
    heroEnvelopeBtn.setAttribute('aria-label',tr('打开莫心雅简历','Open Cynthia’s résumé'));
    document.querySelectorAll('.sn-dropdown a').forEach(a=>{
      const p=byId[a.hash.slice(1)];if(p)a.textContent=p.num+' · '+navName(p);
    });
    document.querySelectorAll('.copy-study').forEach(b=>b.title=tr('复制正式站的章节地址','Copy the public section URL'));
    dialogs.forEach((d,i)=>{
      d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',tr(['简历','作品速览','文档看图'],['Résumé','Quick view','Image viewer'])[i]);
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
    document.querySelectorAll('[data-st-track]').forEach(track=>track.title=tr('左右滑动或拖动翻页，点击放大','Swipe or drag to browse. Click to enlarge.'));
  }



  /* ── BOOTSTRAP ── */
  function bindEditionOnOpen() {
    if (hero.dataset.bound) return;
    applyLanguage('zh', false);
    hero.dataset.bound = 'true';
    const preview = remResumeSheet.querySelector('img');
    if (!navigator.connection?.saveData) preview.loading = 'eager';
    initScrollAnimations();
    if (location.hash) scrollToSectionId(location.hash, false);
    if (hero.dataset.openResume && !dossierModal.classList.contains('open')) openResumeEnvelope();
  }
  const cover = document.getElementById('envelopeLoader');
  if (cover.hidden) bindEditionOnOpen();
  else {
    // Build the long project list under the visible cover instead of blocking
    // the first printed letters. The peel itself never waits on this work.
    requestAnimationFrame(() => {
      const prepare = () => {
        if (!document.body.classList.contains('archive-ready')) bindEditionOnOpen();
      };
      if (window.requestIdleCallback) requestIdleCallback(prepare, {timeout:260});
      else setTimeout(prepare, 0);
    });
    window.addEventListener('portfolio:opening-peeled', bindEditionOnOpen, {once:true});
  }
})();
