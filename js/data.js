/* Complete Continuous-Scroll Archival Portfolio Dataset
   - Prominent Tencent IEG · LIGHTSPEED STUDIOS · BST Innovation Center Level Design Internship (2026.10–Present)
   - 10 Standalone Projects (01–10; Jinling Spin-off / Derive removed; Zero "课题几" phrasing)
   - Zero fabricated captions on PDF / Game Art pages; curated 28P Game Art with latest Jinling art & zero Character Asset Full Case
   - Pure-icon interactive 25-tool equipment board + expanded Player Profile (+9 new titles)
   - Comprehensive Resume Only (莫心雅_综合简历.pdf?v=12 with Tencent internship)
*/
(function () {
  'use strict';

  function seqPages(prefix, count, suffix) {
    const ext = suffix || '.webp';
    const arr = [];
    for (let i = 1; i <= count; i++) {
      const n = i < 10 ? '0' + i : '' + i;
      arr.push({ src: `${prefix}${n}${ext}` });
    }
    return arr;
  }

  const lwBrief = seqPages('/assets/img/longwatch/docs/brief-', 2);
  const lwLevel = seqPages('/assets/img/longwatch/docs/level-system-', 5);
  const lwNarr  = seqPages('/assets/img/longwatch/docs/narrative-', 3);

  const licoPres = seqPages('/assets/img/lico/docs/presentation-', 8);
  const licoComp = seqPages('/assets/img/lico/docs/composition-', 10);
  const licoGdd  = seqPages('/assets/img/lico/docs/game-design-', 9);
  const licoLet  = seqPages('/assets/img/lico/docs/letter-painting-', 3);
  const licoChar = seqPages('/assets/img/lico/docs/character-brief-', 4);
  const licoInsp = seqPages('/assets/img/lico/docs/inspiration-', 2);
  const licoMus  = seqPages('/assets/img/lico/docs/music-prompts-', 1);

  const evPromo = seqPages('/assets/img/valorant/docs/promotion-', 4);
  const evAnn   = seqPages('/assets/img/valorant/docs/announcements-', 8);
  const evRule  = seqPages('/assets/img/valorant/docs/rules-roles-', 2);
  const evFmt   = seqPages('/assets/img/valorant/docs/format-', 6);
  const evReg   = seqPages('/assets/img/valorant/docs/registration-', 4, '.webp?v=2');

  /* Curated 28-page Game Art Portfolio:
     - 01 Cover + 02 Updated 3-Chapter TOC + 03..12 Hand-drawn Original Design
     - 13 Narrative Pre-research Divider + 6 Curated Latest Jinling Concept Plates (replaces old 14..17)
     - Character Asset Full Case (old 18..25) completely removed
     - 26 Updated "03.其他作品" Divider + 27..34 Studies, Sketches & Closing
  */
  const gameArtCuratedPages = [
    { src: '/assets/img/gameart/gameart-01.webp' },
    { src: '/assets/img/gameart/gameart-02.webp?v=12' }
  ]
    .concat(seqPages('/assets/img/gameart/gameart-', 13).slice(2)) // 03..13
    .concat([
      { src: '/assets/img/jinling-art/jinling-art-04.webp' },
      { src: '/assets/img/jinling-art/jinling-art-08.webp' },
      { src: '/assets/img/jinling-art/jinling-art-09.webp' },
      { src: '/assets/img/jinling-art/jinling-art-11.webp' },
      { src: '/assets/img/jinling-art/jinling-art-16.webp' },
      { src: '/assets/img/jinling-art/jinling-art-27.webp' },
      { src: '/assets/img/gameart/gameart-26.webp?v=12' }
    ])
    .concat(seqPages('/assets/img/gameart/gameart-', 34).slice(26)); // 27..34

  window.PORTFOLIO_DATA = {
    aiProxyUrl: 'https://cynthia-spider.vercel.app/api/ask',
    resumePdf: '/assets/pdf/莫心雅_综合简历.pdf?v=17',
    resumePreview: '/assets/img/resume-preview.webp?v=17',

    ui: {
      zh: {
        gutterWarn: '注意：装订线外，勿写答案；密封设计档案，请向下滚动翻阅',
        coverKicker: 'PERSONAL DESIGN ARCHIVE // 2026.12 · 腾讯 IEG 实习在岗',
        coverBigTitle: '莫心雅个人作品集',
        coverSubEn: 'CYNTHIA MO · GAME DESIGN & PRODUCTION PORTFOLIO',
        coverRole1: '游戏策划',
        coverRole2: '项目统筹',
        coverRole3: '视觉表达',
        coverHint: '正在开启个人设计档案 · 单击任意处直接进入 ↓',
        navOrigin: '实习与履历',
        navCards: '作品总目',
        navGame: '游戏与关卡',
        navPm: '统筹与赛事',
        navArt: '游戏美术',
        navSkills: '装备库',
        navAi: 'AI 问答',
        navContact: '联系我',
        bgmIdle: 'BGM · Sunflower',
        bgmPlaying: 'Playing · Sunflower',
        heroTag: '腾讯 IEG 光子工作室群实习在岗 · 深圳 / 武汉 · 2026.12',
        heroSubEn: 'MO XINYA · GAME DESIGN · PRODUCTION · VISUALS',
        heroRole1: '游戏策划',
        heroRole2: '项目统筹',
        heroRole3: '视觉表达',
        heroLine: '把系统、叙事与空间做成可玩的体验，用统筹与视觉推动想法<em>完整落地</em>。',
        heroScroll: '向下翻开设计卷宗 · 阅览全部作品 ↓',
        envBadge: 'PERSONAL ARCHIVE // 2026.12',
        envTitle: '莫心雅 · 综合简历档案袋',
        envSub: 'COMPREHENSIVE RESUME // 2026.12',
        envRole: '游戏策划（系统 · 关卡 · 叙事） · 项目统筹',
        envHint: '点击档案袋 · 抽出综合简历 →',
        remOpenPdf: '打开完整综合简历 PDF (2026.12) ↗',
        remCloseBtn: '关闭 [ESC]',
        marqueeText: '【系统与数值】核心玩法循环 · 15 级数值成长与对抗平衡  ✦  【关卡与空间】2D 平面 Layout · UE5 / Godot 3D 白盒与多维空间引导  ✦  【叙事与世界观】双人分屏非对称叙事 · 多分支关系网与群像演出  ✦  【项目统筹与视觉】多团队研发与赛事统筹 · 在线风险看板 · 概念美术与分镜宣发  ✦  ',
        originKicker: 'FILE SECTION 00 // TENCENT INTERNSHIP & EDUCATION',
        originTitle: '工作实习与教育履历',
        originTimeline: '2025 → 2026.10 → PRESENT · TENCENT IEG LIGHTSPEED BST · HUBEI UNIV. 1/120',
        originAnswerPrefix: '答：',
        posKicker: 'DESIGNER POSITIONING // 核心能力结构',
        posRoleMain: '游戏策划与设计',
        posThird1: '三分之一个系统与关卡',
        posThird2: '三分之一个叙事与视觉',
        posThird3: '三分之一个统筹与落地',
        posStamp: '核验通过',
        posStampSub: 'VERIFIED',
        cardsKicker: 'EXAMINATION INDEX // 卷面作品总目表',
        cardsTitle: '个人设计档案总目',
        cardsStudentK: '姓 名',
        cardsStudentV: '莫心雅 · Cynthia Mo',
        cardsMajorK: '方 向',
        cardsMajorV: '游戏策划（系统 · 关卡 · 叙事） · 项目统筹 · 视觉表达',
        cardsSubHint: '点按题号可直达对应章节 · 点按封面卡可翻卡速览，继续向下滚动即可通读全部 10 项档案',
        peel1Title: '游戏与关卡设计',
        peel1Sub: 'Game, Level & System Design · 01',
        peel1Arrow: '案例展示 · 01—05',
        peel2Title: '项目统筹与赛事活动',
        peel2Sub: 'Production, Kanban & Live Events · 02',
        peel2Arrow: '案例展示 · 06—09',
        peel3Title: '游戏美术与分镜档案',
        peel3Sub: 'Original Art, Jinling Concept & Storyboard · 03',
        peel3Arrow: '精选画集 · FILE 10',
        peel4Title: '装备库与玩家档案',
        peel4Sub: 'Tools, Workflow & Player Library · 04',
        peel4Arrow: '工具图标与游戏阅历',
        examReqLine: '命题要求：阐述核心设计解题思路，明确个人职责与协作边界，保持动线清晰、卷面完整。',
        handSolveTitle: '解题思路',
        roleBoxTitle: '个人贡献与协作边界',
        stripHint: '横向滑动翻阅 PDF 原页 · 点击任意页进入全屏连续审阅（支持键盘 ← / → 翻页）',
        skillsTitle: '装备库与协作管线',
        skillsSub: '悬停或点按下方任意图标，浮现工具名称与实战场景',
        playerTitle: '玩家阅历藏书卡 · PLAYER PROFILE',
        aiNoteKicker: 'ARCHIVE AI ASSISTANT // 在线档案问答台',
        aiNoteTitle: '关于我的作品、腾讯实习或团队分工，直接向我提问：',
        aiWelcome: '你好！这里是莫心雅作品集在线问答助手。可直接点击上方问题标签，或自由提问她的系统/叙事/关卡代表作、腾讯 IEG 实习经历、团队分工边界或最新综合简历。',
        aiPlaceholder: '输入问题：系统与叙事作品 / 腾讯实习 / 长夜守望者 / 综合简历…',
        aiSend: '提问 →',
        aiQuick: ['莫心雅目前在做什么？适合哪些方向？', '腾讯 IEG 实习主要负责什么？', '系统与叙事策划代表作有哪些？', '《长夜守望者》与《狸》的个人分工'],
        contactOpenK: 'OPEN TO // 求职与合作方向',
        contactOpenV: '游戏策划（系统 · 关卡 · 叙事） · 游戏项目统筹',
        statusKicker: 'CURRENT STATUS // 档案速览',
        statusLine1: '当前状态：腾讯 IEG 光子工作室群实习在岗（深圳 · 2026.10 起）',
        statusLine2: '院校背景：湖北大学 · 数字媒体艺术本科（2025–2029 · 专业排名 1/120）',
        statusLine3: '兴趣领域：系统机制与数值 · 分支与双人叙事 · 关卡空间 · 项目统筹',
        contactCopyHint: '点击复制邮箱',
        contactCopied: '已复制 ✓',
        contactResumeCta: '打开 2026.12 综合简历 PDF ↗',
        contactPreviewDossier: '抽出简历档案袋预览',
        contactCityHint: '深圳 / 武汉',
        footerCopy: '© 2026 莫心雅 CYNTHIA MO · 个人设计作品集 · 装订线内完整收录',
        cardModalJump: '直达下方完整章节 ↓',
        cardModalClose: '关闭速览 ✕',
        lbOpenPdf: '打开对应完整 PDF ↗',
        lbClose: '关闭 [ESC]'
      },
      en: {
        gutterWarn: 'NOTICE: DO NOT WRITE OUTSIDE THE BINDING LINE · SEALED DESIGN ARCHIVE · SCROLL DOWN TO INSPECT',
        coverKicker: 'PERSONAL DESIGN ARCHIVE // 2026.12 · TENCENT IEG INTERN',
        coverBigTitle: 'CYNTHIA MO PORTFOLIO',
        coverSubEn: 'MO XINYA · GAME DESIGN & PRODUCTION PORTFOLIO',
        coverRole1: 'Game Design',
        coverRole2: 'Production',
        coverRole3: 'Visual Art',
        coverHint: 'Unsealing Dossier · Click anywhere to enter ↓',
        navOrigin: 'Experience & CV',
        navCards: 'Index',
        navGame: 'Games & Levels',
        navPm: 'PM & Events',
        navArt: 'Game Art',
        navSkills: 'Toolkit',
        navAi: 'AI Q&A',
        navContact: 'Contact',
        bgmIdle: 'BGM · Sunflower',
        bgmPlaying: 'Playing · Sunflower',
        heroTag: 'TENCENT IEG LIGHTSPEED INTERN · SHENZHEN / WUHAN · 2026.12',
        heroSubEn: 'MO XINYA · GAME DESIGN · PRODUCTION · VISUALS',
        heroRole1: 'Game Design',
        heroRole2: 'Production',
        heroRole3: 'Visual Art',
        heroLine: 'Turning systems, narrative & space into playable experiences — driving ideas to <em>complete delivery</em>.',
        heroScroll: 'Scroll down to inspect all 10 case files ↓',
        envBadge: 'PERSONAL ARCHIVE // 2026.12',
        envTitle: 'Cynthia Mo · Resume Envelope',
        envSub: 'COMPREHENSIVE RESUME // 2026.12',
        envRole: 'Game Design (Systems · Level · Narrative) · Production',
        envHint: 'Click envelope to draw out Resume →',
        remOpenPdf: 'Open Full Comprehensive Resume PDF (2026.12) ↗',
        remCloseBtn: 'Close [ESC]',
        marqueeText: '[SYSTEMS & BALANCE] Core Gameplay Loops · 15-Lv Stat Curves & Combat Sim  ✦  [LEVEL & SPACE] 2D Layout · UE5 / Godot 3D Blockout & Multi-Sensory Guidance  ✦  [NARRATIVE] Split-Screen Co-op · Branching Worldbuilding  ✦  [PRODUCTION & VISUALS] Multi-Team Dev & Live Ops PM · Risk Kanban · Concept Art & Storyboards  ✦  ',
        originKicker: 'FILE SECTION 00 // TENCENT INTERNSHIP & EDUCATION',
        originTitle: 'Internship & Academic Record',
        originTimeline: '2025 → 2026.10 → PRESENT · TENCENT IEG LIGHTSPEED BST · HUBEI UNIV. 1/120',
        originAnswerPrefix: 'ANS:',
        posKicker: 'DESIGNER POSITIONING // CAPABILITY BREAKDOWN',
        posRoleMain: 'Game Design & Production',
        posThird1: '1/3 Systems & Level Design',
        posThird2: '1/3 Narrative & Visual Expression',
        posThird3: '1/3 Team Production & Delivery',
        posStamp: 'VERIFIED',
        posStampSub: 'ARCHIVE PASS',
        cardsKicker: 'EXAMINATION INDEX // COMPLETE WORKS TABLE',
        cardsTitle: 'Personal Design Archive Index',
        cardsStudentK: 'DESIGNER',
        cardsStudentV: 'Cynthia Mo (Mo Xinya)',
        cardsMajorK: 'TRACK',
        cardsMajorV: 'Game Design (Systems · Level · Narrative) · Production · Visuals',
        cardsSubHint: 'Click any item number to jump to its section · Click a cover card for quick summary, or scroll down to read all 10 files',
        peel1Title: 'GAME & LEVEL DESIGN',
        peel1Sub: 'Playable Levels, Topology & Systems · 01',
        peel1Arrow: 'Case Files · 01—05',
        peel2Title: 'PRODUCTION & LIVE EVENTS',
        peel2Sub: 'Game PM, Risk Kanban & Tournaments · 02',
        peel2Arrow: 'Case Files · 06—09',
        peel3Title: 'GAME ART & STORYBOARDS',
        peel3Sub: 'Original Illustrations & Concept Art · 03',
        peel3Arrow: 'Selected Plates · FILE 10',
        peel4Title: 'TOOLKIT & PLAYER PROFILE',
        peel4Sub: 'Engines, AI Pipeline & Game Library · 04',
        peel4Arrow: 'Icon Matrix & Shelves',
        examReqLine: 'Requirement: Articulate core design reasoning, spatial/system structure, and transparent team vs. solo ownership.',
        handSolveTitle: 'Design Reasoning',
        roleBoxTitle: 'My Contribution & Collaboration Boundary',
        stripHint: 'Scroll horizontally through original PDF pages · Click any page for fullscreen review (← / → keys supported)',
        skillsTitle: 'Toolkit & Workflow',
        skillsSub: 'Hover or tap any icon below to inspect tool name and practical usage',
        playerTitle: 'Player Library Index Card · PLAYER PROFILE',
        aiNoteKicker: 'ARCHIVE AI ASSISTANT // LIVE PORTFOLIO Q&A',
        aiNoteTitle: 'Ask anything about my game design works, Tencent internship, or team roles:',
        aiWelcome: 'Hello! Welcome to Cynthia Mo’s portfolio Q&A assistant. Click a prompt chip above or ask freely about her systems/narrative/level projects, Tencent IEG internship, collaboration boundaries, or 2026.12 resume.',
        aiPlaceholder: 'Ask: Systems & narrative works / Tencent internship / The Long Watch…',
        aiSend: 'Ask →',
        aiQuick: ['Current status & target roles?', 'What do you design at Tencent IEG?', 'Systems & narrative flagship works?', 'Role in The Long Watch & Lico?'],
        contactOpenK: 'OPEN TO // OPPORTUNITIES',
        contactOpenV: 'Game Design (Systems · Level · Narrative) · Game Production',
        statusKicker: 'CURRENT STATUS // SNAPSHOT',
        statusLine1: 'Current: Intern at Tencent IEG LIGHTSPEED STUDIOS (Shenzhen · Oct 2026–Present)',
        statusLine2: 'Education: BA Digital Media Art, Hubei Univ. (2025–2029 · Rank 1/120)',
        statusLine3: 'Interests: Gameplay Systems & Balance · Interactive Narrative · Level Design · PM',
        contactCopyHint: 'Click to copy email',
        contactCopied: 'Copied ✓',
        contactResumeCta: 'Open 2026.12 Comprehensive Resume PDF ↗',
        contactPreviewDossier: 'Draw Out Resume Preview',
        contactCityHint: 'Shenzhen / Wuhan',
        footerCopy: '© 2026 CYNTHIA MO (MO XINYA) · Personal Design Portfolio · Complete Scroll Edition',
        cardModalJump: 'Scroll to Full Case Study ↓',
        cardModalClose: 'Close Preview ✕',
        lbOpenPdf: 'Open Complete PDF ↗',
        lbClose: 'Close [ESC]'
      }
    },

    /* Hero 3 Archival Stamps — "腾讯" front and center! */
    heroStickers: [
      {
        badge: '腾讯在岗实习 · TENCENT',
        isPrimary: true,
        zhTitle: '腾讯 IEG · 游戏关卡策划实习',
        zhSub: '光子工作室群 BST · FPS PVP 开放世界 · Figma & UE',
        enTitle: 'TENCENT IEG · Level Design Intern',
        enSub: 'LIGHTSPEED BST · FPS PVP Open World · Figma & UE'
      },
      {
        badge: 'TENCENT CAMP No.1',
        zhTitle: '腾讯光核共创营 · 总分第一',
        zhSub: '光子工作室群一期优秀结业 · 湖北大学数媒 1/120',
        enTitle: 'Tencent Lightspeed Camp No.1',
        enSub: 'Distinguished Graduate · HUBU Rank 1/120'
      },
      {
        badge: '10 ARCHIVES',
        zhTitle: '9 项代表项目 + 原创美术集',
        zhSub: '双引擎实机落地 · 多项游戏与赛事团队协作及 8 人主策统筹',
        enTitle: '9 Core Projects + Art Portfolio',
        enSub: 'Playable UE5 & Godot Builds · Multi-Team Dev, Esports & 8-Person PM'
      }
    ],

    /* Section 01: Work & Education Record (University & Tencent ONLY — high school & art studio removed) */
    workAndOrigin: [
      {
        period: '2026.10 – 至今',
        enPeriod: '2026.10 – Present',
        isInternship: true,
        orgZh: '腾讯 IEG（互动娱乐事业群）· 光子工作室群 · BST 创想中心（深圳）',
        orgEn: 'Tencent IEG · LIGHTSPEED STUDIOS · BST Innovation Center (Shenzhen)',
        roleZh: '游戏关卡策划实习生 · FPS PVP 开放世界',
        roleEn: 'Level Design Intern · FPS PVP Open World',
        badgeZh: '腾讯在岗实习 · IN PROGRESS',
        badgeEn: 'TENCENT INTERNSHIP',
        bulletsZh: [
          '从 0 到 1 关卡平面设计（Figma 2D Layout）：从零独立设计一级路与二级路的串联互通结构——核心 POI 沿一级主动线分布，二级路承载隐藏小支线与环境小剧情；精细推敲 POI 间距疏密、路线折角合理性及现实建筑结构规律，避免玩家迷路或产生动线困惑。',
          'UE 白盒搭建与多维空间引导（UE Blockout）：在 UE 中进行地块 Block 设计、白盒摆放与结合 FPS PVP 玩法的地形塑造；综合利用光线、视觉差（视差）、地形起伏与声音建立自然无生硬箭头的空间引导。',
          '现实地标考据与方案迭代：围绕项目定位考据现实地点风貌、真实建筑动线与空间结构，提炼可结合核心玩法的地形与空间灵感库；日常与导师及主策高频对齐并迭代关卡方案。'
        ],
        bulletsEn: [
          '0-to-1 Level 2D Layout Design (Figma): Designed interconnected primary & secondary road layouts from scratch for an FPS PVP open world — anchoring major POIs on primary routes while tucking hidden side quests and micro-stories onto secondary paths; tuned POI spacing, turn angles and architectural logic to prevent disorientation.',
          'UE Blockout & Multi-Sensory Guidance: Built playable UE blockouts and combat terrain; orchestrated natural player guidance through lighting contrast, visual parallax, elevation and audio cues.',
          'Real-World Spatial Research & Iteration: Compiled architectural flow and location reference libraries tailored to gameplay mechanics, aligning and iterating daily with mentor and lead designers.'
        ]
      },
      {
        period: '2026',
        enPeriod: '2026',
        orgZh: '腾讯光子工作室群「光核共创营」一期',
        orgEn: 'Tencent LIGHTSPEED STUDIOS "Guanghe Co-Creation Camp" Cohort 1',
        roleZh: '优秀结业生',
        roleEn: 'Distinguished Graduate',
        badgeZh: '结业总分排名第一 · No.1',
        badgeEn: 'No.1 Overall Score'
      },
      {
        period: '2025 – 2029',
        enPeriod: '2025 – 2029',
        orgZh: '湖北大学 · 数字媒体艺术（本科）',
        orgEn: 'Hubei University · BA in Digital Media Art',
        roleZh: '游戏设计与数字媒体方向',
        roleEn: 'Game Design & Interactive Media',
        badgeZh: '专业排名 1/120 · 专业第一',
        badgeEn: 'Academic Rank 1/120 · 1st'
      }
    ],

    corePowers: [
      {
        zhT: '关卡空间与玩法机制设计',
        enT: 'Level Topology & Gameplay Systems',
        zhD: '从 Figma 一/二级路网 Layout、POI 疏密与折角推敲，到 UE5 / Godot 3D 白盒落地与光线/视差/声音引导；兼具双人非对称叙事与 MOBA 英雄数值对抗平衡能力。',
        enD: 'From Figma primary/secondary road layouts and POI spacing to playable UE5/Godot blockouts, multi-sensory spatial guidance, co-op narrative systems and MOBA balance.'
      },
      {
        zhT: '多团队研发协作与项目统筹',
        enT: 'Multi-Team Collaboration & Production',
        zhD: '在《长夜守望者》《狸的旅行日记》《无畏契约水友赛》等多个游戏研发与直播赛事项目中深度参与团队协作落地，并在《记忆当铺》《你就是系统》中两次担任 8 人团队主策划兼统筹；另独立推演游戏版本全周期 PM 方案并上线交互式风险看板。',
        enD: 'Collaborated closely across multiple game dev and live esports teams (The Long Watch, Lico’s Travel Diary, VALORANT Community Cup) to ship playable builds and broadcasts, twice led 8-person teams as Lead Designer & PM (Memory Pawnshop, You Are The System), and deployed a live version risk dashboard.'
      },
      {
        zhT: '视觉构图与人机协同制作',
        enT: 'Visual Staging & Human-Led AI',
        zhD: '扎实美术造型与分镜功底支撑空间草图、建筑合理性把控、宣传视觉与实机 PV 剪辑；坚持「AI 做杠杆，人做空间判断、取舍与实测验收」。',
        enD: 'Strong visual staging and storyboard skills ground architectural logic and PV editing — leveraging AI for speed while owning every creative trade-off and playtest check.'
      }
    ],

    /* 10 Standalone Projects (01–10) with Unified Calm Archival Covers */
    projects: [
      {
        id: 'jinling',
        num: '01',
        code: 'JINLING',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-jinling.webp?v=12',
        heroImg: '/assets/img/jinling-art/jinling-art-03.webp',
        catLabel: '游戏概念与双人机制设计',
        enCatLabel: 'Co-op Narrative & Systems Concept',
        title: '金陵残梦',
        enTitle: 'REMNANT DREAM OF JINLING',
        cardTagZh: '双人分屏叙事冒险 / 个人独立 / PC·Steam',
        cardTagEn: 'Split-Screen Co-op / Solo / PC·Steam',
        metaZh: '个人独立完成 · 策划 / 叙事 / 关卡 / 美术 / AI 工作流 · 2026.03 – 至今',
        metaEn: 'Solo Project · Design / Narrative / Levels / Art / AI Workflow · 2026.03 – Present',
        quoteZh: '“共入金陵旧梦，各得一双眼睛。”',
        quoteEn: '“Enter the old dream of Jinling together, each granted a different pair of eyes.”',
        examPromptZh: '已知《红楼梦》兼具严谨的家族兴衰结构与细腻的人物悲欢执念，如何在不堆砌生硬文本的前提下，将其转化为「必须双人配合、单视角无法通关」的 PC 双人协作冒险机制？',
        examPromptEn: 'Given Dream of the Red Chamber’s dual layers of structural fate and intimate emotion, how do we translate literature directly into an asymmetric 2-player split-screen mechanic rather than text-heavy exposition?',
        solveCirclesZh: ['石青 · 结构层视野', '温遇 · 情感层视野', '全程零外显 UI'],
        solveCirclesEn: ['Shi Qing · Structural View', 'Wen Yu · Emotional View', 'Zero-HUD Immersion'],
        solveStepsZh: [
          '（1）将文学双重视角直接转译为分屏信息差：同一座园林，石青看见机关齿轮与建筑结构因果，温遇看见残影记忆与情绪色彩，唯有实时口头拼合线索才能解开空间谜题。',
          '（2）去除传统好感度血条：在关键「对话与行动节点」暗中追踪【理解度 × 靠近度】双维坐标，自然导向四种关系结局；完成六章「人物困境 → 空间玩法」转译与《花冢未眠》垂直切片脚本。'
        ],
        solveStepsEn: [
          '(1) Translate literary duality into split-screen asymmetry: in the same courtyard, Shi Qing sees architectural mechanisms while Wen Yu sees emotional echoes — requiring verbal synthesis to progress.',
          '(2) Remove explicit HUD bars: track hidden [Understanding × Closeness] coordinates across dialogue nodes toward 4 endings, backed by a 6-chapter spatial breakdown and vertical-slice script.'
        ],
        solveFlowZh: '双视角信息差  →  口头协作解谜  →  隐式理解×靠近坐标  →  四种关系结局',
        solveFlowEn: 'Dual-View Asymmetry  →  Live Co-op Synthesis  →  Hidden Bond Matrix  →  4 Relationship Endings',
        summary: '以《红楼梦》为蓝本的双人协作叙事冒险游戏概念（PC / Steam）。两名玩家分屏操控代表理性的石青与代表感性的温遇——在同一世界看见两套真相，协作解放被困灵魂，以对话与行动选择决定关系走向。',
        enSummary: 'A two-player split-screen co-op narrative adventure concept (PC / Steam) inspired by Dream of the Red Chamber. Players control rational Shi Qing and empathetic Wen Yu, perceiving structural vs. emotional truths in the same space.',
        role: '100% 个人独立完成：概念框架、双视角非对称机制、关系坐标与四结局系统、六章关卡与多阶段心魔 Boss 转译、《花冢未眠》垂直切片脚本、35P 美术概念集、22P 概念 PPT、112s 动态分镜 PV 及交互导航站。',
        enRole: '100% solo ownership: core concept, split-screen mechanics, 4-ending relationship matrix, 6-chapter & Boss design, vertical-slice script, 35P art collection, 22P pitch deck, 112s animatic PV and interactive web hub.',
        video: '/assets/video/jinling-pv.mp4?v=14',
        poster: '/assets/img/posters/jinling-pv.jpg',
        videoLabel: '概念 PV · 112s · AI 动态分镜',
        enVideoLabel: 'Concept PV · 112s · AI Animatic Storyboard',
        highlights: [
          '双人分屏即叙事：石青·结构层 / 温遇·情感层两套真相，单视角无法通关',
          '双层真相缺一不可：「对话节点」按理解度 × 靠近度导向四种关系结局',
          '全程无 UI 沉浸呈现：六章「人物困境 → 玩法转译」关卡 + 多阶段心魔 Boss',
          '垂直切片落地：已产出《花冢未眠》完整垂直切片执行脚本'
        ],
        enHighlights: [
          'Split-screen AS narrative: structural vs. emotional truth — neither view can clear chapters alone',
          'Dialogue nodes track Understanding × Closeness toward 4 distinct relationship endings',
          'Zero-HUD immersion across 6 character-dilemma chapters + multi-phase inner-demon Boss',
          'Delivered complete playable vertical-slice script "Unresting Flower Mound"'
        ],
        docStrips: [
          { id: 'jl-art', title: '美术概念集 · 35P', enTitle: 'Art Concept Collection · 35P', pdf: '/assets/pdf/金陵残梦_游戏概念设计.pdf', pages: seqPages('/assets/img/jinling-art/jinling-art-', 35) },
          { id: 'jl-ppt', title: '概念 PPT 节选 · 22P', enTitle: 'Concept Deck · 22P', pdf: '/assets/pdf/金陵残梦_概念PPT.pdf', pages: seqPages('/assets/img/jinling-ppt/jinling-ppt-', 22) }
        ],
        links: [
          { label: '⚡ 进入交互式导航网站', enLabel: '⚡ Interactive Project Hub', href: 'https://cynthia-mo-ya.github.io/jinling-canmeng/', primary: true },
          { label: '完整概念设计文档 PDF', enLabel: 'Full Concept Design PDF', href: '/assets/pdf/金陵残梦_游戏概念设计.pdf' },
          { label: '概念 PPT PDF', enLabel: 'Concept Deck PDF', href: '/assets/pdf/金陵残梦_概念PPT.pdf' }
        ]
      },

      {
        id: 'longwatch',
        num: '02',
        code: 'LONG WATCH',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-longwatch.webp?v=12',
        heroImg: '/assets/img/longwatch/gallery-01.webp',
        catLabel: '团队完整可玩游戏 (Godot 4.7.2)',
        enCatLabel: 'Complete Playable Build (Godot 4.7.2)',
        title: '长夜守望者',
        enTitle: 'THE LONG WATCH · GODOT 4.7.2',
        cardTagZh: 'Godot 2.5D 动作生存肉鸽 / 大世界拓扑 · 3C · 叙事',
        cardTagEn: 'Godot 2.5D Survival Roguelite / Topology · 3C · Narrative',
        metaZh: '2026 开源游戏开发大赛 · 3 人团队 / 16 天完整开发 · 单人 2.5D 动作生存肉鸽 · Windows 独立可玩正式版',
        metaEn: '2026 Open-Source Game Contest · 3-Person Team / 16 Days · Solo 2.5D Action Survival Roguelite · Playable Windows Build',
        quoteZh: '“点燃八座烽火，替身后水乡望见黎明。”',
        quoteEn: '“Rekindle eight beacons so the canal town behind you may see the dawn.”',
        examPromptZh: '在 16 天极限研发周期内构建无缝连续 3D 河谷开放地图，如何同时解决「白昼自由探索不迷路、不空洞」与「入夜据点防守高重玩策略深度」两大关卡与系统命题？',
        examPromptEn: 'Within a 16-day dev cycle, how do we build a seamless 3D river valley where daytime exploration never feels lost or empty, while nighttime defense offers deep roguelite replayability?',
        solveCirclesZh: ['两级路网 + 4 条无死路回环', '73 处交互 POI 与 14 类巨器 3C', '16 条英文一字改字铸誓'],
        solveCirclesEn: ['2-Tier Roads + 4 Loops', '73 POIs & 14 Giant-Relic 3Cs', '16 Letter-Swap Oaths'],
        solveStepsZh: [
          '（1）空间路网防迷路：将陨王河谷划分为 4 大境域、8 主 3 支营地，用 35 盏主路路灯做串珠视觉引导，配合 4 条无死路回环路网与 3D 视线防遮挡校验，让玩家无需紧盯小地图也能顺畅推进。',
          '（2）白昼叙事收益合一 + 入夜规则改写：白昼排布 25 处活态奇遇（5 位旅人双人演出、10 只生灵告别）与 26 处战争/生活巨器 3C 交互；入夜以三式战技、烛影小灵及 SWORD→SWORE 等改字铸誓直接改写底层战斗规则。'
        ],
        solveStepsEn: [
          '(1) Anti-disorientation topology: structured 4 valley biomes and 8+3 camps around 35 main-road lantern breadcrumbs, 4 zero-dead-end loops and 3D camera occlusion checks.',
          '(2) Meaningful day-night loop: populated daytime routes with 25 living-world encounters & 14 giant-relic 3C mechanics, feeding nighttime lantern combat and 16 single-letter-swap oaths (SWORD → SWORE).'
        ],
        solveFlowZh: '35 盏路灯主路串珠  →  73 处 POI 探索整备  →  入夜提灯守火  →  一字改字铸誓构筑',
        solveFlowEn: '35 Lantern Breadcrumbs  →  73-POI Day Prep  →  Night Beacon Defense  →  Letter-Swap Oath Builds',
        summary: '围绕「守·望」主题打造的单人 2.5D 动作生存肉鸽，融合水乡堡垒防御、巨人战争遗迹与动作肉鸽流派构建。在无缝连续的 3D 陨王河谷大地图上逐站重燃 8 座主线营火与 3 处父亲旧营——白天探索整备、修建防线并触发活态奇遇，入夜提灯挥剑迎敌。',
        enSummary: 'A solo 2.5D action survival roguelite blending canal-town fortress defense, ancient giant-war relics and roguelite builds across a seamless 3D river valley in Godot 4.7.2.',
        role: '负责陨王河谷关卡拓扑与 73 处交互 POI 动线规划、25 处活态世界与 14 大类巨人遗物 3C 设计、300 年世界观与叙事设定、主动战技与烛影小灵体验打磨，并与队友共同剪辑打磨 5:30 宣传 PV。两位队友负责引擎架构、渲染管线、寻路性能优化与音频工程；开发中借助 AI 编程工具与 Tripo 辅助部分脚本与遗迹白盒，核心策划与实机验收由本人及团队主导。',
        enRole: 'Owned valley level topology & 73-POI routing, 25 living-world events & 14 giant-relic 3C systems, 300-year worldbuilding, combat-art & spirit-companion UX polish, and co-edited the 5:30 PV with teammates. Two teammates led engine architecture, rendering, pathfinding & audio; AI coding tools and Tripo assisted selected scripts and white-box relics.',
        video: '/assets/video/longwatch-pv.mp4?v=14',
        poster: '/assets/img/longwatch/video-poster.jpg',
        videoLabel: '正式版实机宣传 PV · 05:30（开场 CG / 昼夜循环 / 河谷探索 / 誓言改字 / 四大首领战）',
        enVideoLabel: 'Official Playable PV · 05:30 (Intro CG / Day-Night Loop / Valley Topology / Oaths / 4 Bosses)',
        highlights: [
          '无缝大世界与 73 处交互 POI：4 大境域、8 主 3 支营地、35 盏主路路灯串珠 + 4 条无死路回环，全图 3D 视线防遮挡落位',
          '活态河谷与 14 类巨人遗物 3C：5 位旅人委托双人演出、10 只生灵告别、10 处攀爬敲击点及 26 处巨器交互',
          '昼夜攻防与 16 条改字铸誓：三式主动战技、12 选 5 装备、烛影小灵九款 3D 装扮与 SWORD→SWORE 改字誓言'
        ],
        enHighlights: [
          'Seamless 3D world: 4 biomes, 8+3 camps, 35 lantern breadcrumbs + 4 loops across 73 sightline-verified POIs',
          'Living valley & 14 giant-relic 3Cs: 5 traveler duets, 10 creature farewells & 26 interactive colossi',
          'Day-night defense + 16 letter-swap oaths alongside 3 active combat arts and 9 spirit-companion 3D skins'
        ],
        ledgerNote: '独立免安装 Windows 64 位单文件正式版（448 MB）已随离线作品集交付，线上访客可通过邮件获取试玩包。',
        enLedgerNote: 'Standalone portable 64-bit Windows build (448 MB) is packaged with the offline portfolio and available via email request.',
        gallery: seqPages('/assets/img/longwatch/gallery-', 10),
        docStrips: [
          { id: 'lw-all', title: '全部项目文档 · 10P', enTitle: 'All Project Docs · 10P', pdf: '/assets/pdf/longwatch/长夜守望者_关卡与系统设计文档.pdf', pages: [].concat(lwBrief, lwLevel, lwNarr) },
          { id: 'lw-lvl', title: '关卡与系统设计 · 5P', enTitle: 'Level & System Doc · 5P', pdf: '/assets/pdf/longwatch/长夜守望者_关卡与系统设计文档.pdf', pages: lwLevel },
          { id: 'lw-nar', title: '世界观与叙事设定 · 3P', enTitle: 'World & Narrative · 3P', pdf: '/assets/pdf/longwatch/长夜守望者_世界观与叙事设定集.pdf', pages: lwNarr }
        ],
        links: [
          { label: '阅读关卡与系统设计文档 PDF', enLabel: 'Level & System Design PDF', href: '/assets/pdf/longwatch/长夜守望者_关卡与系统设计文档.pdf', primary: true },
          { label: '阅读世界观与叙事设定集 PDF', enLabel: 'World & Narrative Bible PDF', href: '/assets/pdf/longwatch/长夜守望者_世界观与叙事设定集.pdf' },
          { label: '阅读项目说明 PDF', enLabel: 'Project Overview PDF', href: '/assets/pdf/longwatch/长夜守望者_项目说明.pdf' },
          { label: '联系获取 Windows 试玩版 (448MB)', enLabel: 'Request Windows Build via Email', href: 'mailto:2062491054@qq.com?subject=The%20Long%20Watch%20Windows%20Build' }
        ]
      },

      {
        id: 'lico',
        num: '03',
        code: 'LICO DIARY',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-lico.webp?v=12',
        heroImg: '/assets/img/lico/promo-2.webp',
        catLabel: '团队游戏 Demo 研发',
        enCatLabel: 'Team Playable Windows Demo',
        title: '狸的旅行日记',
        enTitle: "LICO'S TRAVEL DIARY",
        cardTagZh: '团队游戏 Demo / AI 美术构图 · 共同策划 · 宣传剪辑',
        cardTagEn: 'Team Windows Demo / AI Art Prompts · Co-Design · PV',
        metaZh: '2026.08.15 — 09.15 · 腾讯游戏创作大赛初赛投递作品 · 团队 Windows Demo',
        metaEn: 'Aug 15 – Sep 15, 2026 · Tencent Game Creation Competition Submission · Team Windows Demo',
        quoteZh: '“和狸一起出发，抵达自己的远方。”',
        quoteEn: '“Set off with Lico and arrive at your own faraway.”',
        examPromptZh: '当玩家输入任意一句关于「远方」的自然语言想象时，如何在 1 个月团队开发周期内，保证 AI 实时生成的旅行场景在镜头构图与画风上保持高度统一且易于评审快速理解？',
        examPromptEn: 'When players type free-form wishes about an imagined destination, how do we ensure consistent scene composition across AI-generated views and ship a clear playable demo within one month?',
        solveCirclesZh: ['构图拆解为结构化词库', '许愿 → 游览 → 拍照 → 书画闭环', '单月最小可演示范围收敛'],
        solveCirclesEn: ['Composition-to-Prompt System', 'Wish → Travel → Photo → Letter', '1-Month Playable Scope'],
        solveStepsZh: [
          '（1）用画面构图法则约束生成随机性：将远中近景层次、视线焦点与色彩冷暖整理成结构化提示词模板（10 页专项规范），让每次旅途风景都有稳定的画面组织依据。',
          '（2）收敛单月可玩闭环并协同呈现：与队友共同聚焦「许愿出发、场景互动拍照、信件与画作陪伴」核心体验，与队友共同制作 8P 宣传 PPT 并在队友初版视频基础上共同迭代剪辑 1:58 讲解视频。'
        ],
        solveStepsEn: [
          '(1) Constrain generative variance via staging rules: codified foreground/midground depth, focal routing and palette rules into a 10-page reusable prompt framework.',
          '(2) Converge on a 1-month playable loop (wishing, scenic photography, letters & paintings) and co-produce the 8P pitch deck and 1:58 narrated walkthrough with teammates.'
        ],
        solveFlowZh: '玩家输入远方心愿  →  结构化构图词库渲染  →  游览拍照与书信陪伴  →  完整 Demo 交付',
        solveFlowEn: 'Player Faraway Wish  →  Structured Prompt Staging  →  Photo & Letter Companionship  →  Playable Demo',
        summary: '输入一句关于「远方」的想象，和狸一起出发，在旅途中欣赏幻想风景、拍照留念，并通过信件与画作建立陪伴。团队将这一设想做成 Windows Demo，提交腾讯游戏创作大赛初赛。',
        enSummary: 'Enter a sentence describing an imagined faraway and travel with Lico: explore fantasy scenery, take keepsake photos and exchange letters and drawings in our team Windows demo.',
        role: '主要负责 AI 美术方向的构图与提示词体系，参与团队共同策划与后续构想，并与队友共同制作宣传 PPT 及协同剪辑讲解视频（在队友初版基础上迭代完善）。最初设想由何旭提出，场景与动画由其他队友推进实现。',
        enRole: 'Focused on composition rules & prompt systems for AI-assisted art, contributed to collaborative planning, and co-produced the pitch deck and 1:58 walkthrough video (iterating on a teammate’s initial cut). Initial concept by He Xu; scenes & animation by teammates.',
        video: '/assets/video/lico-walkthrough.mp4?v=14',
        poster: '/assets/img/lico/video-poster.jpg',
        videoLabel: 'Demo 实机讲解视频 · 01:58（许愿、场景游览、拍照与书画互动演示）',
        enVideoLabel: 'Demo Walkthrough · 01:58 (Wishing, Touring, Photography & Letter/Painting Loop)',
        highlights: [
          '把构图转成可复用提示词：整理构图特征、适用场景与画风，让场景生成具备清晰视觉组织依据',
          '参与团队构想与取舍：围绕远方、陪伴与旅行回忆协同收敛一个月内可完整演示的 Demo 范围',
          '让玩法一眼能被看懂：与队友共同制作宣传 PPT 与迭代剪辑讲解视频，清晰呈现核心循环'
        ],
        enHighlights: [
          'Turned visual staging patterns into reusable prompt templates for cohesive scene generation',
          'Co-scoped companionship mechanics into a polished 1-month playable Windows submission',
          'Co-produced the presentation deck and narrated video walkthrough for rapid reviewer comprehension'
        ],
        ledgerNote: '团队策划文档完整记录了设计目标与长线规划（共建、名迹维护及聚落等长线机制属策划规划范围，Demo 实机内容见上方视频）；因涉及 API Key 配置，试玩包需邮件联系获取。',
        enLedgerNote: 'Team design docs record both demo features and longer-term settlement plans (see video for live demo scope); Windows build available on request due to API key configuration.',
        gallery: [
          { src: '/assets/img/lico/promo-1.webp' },
          { src: '/assets/img/lico/promo-2.webp' },
          { src: '/assets/img/lico/promo-3.webp' }
        ],
        docStrips: [
          { id: 'lc-all', title: '全部项目文档 · 37P', enTitle: 'All 7 Documents · 37P', pdf: '/assets/pdf/lico/宣传PPT.pdf', pages: [].concat(licoPres, licoComp, licoGdd, licoLet, licoChar, licoInsp, licoMus) },
          { id: 'lc-ppt', title: '宣传 PPT · 8P', enTitle: 'Pitch Deck · 8P', pdf: '/assets/pdf/lico/宣传PPT.pdf', pages: licoPres },
          { id: 'lc-cmp', title: '构图提示词整理 · 10P', enTitle: 'Composition Prompts · 10P', pdf: '/assets/pdf/lico/构图提示词整理.pdf', pages: licoComp },
          { id: 'lc-gdd', title: '游戏主策划案 · 9P', enTitle: 'Main GDD · 9P', pdf: '/assets/pdf/lico/游戏主策划案.pdf', pages: licoGdd },
          { id: 'lc-sub', title: '书画 / 宠物 / 词库 / 音乐 · 10P', enTitle: 'Sub-Specs & Lexicons · 10P', pdf: '/assets/pdf/lico/书画模块策划.pdf', pages: [].concat(licoLet, licoChar, licoInsp, licoMus) }
        ],
        links: [
          { label: '宣传 PPT PDF', enLabel: 'Pitch Deck PDF', href: '/assets/pdf/lico/宣传PPT.pdf', primary: true },
          { label: '构图提示词整理 PDF', enLabel: 'Composition Prompts PDF', href: '/assets/pdf/lico/构图提示词整理.pdf' },
          { label: '游戏主策划案 PDF', enLabel: 'Main GDD PDF', href: '/assets/pdf/lico/游戏主策划案.pdf' },
          { label: '书画模块策划 PDF', enLabel: 'Letter & Painting PDF', href: '/assets/pdf/lico/书画模块策划.pdf' },
          { label: '宠物形象需求 PDF', enLabel: 'Companion Brief PDF', href: '/assets/pdf/lico/宠物形象需求.pdf' },
          { label: '灵感词库 PDF', enLabel: 'Inspiration Lexicon PDF', href: '/assets/pdf/lico/灵感词库.pdf' },
          { label: 'AI 音乐提示词 PDF', enLabel: 'AI Music Prompts PDF', href: '/assets/pdf/lico/AI音乐提示词.pdf' },
          { label: '联系获取 Demo', enLabel: 'Request Demo via Email', href: 'mailto:2062491054@qq.com?subject=Lico%20Demo%20request' }
        ]
      },

      {
        id: 'farm',
        num: '04',
        code: 'HAUNTED FARM',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-farm.webp?v=12',
        heroImg: '/assets/img/posters/farm.jpg',
        catLabel: 'UE5.8 关卡设计与白盒落地',
        enCatLabel: 'UE5.8 Level Design & Blockout',
        title: '闹鬼农场',
        enTitle: 'HAUNTED FARM · UE5.8 WHITE-BOX',
        cardTagZh: 'UE5.8 关卡白盒 / 个人独立 / 无箭头灯光动线引导',
        cardTagEn: 'UE5.8 Level Blockout / Solo / Lighting & Sightline Guidance',
        metaZh: '个人独立完成 · 关卡设计 / UE5.8 白盒搭建与蓝图实现 · 寻物解谜 + 轻战斗 · 2026.06',
        metaEn: 'Solo Project · Level Design / UE5.8 White-box & Blueprints · Exploration + Light Combat · 2026.06',
        quoteZh: '“让老莫安息，让农场重新活过来。”',
        quoteEn: '“Help Old Mo rest, and let the farm breathe again.”',
        examPromptZh: '在一张 150×150m 固定夜晚箱庭地图中，完全禁用屏幕任务箭头，如何依靠地形高度差、观察点视线与灯光语义引导玩家不迷路地找齐 6 件遗物，并使空间难度递进与叙事高潮合一？',
        examPromptEn: 'In a 150×150m permanent-night level with zero HUD quest arrows, how do we guide players cleanly across 6 memory relics while uniting spatial difficulty with emotional climax?',
        solveCirclesZh: ['高处观察点视线锚定', '金 / 青 / 暖三色灯光语义', '海拔高度 = 情感与难度曲线'],
        solveCirclesEn: ['High Vantage Sightlines', 'Gold / Cyan / Warm Light Cues', 'Elevation = Emotion & Difficulty'],
        solveStepsZh: [
          '（1）叙事弧线决定空间垂直排布：将鬼魂老农老莫一生「希望→相爱→成家→失去→孤独→释怀」六段记忆，映射为由低洼农田到最高处风车顶的立体爬升动线。',
          '（2）成体系防迷路引导 + 全蓝图验证：建立三类灯光语言（金光=终局风车 / 青光=遗物交互点 / 暖光=安全主路径）配合 NPC 提示兜底；用 UE5.8 蓝图完整跑通收集计数、守门恶灵轻战斗与「破晓天光复苏」结局。'
        ],
        solveStepsEn: [
          '(1) Narrative arc shapes vertical topology: mapped Old Mo’s 6 life memories onto a rising spatial climb from low farmland up to the culminating windmill peak.',
          '(2) Systematic arrow-free guidance + Blueprint closure: paired vantage sightlines with 3 lighting semantics (Gold=Finale / Cyan=Relic / Warm=Route), implementing collection, combat and Dawn Revival lighting transition in UE5.8 Blueprints.'
        ],
        solveFlowZh: '入口高地远眺金光风车  →  暖光主路串联分区  →  青光锁定 6 件遗物  →  风车顶集齐触发破晓',
        solveFlowEn: 'Entry Vantage Overlooks Windmill  →  Warm Path Routing  →  Cyan Relic Cues  →  Dawn Revival Finale',
        summary: '一张 150×150m 固定夜晚、微恐治愈的 UE5.8 可玩白盒关卡。玩家扮演闯入农场的旅人，帮鬼魂老农老莫找回散落各处的 6 件遗物、6 段记忆，集齐后触发夜色农场破晓复活结局。',
        enSummary: 'A playable 150×150m permanent-night UE5.8 white-box level where players recover 6 memory relics for ghost farmer Old Mo, culminating in a Blueprint-driven dawn revival.',
        role: '100% 个人独立完成：平面 Layout 与动线规划、三色灯光指引体系、UE5.8 地形与建筑白盒摆放、收集/轻战斗/破晓结局蓝图逻辑实现、设计文档及实机解说走查录屏。',
        enRole: '100% solo ownership: 2D layout & routing, 3-tier lighting guidance system, UE5.8 blockout construction, gameplay Blueprints, 9P design doc and narrated capture.',
        video: '/assets/video/farm-walkthrough.mp4?v=14',
        poster: '/assets/img/posters/farm.jpg',
        videoLabel: '关卡解说录屏 · UE5.8 白盒实机走查与破晓结局演示',
        enVideoLabel: 'Narrated Walkthrough · UE5.8 White-box Playtest & Dawn Finale',
        highlights: [
          '叙事即关卡骨架：老莫一生六段情感弧线决定 6 件遗物由低到高、由易到难的空间摆放',
          '集齐遗物·破晓复活：全部归位后实时触发黎明天光切换，给足通关情绪释放感',
          '无任务箭头自然引导：高处观察点、金/青/暖三色灯光语义、动作教学曲线与防迷路兜底',
          '蓝图落地与诚实取舍：核心玩法循环全部蓝图跑通，坚持「宁可少而完整，不做多而半残」'
        ],
        enHighlights: [
          'Narrative AS level skeleton: 6 relics ascend in elevation & challenge alongside Old Mo’s life arc',
          'Dawn Revival finale dynamically transitions permanent night into sunrise upon full collection',
          'Arrow-free spatial guidance via vantage sightlines, Gold/Cyan/Warm light semantics & pacing curve',
          'Complete playable Blueprint loop prioritizing cohesive finish over unpolished scope bloat'
        ],
        docStrips: [
          { id: 'fm-doc', title: '关卡设计完整文档 · 9P', enTitle: 'Level Design Document · 9P', pdf: '/assets/pdf/闹鬼农场_关卡设计文档.pdf?v=2', pages: seqPages('/assets/img/farm/farm-', 9, '.webp?v=2') }
        ],
        links: [
          { label: '📄 打开完整关卡设计文档 PDF (9P)', enLabel: '📄 Open Full Level Design PDF (9P)', href: '/assets/pdf/闹鬼农场_关卡设计文档.pdf?v=2', primary: true }
        ]
      },

      {
        id: 'moba',
        num: '05',
        code: 'MAKAVI',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-moba.webp?v=13',
        heroImg: '/assets/img/moba/moba-hero.webp?v=13',
        catLabel: 'MOBA 英雄机制与数值对抗平衡',
        enCatLabel: 'MOBA Champion Kit & Numerical Balance',
        title: '玛卡薇 · 缚命船医',
        enTitle: 'MAKAVI · THE LIFEBOUND SHIP-SURGEON',
        cardTagZh: '英雄机制设计 / 个人独立 / 15 级数值表与平衡模拟',
        cardTagEn: 'Champion Systems / Solo / 15-Lv Stat Curves & Balance Sim',
        metaZh: '个人独立完成 · 原创英雄机制、1–15 级数值框架与四步平衡模拟评估 · 2026.06',
        metaEn: 'Solo Project · Original Champion Kit, Level 1–15 Numerical Tables & 4-Step Balance Simulation · 2026.06',
        quoteZh: '“你死不了——今天，我替你扛。”',
        quoteEn: '“You won’t die today — I’ll take the blow.”',
        examPromptZh: '传统附身型软辅（如悠米）普遍陷入「极低个人操作能动性 ↔ 极高团队滚雪球影响力」的平衡死结。如何在手游保护辅生态中原创一名兼具高博弈操作感与清晰敌我反制空间的承伤型辅助？',
        examPromptEn: 'Traditional attach-enchanters suffer from "ultra-low individual agency ↔ ultra-high snowball impact." How do we design a protective mobile support with high interactive skill expression and fair counterplay?',
        solveCirclesZh: ['1290 场悠米一手痛点拆解', '大招 R 替死契 50/65/80% 转伤', '对局模拟四步平衡验证'],
        solveCirclesEn: ['1,290-Match Yuumi Teardown', 'Ult R 50/65/80% Lethal Transfer', '4-Step Simulated Balance Pass'],
        solveStepsZh: [
          '（1）精准切入保护辅空白生态位：基于国服 1290 场一手对局拆解，摒弃无脑不可选中挂机，设计招牌大招 R「替死契」——将队友本会致死的伤害按 50/65/80% 转移至自身，迫使双方围绕走位距离与斩杀阈值深度博弈。',
          '（2）严控功率预算与四步模拟验算：制定 1–15 级全技能数值成长表（只让 R 保持峰值强度，其余技能压平上限做足下限），搭建对局模拟环境按「基础对标→木桩→全对局→调参预案」验证不过强、不挤占。'
        ],
        solveStepsEn: [
          '(1) Fill an open protective-support niche: replacing untargetable passivity with signature Ultimate "Death Pact (R)" transferring 50/65/80% of lethal ally damage onto Makavi with clear range & timing counterplay.',
          '(2) Strict power-budget allocation + 4-stage balance modeling: concentrated peak power in R across level 1–15 stat tables, validated via baseline benchmark → dummy → match simulation → tuning contingencies.'
        ],
        solveFlowZh: '1290 场对标拆解  →  原创承伤转移机制 R  →  15 级功率梯度建模  →  四步模拟校准反制窗口',
        solveFlowEn: '1,290-Match Teardown  →  Lethal-Transfer Ult R  →  15-Lv Power Budget  →  4-Step Balance Calibration',
        summary: '围绕《英雄联盟手游》辅助生态完成的原创功能型辅助设计方案。先从故事、美术、机制三维度拆解全游戏最难平衡的软辅「悠米」，提炼结构性矛盾；再据此原创「缚命船医·玛卡薇」，给出完整五技能机制、15 级数值表与四步对抗平衡评估。',
        enSummary: 'An original Wild Rift guardian-support design built upon a 1,290-match teardown of Yuumi’s agency-vs-impact dilemma, shipping a complete 5-ability kit, level 1–15 numerical curves and 4-step balance simulation.',
        role: '100% 个人独立完成：1290 场对标英雄拆解、原创世界观/美术/台词设定、五技能机制与反制设计、1–15 级数值框架，以及对局模拟四步平衡评估（全案 25 页）。',
        enRole: '100% solo ownership: benchmark teardown, lore/art/VO direction, 5-ability kit & counterplay rules, level 1–15 stat tables, and 4-stage simulated balance evaluation (25 pages).',
        highlights: [
          '从一手体验到原创命题：1290 场实打经验提炼「低能动性 ↔ 高影响力」结构矛盾作为设计锚点',
          '招牌大招 R「替死契」承伤转移：把队友致死伤按 50/65/80% 接到自身，补齐保护辅博弈空位',
          '完整数值框架 + 15 级加点：五技能逐项给出伤害/CD/蓝耗/护盾成长与清晰功率梯度',
          '四步建模平衡评估：按基础对标 → 木桩 → 全对局模拟 → 调整预案闭环验证强度边界'
        ],
        enHighlights: [
          '1,290-match firsthand enchanter teardown anchors the core agency-vs-impact design thesis',
          'Signature R "Death Pact" intercepts 50/65/80% lethal ally damage with clear counterplay windows',
          'Complete level 1–15 damage, cooldown, mana and shielding tables with disciplined power budgeting',
          '4-step balance simulation pass with pre-authored buff/nerf tuning levers'
        ],
        docStrips: [
          { id: 'mb-doc', title: '英雄设计与平衡评估完整文档 · 25P', enTitle: 'Champion Design & Balance Doc · 25P', pdf: '/assets/pdf/MOBA英雄设计_玛卡薇.pdf', pages: seqPages('/assets/img/moba/moba-', 25) }
        ],
        links: [
          { label: '📄 打开完整英雄设计文档 PDF (25P)', enLabel: '📄 Open Full Champion Design PDF (25P)', href: '/assets/pdf/MOBA英雄设计_玛卡薇.pdf', primary: true }
        ]
      },

      {
        id: 'aipm',
        num: '06',
        code: 'AI × GAME PM',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-aipm.webp?v=13',
        heroImg: '/assets/img/aipm/aipm-hero.webp?v=13',
        catLabel: '游戏版本项目管理与在线风险看板',
        enCatLabel: 'Game Version PM & Live Risk Kanban',
        title: 'AI 赋能游戏项目管理',
        enTitle: 'AI-EMPOWERED GAME PROJECT MANAGEMENT',
        cardTagZh: '游戏版本项目管理 / 全链路推演 / 已上线风险看板',
        cardTagEn: 'Game Version PM / Full-Lifecycle Playbook / Live Kanban',
        metaZh: '个人独立完成 · 游戏版本项目管理全链路方案与在线风险看板 · 蓝本：英雄联盟手游 7.1「全速竞逐」 · 2026',
        metaEn: 'Solo Project · Full-Lifecycle Game Version PM Playbook & Live Risk Dashboard · Wild Rift 7.1 · 2026',
        quoteZh: '“AI 做杠杆，不做拐杖。”',
        quoteEn: '“AI as leverage, never a crutch.”',
        examPromptZh: '当版本冲刺期同时爆发「核心人力突发缺口、高优需求临时插入、既有范围膨胀」三项并发危机时，游戏 PM 如何避免拍脑袋救火，建立一套可量化预警、资源一本账的冲刺治理体系？',
        examPromptEn: 'When a version sprint faces simultaneous staffing gaps, urgent feature insertions and scope creep, how does a Game PM unify triage into a single transparent ledger and early-warning system?',
        solveCirclesZh: ['48h 快速接手 SOP', '紧急度 × 影响面资源一本账', '已上线一屏式风险看板'],
        solveCirclesEn: ['48h Onboarding SOP', 'Urgency × Impact Unified Ledger', 'Live Single-Screen Risk Kanban'],
        solveStepsZh: [
          '（1）合并孤立救火为资源一本账：沿「快速接手→冲刺分诊→复盘规划」全链路，按【紧急度 × 玩家影响面】把人力、需求、范围三起冲突排成同一套可落地排期与变更纪要。',
          '（2）把文档变成实时决策工具：独立设计并部署上线 Vercel「版本风险与进度看板」，一屏收敛里程碑进度、三大高优风险灯号与社区舆情健康度；全过程坚持一手信源交叉核验。'
        ],
        solveStepsEn: [
          '(1) Unify isolated crises into one resource ledger: triaged staffing, feature insertion and scope creep together via an [Urgency × Player Impact] matrix, complete with change-review minutes and 3-month roadmap.',
          '(2) Ship live operational tooling: deployed an interactive Version Risk & Progress Dashboard on Vercel converging milestone status, top-3 risk triggers and community sentiment on one screen.'
        ],
        solveFlowZh: '项目认知地图 + 48h 上手  →  三大冲突一本账分诊  →  在线风险看板实时预警  →  复盘与三月 Roadmap',
        solveFlowEn: 'Cognition Map & 48h SOP  →  Unified 3-Crisis Triage  →  Live Risk Kanban  →  Retro & 3-Mo Roadmap',
        summary: '以《英雄联盟手游》7.1「全速竞逐」版本为蓝本，沿「快速接手 → 冲刺管理 → 复盘规划」全链路构建游戏项目管理方案：包含项目认知地图、48h 上手 SOP、冲刺期三冲突决策、需求变更会议纪要、版本复盘框架与三个月 Roadmap，并落地一块已上线的「版本风险与进度看板」。',
        enSummary: 'A full-lifecycle Game PM system modeled on Wild Rift 7.1: cognition map, 48h onboarding SOP, triple-conflict sprint triage, change-review minutes, retro framework, 3-month roadmap and a live deployed risk dashboard.',
        role: '100% 个人独立完成：项目认知地图、48h 接手 SOP、冲刺期冲突分诊方案、变更纪要、复盘与 Roadmap 推演，以及借助 AI 搭建并上线交互式版本风险看板（全过程人机核验记录完整归档）。',
        enRole: '100% solo ownership: cognition map, 48h SOP, unified sprint conflict resolution, change minutes, retro & roadmap, plus building and deploying the live Vercel risk dashboard.',
        highlights: [
          '全链路 PM 方案：认知地图、48h 上手 SOP、冲刺分诊、复盘框架与三个月 Roadmap 一气贯通',
          '一屏收敛的在线看板：进度、三大高优风险与舆情健康度实时可视化，已部署上线 Vercel',
          '冲突分诊·资源一本账：以「紧急度 × 影响面」把人力/需求/范围三案排成一个整体冲刺方案',
          'AI 做杠杆不做拐杖：一手信源优先、双源交叉核验、敢列推演局限，AI 出备选、人拍板校正'
        ],
        enHighlights: [
          'End-to-end PM lifecycle from 48h onboarding SOP through sprint triage to 3-month roadmap',
          'Live Vercel dashboard converging milestone progress, top-3 risk indicators and community sentiment',
          'Unified Urgency × Impact resource ledger resolving 3 concurrent sprint conflicts coherently',
          'Strict human-in-the-loop verification with primary sources and explicit boundary notes'
        ],
        docStrips: [
          { id: 'pm-doc', title: '全流程项目管理交付文档 · 17P', enTitle: 'Full PM Deliverable Deck · 17P', pdf: '/assets/pdf/AI赋能游戏项目管理.pdf', pages: seqPages('/assets/img/aipm/aipm-', 17) }
        ],
        links: [
          { label: '⚡ 打开在线版本风险看板', enLabel: '⚡ Open Live Risk Dashboard', href: 'https://cynthia-mo-ya.github.io/lol-risk-dashboard/', primary: true },
          { label: '📄 打开完整 PM 交付文档 PDF (17P)', enLabel: '📄 Open Full PM Deliverable PDF (17P)', href: '/assets/pdf/AI赋能游戏项目管理.pdf' }
        ]
      },

      {
        id: 'events',
        num: '07',
        code: 'VALORANT CUP',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-valorant.webp?v=13',
        heroImg: '/assets/img/valorant/live-cover.webp',
        catLabel: '赛事策划、社群运营与直播落地',
        enCatLabel: 'Live Tournament, Community & Broadcast',
        title: '无畏契约娱乐水友赛',
        enTitle: 'VALORANT COMMUNITY CUP',
        cardTagZh: '三日直播赛事 / 团队共创 / 视觉宣发 · 社群 · 集锦剪辑',
        cardTagEn: '3-Day Streamed Cup / Team Co-op / Visuals · Ops · Reel',
        metaZh: '团队赛事策划、社群运营与直播落地 · 2026.06.25 — 06.27 · 抖音全程直播',
        metaEn: 'Team Tournament Planning, Community Ops & Douyin Livestream · June 25–27, 2026',
        quoteZh: '“无畏集结，欢乐对决。”',
        quoteEn: '“Gather fearless, clash for fun.”',
        examPromptZh: '面向真实玩家社群筹备一场连续三天的线上电竞娱乐赛，如何在执行人力临时减员（8 人变 7 人）与解说缺口突发情况下，精准控制招募规模并保障报名、对阵、直播与赛后传播零掉链？',
        examPromptEn: 'Organizing a 3-day live community esports cup amid a mid-prep crew departure (8→7) and a caster gap, how do we match outreach scale to capacity and ship every matchday smoothly?',
        solveCirclesZh: ['按承接力锁定 3 大社群投放', '33 人报名 / 30 人确认 / 3 天赛程', '补位二解 + 抖音直播 + 9:16 集锦'],
        solveCirclesEn: ['Capacity-Matched 3-Group Outreach', '33 Signups / 30 Confirmed / 3 Days', 'Caster Fill + Douyin Live + 9:16 Reel'],
        solveStepsZh: [
          '（1）让宣传口径匹配团队承接力：综合评估赛程长度与裁判工作量，聚焦三个核心玩家社群精准投放，达成 33 人登记（30 人确认参赛、2 人替补、1 人未确认）的健康对阵规模。',
          '（2）突发减员无缝补位：1 名成员中途退出后团队快速重分任务；本人承担主要招募长图/赛程图/倒计时海报制作、比赛群组织公告、协调同学补齐第二解说，并剪辑 9 分 16 秒赛后高光集锦。'
        ],
        solveStepsEn: [
          '(1) Match outreach to operational capacity: targeted 3 core player communities to hit an optimal 33-signup / 30-confirmed bracket across 3 matchdays.',
          '(2) Agile crew & caster coverage: redistributed tasks cleanly after an 8th member exited; produced primary posters/schedules, ran match groups, recruited the second commentator and edited the 9:16 highlight reel.'
        ],
        solveFlowZh: '三社群精准招募 (33 人)  →  06.25 海选 / 06.26 小组 / 06.27 总决直播  →  二解补位  →  9:16 集锦归档',
        solveFlowEn: '3-Group Recruitment (33)  →  3-Day Quals / Groups / Finals Stream  →  Caster Coverage  →  9:16 Reel',
        summary: '从多次语音共同策划，到三个玩家社群招募、三日赛程推进、抖音直播测试与赛后 9 分 16 秒高光集锦，与队友一起将一场面向真实玩家的无畏契约娱乐水友赛完整落地。',
        enSummary: 'From team planning to targeted recruitment across three player communities, three live matchdays on Douyin and a 9m16s post-event highlight reel.',
        role: '参与团队共同策划；承担主要报名长图、赛程图与倒计时视觉制作；负责报名及比赛社群组织、群公告发布同步；剪辑 9 分 16 秒赛事集锦；协调同学补充第二位直播解说。',
        enRole: 'Co-planned format; designed primary recruitment, schedule & countdown graphics; organized registration & match groups; posted announcements; edited the 9:16 highlight video; recruited the second caster.',
        video: '/assets/video/valorant-highlights.mp4?v=14',
        poster: '/assets/img/valorant/video-poster.jpg',
        videoLabel: '三日赛事完整高光与趣味集锦 · 09:16',
        enVideoLabel: '3-Day Tournament Highlights & Fun Moments · 09:16',
        eventLedger: {
          stats: [
            { kZh: '报名登记', kEn: 'Registered', v: '33' },
            { kZh: '确认选手', kEn: 'Confirmed', v: '30', subZh: '替补 2 人 · 未确认 1 人', subEn: '2 subs · 1 unconfirmed' },
            { kZh: '正式比赛日', kEn: 'Matchdays', v: '3', subZh: '06.25 海选 → 06.26 小组 → 06.27 半决/总决', subEn: '06.25 Quals → 06.26 Groups → 06.27 Finals' }
          ],
          communitiesZh: ['微信 · 光核实战训练生 1 期群', 'QQ · 光核高校共创 1 群（报名群）', 'QQ · 光核玩家前哨群'],
          communitiesEn: ['WeChat · Guanghe Cohort 1 Group', 'QQ · Guanghe College Applicant Group 1', 'QQ · Guanghe Player Outpost']
        },
        highlights: [
          '让宣传范围匹配承接能力：综合报名规模、执行人力与赛程长度，围绕三个核心社群精准投放',
          '成员变动后的协作补位：筹备组最初 8 人，1 人中途退出后其余成员无缝分担推进收尾',
          '补齐解说与直播链路：多轮测试敲定抖音直播，第二解说缺口出现时迅速邀请同学补位'
        ],
        enHighlights: [
          'Scoped promotion to match 3-day refereeing and broadcast capacity across 3 communities',
          'Seamless 7-person task redistribution after a mid-prep team departure',
          'Validated Douyin streaming pipeline and recruited a second caster to secure broadcast quality'
        ],
        gallery: [
          { src: '/assets/img/valorant/recruitment.webp' },
          { src: '/assets/img/valorant/schedule.webp' },
          { src: '/assets/img/valorant/finals.webp' },
          { src: '/assets/img/valorant/countdown-3.webp' },
          { src: '/assets/img/valorant/countdown-2.webp' },
          { src: '/assets/img/valorant/countdown-1.webp' },
          { src: '/assets/img/valorant/live-cover.webp' }
        ],
        docStrips: [
          { id: 'ev-all', title: '全部赛事文档 · 24P', enTitle: 'All Event Docs · 24P', pdf: '/assets/pdf/valorant/光核共创杯水友赛_宣发专项策划案.pdf', pages: [].concat(evPromo, evAnn, evRule, evFmt, evReg) },
          { id: 'ev-prm', title: '宣发专项策划案 · 4P', enTitle: 'Promotion Plan · 4P', pdf: '/assets/pdf/valorant/光核共创杯水友赛_宣发专项策划案.pdf', pages: evPromo },
          { id: 'ev-ann', title: '群宣文案 · 8P', enTitle: 'Announcements · 8P', pdf: '/assets/pdf/valorant/光核共创杯水友赛_群宣文案.pdf', pages: evAnn },
          { id: 'ev-fmt', title: '赛制专项与方案 · 8P', enTitle: 'Rules & Format · 8P', pdf: '/assets/pdf/valorant/无畏契约_小型赛事赛制方案.pdf', pages: [].concat(evRule, evFmt) },
          { id: 'ev-reg', title: '报名名单（公开版）· 4P', enTitle: 'Public Roster · 4P', pdf: '/assets/pdf/valorant/光核共创杯水友赛_报名人员名单_公开版.pdf?v=2', pages: evReg }
        ],
        links: [
          { label: '宣发专项策划案 PDF', enLabel: 'Promotion Plan PDF', href: '/assets/pdf/valorant/光核共创杯水友赛_宣发专项策划案.pdf', primary: true },
          { label: '群宣文案 PDF', enLabel: 'Announcements PDF', href: '/assets/pdf/valorant/光核共创杯水友赛_群宣文案.pdf' },
          { label: '赛制专项 PDF', enLabel: 'Rules & Roles PDF', href: '/assets/pdf/valorant/光核共创杯水友赛_赛制专项.pdf' },
          { label: '小型赛事赛制方案 PDF', enLabel: 'Tournament Format PDF', href: '/assets/pdf/valorant/无畏契约_小型赛事赛制方案.pdf' },
          { label: '报名人员名单（公开版）PDF', enLabel: 'Public Player Roster PDF', href: '/assets/pdf/valorant/光核共创杯水友赛_报名人员名单_公开版.pdf?v=2' }
        ]
      },

      {
        id: 'pawnshop',
        num: '08',
        code: 'PAWNSHOP',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-pawnshop.webp?v=12',
        heroImg: '/assets/img/pawnshop/receipt-design.webp',
        catLabel: '线下五感体验策划与 8 人统筹',
        enCatLabel: 'Sensory Experience Design & 8-Person PM',
        title: '记忆当铺',
        enTitle: 'THE MEMORY PAWNSHOP',
        cardTagZh: '五感沉浸体验 / 8 人主策划兼统筹 / 全校路演落地',
        cardTagEn: 'Sensory Live Show / Lead & PM of 8 / Campus Roadshow',
        metaZh: '五感沉浸式线下体验 · 全校路演落地 · 8 人小组 / 主策划兼统筹（分工 · 台本 · 培训 · 采购 · 节点） · 2026.04',
        metaEn: 'Screen-Free Sensory Experience · Campus Roadshow · Team of 8 / Lead Designer & Coordinator · 2026.04',
        quoteZh: '“用五感，典当你的记忆。”',
        quoteEn: '“Pawn your memories through the five senses.”',
        examPromptZh: '在「完全去屏幕化」硬性限制下面向全校高人流路演，如何把抽象的「个人记忆情感重量」设计成有即时数值回馈、不堵车、8 名执行成员人人标准统一的沉浸式关卡动线？',
        examPromptEn: 'Under a strict zero-screen constraint for a high-traffic campus show, how do we turn emotional memory weight into quantifiable feedback with smooth 8-person operational flow?',
        solveCirclesZh: ['去屏幕化听 / 嗅 / 触三感舱', '情感重量量化结算「典金」', '三段引导员标准化台本'],
        solveCirclesEn: ['Screen-Free Hear/Smell/Touch Pods', 'Emotional-Weight Pawn Gold', 'Standardized 3-Part Crew Scripts'],
        solveStepsZh: [
          '（1）把抽象情绪做成游戏化结算闭环：设计实体《典当单》评估记忆情感重量结算「典金」并逐步解锁彩蛋；用听觉、嗅觉、触觉三座实体感官舱对应人生三段回忆。',
          '（2）工程化统筹 8 人团队：绘制现场单向防拥堵动线流程图，编写三部分引导员标准台本并组织演练培训，拉通全部感官道具采购用途清单。'
        ],
        solveStepsEn: [
          '(1) Gamify screen-free emotion: appraised memory stories via physical Pawn Receipts into quantifiable Pawn Gold & tiered easter eggs across hearing, scent and touch pods.',
          '(2) Operationalize an 8-person crew: authored visitor routing flowcharts, 3-part facilitator scripts, live rehearsals and itemized sensory procurement sheets.'
        ],
        solveFlowZh: '填写记忆典当单  →  蒙眼进入听/嗅/触三感舱  →  睁眼探索结算典金彩蛋  →  记忆长廊共鸣留存',
        solveFlowEn: 'Memory Pawn Receipt  →  Blindfolded Sensory Pods  →  Pawn Gold & Easter Eggs  →  Memory Corridor',
        summary: '面向全校路演的「超级感官」命题沉浸式体验。破解「去屏幕化」限制，将抽象情感转化为可量化「典金」结算与逐步解锁彩蛋机制，用听/嗅/触三感搭建对应三段人生的实体感官舱。',
        enSummary: 'A screen-free campus sensory roadshow translating emotional memory weight into quantifiable pawn-gold settlements across hearing, scent and touch pods.',
        role: '担任 8 人团队主策划兼统筹：主导核心体验机制、四段现场动线、典当单收据设计、三部分引导员台本编写与培训、采购清单统筹及 13P 结项汇报 PPT。',
        enRole: 'Lead designer & PM (team of 8): core mechanics, 4-beat routing flowchart, pawn-receipt visual design, 3-part facilitator scripts & training, procurement budget and 13P solo report deck.',
        video: '/assets/video/pawnshop-vlog.mp4?v=14',
        poster: '/assets/img/posters/pawnshop-vlog.jpg?v=14',
        videoLabel: '活动现场实录 Vlog · 全校路演五感舱体验纪实',
        enVideoLabel: 'Live Campus Roadshow Vlog · Sensory Pods in Action',
        flowSteps: {
          zh: ['01 典当估重', '02 蒙眼入舱（听/嗅/触）', '03 睁眼探索与典金结算', '04 记忆长廊留存'],
          en: ['01 Pawn Appraisal', '02 Blindfolded Sensory Pods', '03 Eyes-Open Gold Settlement', '04 Memory Corridor']
        },
        gallery: [
          { src: '/assets/img/pawnshop/receipt-design.webp' },
          { src: '/assets/img/pawnshop/flowchart.webp' },
          { src: '/assets/img/pawnshop/script-1.webp' },
          { src: '/assets/img/pawnshop/purchase-list.webp' }
        ],
        docStrips: [
          { id: 'ps-ppt', title: '结项汇报 PPT · 13P（独立完成）', enTitle: 'Final Report Deck · 13P (Solo)', pdf: '/assets/pdf/记忆当铺_汇报PPT.pdf', pages: seqPages('/assets/img/pawnshop-ppt/pawnshop-ppt-', 13) }
        ],
        links: [
          { label: '📑 下载完整汇报 PPT PDF (13P)', enLabel: '📑 Download Report Deck PDF (13P)', href: '/assets/pdf/记忆当铺_汇报PPT.pdf', primary: true }
        ]
      },

      {
        id: 'system',
        num: '09',
        code: 'THE SYSTEM',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-system.webp?v=12',
        heroImg: '/assets/img/system/system-poster.webp',
        catLabel: '互动系统机制与现场统筹',
        enCatLabel: 'Human Interactive Pipeline & PM',
        title: '你就是系统',
        enTitle: 'YOU ARE THE SYSTEM',
        cardTagZh: '人体实时互动画布 / 8 人主策划兼统筹 / 零硬件落地',
        cardTagEn: 'Human Render Pipeline / Lead & PM of 8 / Zero Hardware',
        metaZh: '人体互动画布 · 数字艺术互动体验 · 8 人小组 / 主策划兼统筹（创意 · 管线 · 动线 · 培训） · 2026.03',
        metaEn: 'Human Interactive Canvas · Team of 8 / Lead Designer & Coordinator · Zero-Hardware Live Run · 2026.03',
        quoteZh: '“数字艺术 = 你的动作 + 系统的回应。”',
        quoteEn: '“Digital art = your motion + the system’s response.”',
        examPromptZh: '在不借助任何摄像头、传感器与电子投影的「零硬件」条件下，如何用纯空间与人员角色分工，为 29 名现场参与者构建一套真正的「实时输入—处理—渲染反馈」交互系统？',
        examPromptEn: 'With zero cameras, sensors or projectors, how do we construct a genuine real-time [Input → Processing → Render Feedback] interactive system for 29 live participants?',
        solveCirclesZh: ['零硬件人肉实时渲染管线', '《临界场》空间叙事拆解支撑', '分区动线 + 循环引导视频'],
        solveCirclesEn: ['Zero-Hardware Human Render Pipeline', 'Spatial Exhibition Teardown Basis', 'Zoned Routing + Looping Guide Video'],
        solveStepsZh: [
          '（1）拆解计算渲染本质为三人实时管线：体验者做出动作（输入端）→ 侧面观察者同步复现姿态（处理器）→ 背面画师在画布实时落笔（渲染输出），直观外化「人即系统」核心命题。',
          '（2）空间防穿帮与轮转效率：基于前期独立完成的《临界场》看展空间叙事分析，划分体验区与背面盲画区视线隔离带，制作现场循环讲解视频并培训 8 人执行流转。'
        ],
        solveStepsEn: [
          '(1) Deconstruct digital rendering into a 3-role human pipeline: Participant gesture (Input) → Side mimic translation (Processor) → Rear live canvas painting (Renderer).',
          '(2) Informed by a prior spatial teardown of the "Liminal Field" exhibition, zoned sightline barriers, produced a looping tutorial video and trained the 8-person crew.'
        ],
        solveFlowZh: '体验者姿态输入  →  侧面模仿者同步转译  →  背面绘画者实时成画  →  零硬件交互闭环',
        solveFlowEn: 'Participant Input  →  Side Mimic Translation  →  Rear Live Painting  →  Interactive Canvas Loop',
        summary: '面向全班 29 人的互动体验，主题与核心创意均由本人构思。设计「人肉实时渲染」管线：体验者做动作 → 侧面模仿者复现 → 背面绘画者实时成画，零硬件落地完整动作—反馈闭环。',
        enSummary: 'A zero-hardware interactive art experience for 29 participants conceived and led by Cynthia, enacting a live human render pipeline (Actor → Mimic → Painter).',
        role: '担任 8 人团队主策划兼统筹：提出核心概念与渲染管线机制、完成《临界场》空间叙事前期拆解、规划现场分区动线、制作循环讲解视频、培训执行人员及完成 7P 宣讲 PPT。',
        enRole: 'Lead designer & PM (team of 8): originated core concept & human-render pipeline, prior spatial exhibition analysis, floor zoning, looping tutorial video, crew training and 7P deck.',
        video: '/assets/video/system-vlog.mp4?v=14',
        poster: '/assets/img/posters/system-vlog.jpg',
        videoLabel: '活动现场实录 Vlog · 29 人零硬件实时互动画布',
        enVideoLabel: 'Live Session Vlog · 29-Participant Human Render Pipeline',
        flowSteps: {
          zh: ['01 体验者（姿态输入）', '02 模仿者（动作转译）', '03 绘画者（实时成画）', '04 系统反馈闭环'],
          en: ['01 Participant (Input)', '02 Mimic (Process)', '03 Painter (Live Render)', '04 Feedback Closure']
        },
        gallery: [
          { src: '/assets/img/system/system-poster.webp' },
          { src: '/assets/img/system/linjiechang-analysis.webp' }
        ],
        docStrips: [
          { id: 'sy-ppt', title: '宣讲 PPT · 7P', enTitle: 'Presentation Deck · 7P', pdf: '/assets/pdf/你就是系统_宣讲PPT.pdf', pages: seqPages('/assets/img/system-ppt/system-ppt-', 7) }
        ],
        links: [
          { label: '📑 下载宣讲 PPT PDF (7P)', enLabel: '📑 Download Presentation PDF (7P)', href: '/assets/pdf/你就是系统_宣讲PPT.pdf', primary: true }
        ]
      },

      {
        id: 'gameart',
        num: '10',
        code: 'GAME ART',
        chapterGroup: 'art',
        coverImg: '/assets/img/covers/cover-gameart.webp?v=12',
        heroImg: '/assets/img/gameart/gameart-01.webp',
        catLabel: '手绘原创、叙事预研与视觉研究',
        enCatLabel: 'Original Design, Jinling Pre-Research & Studies',
        title: '游戏美术作品集',
        enTitle: 'GAME ART & VISUAL PORTFOLIO',
        cardTagZh: '手绘原创设计 /《金陵残梦》最新美术设定 / 视觉拆解与速写',
        cardTagEn: 'Hand-Drawn Originals / Latest Jinling Concept Art / Visual Studies',
        metaZh: '个人原创美术与视觉设定档案 · 手绘原创设计 / 叙事游戏《金陵残梦》概念预研 / 审美结构拆解与速写',
        metaEn: 'Original Art & Visual Archive · Hand-Drawn Character/Scene Design / Remnant Dream of Jinling Concept Art / Studies',
        quoteZh: '“美术是空间与叙事的第一语言——帮我在策划早期就把脑海里的体验画清楚。”',
        quoteEn: '“Visual art is my first spatial language — letting me sketch sightlines, silhouettes and mood early in design.”',
        examPromptZh: '作为一名游戏关卡与系统策划，造型、场景构图与镜头分镜能力如何反哺关卡平面 Layout 建筑合理性、高处视线构图以及跨工种美术沟通效率？',
        examPromptEn: 'How do character design, environment staging and storyboard skills directly strengthen level layout architecture, camera sightlines and cross-disciplinary alignment?',
        solveCirclesZh: ['手绘原创角色与建筑载具', '《金陵残梦》最新水墨金箔设定', '结构拆解与速写观察'],
        solveCirclesEn: ['Original Characters & Architecture', 'Latest Jinling Ink-Gold Concept Art', 'Structural Analysis & Sketching'],
        solveStepsZh: [
          '（1）在关卡白盒与 Layout 阶段即具备空间构图感：理解现实建筑结构比例、透视灭点与明暗冷暖对比，让白盒阶段的高低差与视觉差引导在几何层面就自然成立。',
          '（2）消除策划与美术/AI 之间的翻译损耗：既能亲手绘制角色、建筑草图与分镜对齐团队，也能精准把控 AI 辅助生图的构图规范与审美验收底线。'
        ],
        solveStepsEn: [
          '(1) Spatial composition built into greyboxing: architectural proportion, perspective focal points and value contrast make level sightlines read naturally even at untextured blockout stage.',
          '(2) Zero translation loss with artists & AI tools: sketch clear visual briefs while holding high composition standards in AI-assisted workflows.'
        ],
        solveFlowZh: '造型与透视功底  →  快速草图与概念定调  →  强化关卡视线与建筑合理性  →  跨工种零损对齐',
        solveFlowEn: 'Perspective & Form  →  Rapid Visual Prototyping  →  Stronger Level Sightlines  →  Seamless Art Alignment',
        summary: '收录手绘原创角色/载具/建筑单幅设计、最新版《金陵残梦》世界观与双视角概念设定图，以及设计审美拆解、生物形态研究与日常速写。',
        enSummary: 'Curated collection of hand-drawn original character/vehicle/architecture designs, latest Remnant Dream of Jinling concept sheets, visual teardowns, morphology studies and sketches.',
        role: '本人独立完成手绘原创作品、审美结构拆解与速写，并主导《金陵残梦》最新版概念设定视觉体系。',
        enRole: 'Original hand-drawn works, visual studies & sketches by Cynthia Mo, paired with her latest art direction plates for Remnant Dream of Jinling.',
        hideTopMediaCard: true,
        docStrips: [
          { id: 'ga-all', title: '游戏美术作品集 · 28P 横滑原页阅览', enTitle: 'Game Art Portfolio · 28 Original Plates', pdf: '/assets/pdf/莫心雅_游戏美术_说明.pdf', pages: gameArtCuratedPages }
        ],
        links: [
          { label: '📄 打开美术能力说明 PDF', enLabel: '📄 Open Art Capability Statement PDF', href: '/assets/pdf/莫心雅_游戏美术_说明.pdf', primary: true }
        ]
      }
    ],

    /* Section 04: Compact 4-Tag Workflow + Pure-Icon 25 Tools Matrix + Expanded Player Profile (+9 New Titles!) */
    aiWorkflow: [
      { step: '01', zhT: '方案交叉论证', zhD: '大模型反驳推演机制与排期', enT: 'Design Sparring', enD: 'Adversarial mechanics & PM critique' },
      { step: '02', zhT: 'Figma 平面与概念', zhD: '一/二级路网 Layout 与视觉定调', enT: 'Figma Layout & Art', enD: '1st/2nd-tier road layouts & staging' },
      { step: '03', zhT: 'UE / Godot 白盒', zhD: '可玩地形引导与实机 PV 剪辑', enT: 'UE / Godot Blockout', enD: 'Playable terrain guidance & PVs' },
      { step: '04', zhT: '看板交付与实测', zhD: '本人主导空间取舍与试玩验收', enT: 'Kanban & Playtest QA', enD: 'Human-led spatial decisions & QA' }
    ],

    toolsMatrix: [
      { name: 'Unreal Engine 5.8', icon: 'unrealengine', catZh: '关卡白盒与引擎', catEn: 'Level Blockout', noteZh: '腾讯 IEG 光子实习 FPS PVP 开放世界地块 Blockout 白盒与地形引导；《闹鬼农场》150×150m 蓝图闭环', noteEn: 'Tencent IEG FPS PVP open-world blockouts & terrain; Haunted Farm 150×150m Blueprints' },
      { name: 'Figma', icon: 'figma', catZh: '关卡平面 Layout', catEn: '2D Level Layout', noteZh: '腾讯 IEG 光子实习日常主力：从 0 到 1 独立设计开放世界一/二级串联路网、POI 间距疏密与建筑折角平面 Layout', noteEn: 'Daily tool at Tencent IEG for 0-to-1 primary/secondary road networks, POI spacing & architectural layouts' },
      { name: 'Godot 4.7.2', mono: 'GD', catZh: '游戏引擎', catEn: 'Game Engine', noteZh: '《长夜守望者》无缝 3D 河谷关卡拓扑、73 处交互 POI 与完整可玩正式版联调', noteEn: 'The Long Watch seamless 3D valley topology, 73 POIs & playable Windows build' },
      { name: 'Tripo 3D', mono: '3D', catZh: '3D 资产白盒', catEn: '3D White-box', noteZh: '快速生成远古遗迹白盒占位模型，加速 3D 空间尺度与视线防遮挡验证', noteEn: 'Rapid 3D blockout meshes for spatial scale and camera occlusion checks' },
      { name: 'Procreate', mono: 'Pr', catZh: '手绘与原画', catEn: 'Digital Painting', noteZh: '手绘原创角色设定、建筑场景构图、分镜草图绘制与概念图后期精修', noteEn: 'Hand-drawn character sheets, architectural layouts, storyboards & paint-overs' },
      { name: '剪映 CapCut', icon: 'capcut', catZh: '影像与 PV 剪辑', catEn: 'Video Editing', noteZh: '与队友共同剪辑打磨《长夜守望者》5:30 实机 PV 与《狸》1:58 演示视频，剪辑 9:16 无畏契约水友赛集锦', noteEn: 'Co-edited 5:30 Long Watch PV & 1:58 Lico walkthrough with teammates; edited 9:16 VALORANT tournament reel' },
      { name: 'Claude', icon: 'claude', catZh: '方案论证与工程', catEn: 'Critique & Code', noteZh: '玩法机制反驳论证、英雄数值模拟验算、交互导航站与版本风险看板辅助构建', noteEn: 'Adversarial mechanics critique, balance simulation & interactive dashboard tooling' },
      { name: 'ChatGPT', icon: 'openai', catZh: '方案与生图词库', catEn: 'Ideation & Image', noteZh: '《金陵残梦》统一水墨金箔概念图提示词迭代与系统方案交叉推演', noteEn: 'Unified ink-gold concept art prompt iteration and multi-round system sparring' },
      { name: 'Gemini', icon: 'googlegemini', catZh: '多模态核验', catEn: 'Multimodal AI', noteZh: '长篇策划文档一致性交叉校验与视频分镜拆解', noteEn: 'Long-context GDD consistency checks and video storyboard analysis' },
      { name: 'DeepSeek', icon: 'deepseek', catZh: '在线知识库问答', catEn: 'Live Portfolio QA', noteZh: '驱动本作品集底部在线 AI 问答台（实时检索腾讯实习与 10 项作品细节）', noteEn: 'Powers this portfolio’s live Q&A assistant with full internship & project context' },
      { name: 'Cursor', icon: 'cursor', catZh: '原型辅助构建', catEn: 'AI IDE', noteZh: '辅助搭建交互展示原型与批量文档图像处理脚本', noteEn: 'Rapid interactive web prototypes and automated asset tooling' },
      { name: '即梦 Seedance', mono: '即', catZh: '动态分镜', catEn: 'AI Animatics', noteZh: '《金陵残梦》112 秒概念 PV 图生视频动态镜头生成', noteEn: 'Image-to-video dynamic storyboard shots for the 112s Jinling concept PV' },
      { name: '可灵 Kling', mono: '灵', catZh: '动态分镜', catEn: 'AI Animatics', noteZh: '氛围镜头动态化实验与概念预告片镜头预演', noteEn: 'Atmospheric motion studies and concept animatic previews' },
      { name: 'Suno', icon: 'suno', catZh: '音频草图', catEn: 'Audio Sketching', noteZh: '《狸的旅行日记》旅途氛围音乐提示词实验与情绪参考小样', noteEn: 'Atmospheric BGM prompt sketching for Lico’s Travel Diary' },
      { name: 'Notion', icon: 'notion', catZh: '团队统筹与考据', catEn: 'PM & Research', noteZh: '8 人团队里程碑与台本统筹、现实建筑动线与开放世界关卡灵感库归档', noteEn: '8-person team milestones/scripts & real-world architectural level-design wikis' },
      { name: 'Pinterest', icon: 'pinterest', catZh: '地标与建筑考据', catEn: 'Spatial Reference', noteZh: '收集现实地点地貌、真实建筑空间结构与关卡母题参考图板', noteEn: 'Real-world location topology, architectural flow and spatial motif curation' },
      { name: 'Canva', icon: 'canva', catZh: '协同宣发排版', catEn: 'Event Collateral', noteZh: '赛事与校园路演宣发物料、汇报文稿快速协同排版', noteEn: 'Tournament and campus roadshow collateral & collaborative decks' },
      { name: 'Python', icon: 'python', catZh: '数值模拟与脚本', catEn: 'Simulation & CLI', noteZh: '《玛卡薇》四步对局平衡模拟脚本与文档自动化处理', noteEn: 'Makavi 4-step combat balance simulation scripts & batch asset tooling' },
      { name: 'GitHub', icon: 'github', catZh: '工程协作', catEn: 'Repo Hosting', noteZh: '多人游戏开发版本协作、作品集与在线风险看板源码管理', noteEn: 'Multi-person game repo collaboration and portfolio version control' },
      { name: 'Git', icon: 'git', catZh: '版本控制', catEn: 'Version Control', noteZh: '日常游戏工程分支同步与资产提交管理', noteEn: 'Daily branch synchronization and game asset commit workflow' },
      { name: 'Next.js', icon: 'nextdotjs', catZh: '交互展示框架', catEn: 'Web Framework', noteZh: '《金陵残梦》交互导航站与《版本风险看板》前端框架（AI 辅助工程）', noteEn: 'Jinling interactive hub & live PM risk dashboard frontend (AI-assisted)' },
      { name: 'React', icon: 'react', catZh: '状态化看板', catEn: 'UI Components', noteZh: '构建可交互策划演示面板与风险预警可视化组件（AI 辅助工程）', noteEn: 'Interactive design playbooks and risk visualization widgets (AI-assisted)' },
      { name: 'Node.js', icon: 'nodedotjs', catZh: '服务端接口', catEn: 'Serverless API', noteZh: '作品集 AI 知识库代理函数与自动化构建环境', noteEn: 'Serverless Q&A proxy function and local build runtime' },
      { name: 'Vercel', icon: 'vercel', catZh: '云端部署', catEn: 'Cloud Hosting', noteZh: '部署交互导航站、版本风险看板与在线 AI 问答接口', noteEn: 'Hosts interactive hubs, live PM risk dashboard and AI proxy endpoint' },
      { name: 'Supabase', icon: 'supabase', catZh: '轻量数据同步', catEn: 'Cloud State', noteZh: '在线交互原型轻量状态存储实验', noteEn: 'Lightweight cloud state experiments for web prototypes' }
    ],

    playerProfile: [
      {
        code: 'SHELF 01',
        badgeZh: '核心方向',
        badgeEn: 'CORE TRACK',
        titleZh: '叙事与空间情感体验',
        titleEn: 'Narrative & Spatial Emotion',
        gamesZh: '艾迪芬奇的记忆 · 底特律：变人 · 奇异人生 · 风之旅人 · 锈湖系列 · 全网公敌 · 纸房子 · Flower · 光·遇 · 纪念碑谷',
        gamesEn: 'What Remains of Edith Finch · Detroit: Become Human · Life is Strange · Journey · Rusty Lake · Cyber Manhunt · Paper House · Flower · Sky · Monument Valley',
        noteZh: '拆解重点：无箭头视听空间引导、建筑高低差叙事节奏与非文本情绪传递。',
        noteEn: 'Focus: Arrow-free spatial guidance, architectural storytelling and wordless emotion.'
      },
      {
        code: 'SHELF 02',
        badgeZh: '核心方向',
        badgeEn: 'CORE TRACK',
        titleZh: '双人协作与非对称信息差',
        titleEn: 'Co-op & Asymmetric Mechanics',
        gamesZh: '双人成行 · 逃出生天 · 双影奇境 · 胡闹厨房 · 猫和老鼠手游',
        gamesEn: 'It Takes Two · A Way Out · Split Fiction · Overcooked! · Tom and Jerry: Chase',
        noteZh: '拆解重点：分屏视野差异、双人互补机制耦合与协作沟通节奏波峰。',
        noteEn: 'Focus: Split-screen asymmetry, complementary mechanics and cooperative pacing.'
      },
      {
        code: 'SHELF 03',
        badgeZh: '开放世界 · 射击 · 模拟循环',
        badgeEn: 'OPEN WORLD · FPS · LOOPS',
        titleZh: '开放世界动线、FPS 交战与长线循环',
        titleEn: 'Open-World Routing, FPS & Core Loops',
        gamesZh: '赛博朋克2077 · GTA5 · 原子之心 · 无畏契约 · 和平精英 · 使命召唤手游 · 潜水员戴夫 · 星露谷物语 · 英雄联盟手游（1290+ 场） · 明日方舟 · 我的世界 · 奇迹暖暖 · 食物语 · Phigros',
        gamesEn: 'Cyberpunk 2077 · GTA5 · Atomic Heart · VALORANT · Peacekeeper Elite · CODM · Dave the Diver · Stardew Valley · Wild Rift (1,290+ matches) · Arknights · Minecraft · Shining Nikki · Tale of Food · Phigros',
        noteZh: '拆解重点：开放世界一/二级路网与 POI 分布、FPS 交战视线折角、经营循环与 MOBA 功率预算。',
        noteEn: 'Focus: Open-world road/POI networks, FPS sightlines & angles, simulation loops & MOBA balance.'
      }
    ],

    aiKb: [
      {
        k: /目前|现在|状态|介绍|是谁|适合|方向|定位|优势|亮点|who|about|status|role|target|fit/i,
        zh: '莫心雅（湖北大学数字媒体艺术大二本科，专业排名 1/120，腾讯光子「光核共创营」一期总分第一），自 2026 年 10 月起在腾讯 IEG 光子工作室群 · BST 创想中心（深圳）实习。她的兴趣与能力覆盖整个游戏策划（系统机制与数值平衡、分支与双人交互叙事、开放世界与箱庭关卡空间）、项目统筹与视觉表达——既有《金陵残梦》（叙事系统）、《玛卡薇》（MOBA 机制与数值）、《长夜守望者》与《闹鬼农场》（Godot/UE 双引擎实机）等代表作，也有两次 8 人主策划兼统筹及在线风险看板落地经验。',
        en: 'Cynthia Mo (BA Digital Media Art at Hubei Univ., Ranked 1/120; No.1 graduate of Tencent LIGHTSPEED Camp S1) has been interning at Tencent IEG LIGHTSPEED BST (Shenzhen) since Oct 2026. She is passionate about Game Design broadly — Systems & Numerical Balance, Interactive Narrative, and Level Design — alongside Game Production and Visual Expression.'
      },
      {
        k: /系统|叙事|剧情|机制|system|narrative|story/i,
        zh: '她在系统与叙事策划方向的代表作包括：①《金陵残梦》（100% 个人独立双人分屏非对称叙事冒险，以《红楼梦》为蓝本设计结构/情感双视角信息差解谜与隐性双维关系坐标四结局）；②《玛卡薇·缚命船医》（原创 MOBA 承伤转移辅助机制、15 级功率预算表与四步模拟平衡验证）；③《长夜守望者》（300 年世界观叙事、25 处活态世界交互、14 类巨人遗物 3C 与 16 条英文改字铸誓系统）。',
        en: 'Her flagship Systems & Narrative works include: (1) Remnant Dream of Jinling (solo split-screen asymmetric co-op narrative & hidden 2D relationship matrix); (2) Makavi (MOBA support mechanics, 15-level stat curves & 4-step balance simulation); (3) The Long Watch (300-year worldbuilding, 25 living-world events, 14 relic 3Cs & 16 letter-swap oaths).'
      },
      {
        k: /腾讯|实习|bst|创想|fps|pvp|开放世界|layout|光子|在职|深圳|intern|tencent|open world/i,
        zh: '莫心雅自 2026 年 10 月起在腾讯 IEG（互动娱乐事业群）· 光子工作室群 · BST 创想中心（深圳）担任游戏关卡策划实习生，参与 FPS PVP 开放世界方向关卡设计：① 日常用 Figma 从 0 到 1 独立设计关卡平面 Layout，从零构建一级路（分布核心 POI）与二级路（承载隐藏小支线/小剧情）的串联互通结构，精细推敲 POI 间距疏密、路线折角合理性与现实建筑规律以防玩家迷路；② 在 UE 中搭建地块 Blockout 白盒与玩法地形，利用光线、视觉差、地形与声音做自然空间引导；③ 考据现实地点建筑动线收集灵感库，日常与导师及主策高频对齐方案。',
        en: 'Since Oct 2026, Cynthia has been a Level Design Intern at Tencent IEG · LIGHTSPEED STUDIOS · BST Innovation Center (Shenzhen) on an FPS PVP Open World project: (1) designing 0-to-1 level 2D layouts from scratch in Figma with interconnected primary routes (major POIs) and secondary paths (hidden side stories), tuning POI density, turn angles and architectural logic; (2) building UE blockouts & combat terrain with lighting, parallax, elevation and audio guidance; (3) researching real-world architectural flows and iterating daily with her mentor and leads.'
      },
      {
        k: /长夜|守望者|陨王|河谷|烛影|铸誓|godot|long watch|oath/i,
        zh: '《长夜守望者》是 3 人团队 16 天用 Godot 4.7.2 打造的完整可玩 2.5D 动作生存肉鸽。无缝 3D 陨王河谷包含 8 主 3 支营地与 73 处交互 POI，白天探索修防、触发 25 处活态奇遇与 14 类巨人遗物 3C，入夜提灯挥剑守火并用 16 条「英文改字铸誓」改写规则。心雅负责关卡拓扑与路网引导、活态与巨器 3C、300 年世界观叙事，并与队友共同剪辑打磨 5:30 宣传 PV；队友负责引擎架构、渲染与性能优化。',
        en: 'The Long Watch is a complete playable 2.5D action survival roguelite built in 16 days in Godot 4.7.2 across a seamless 3D valley (8+3 camps, 73 POIs, 35 lantern breadcrumbs, 14 giant-relic 3Cs & 16 letter-swap oaths). Cynthia owned level topology, living-world & relic 3C design, 300-year narrative, and co-edited the 5:30 PV with teammates.'
      },
      {
        k: /关卡|引导|迷路|白盒|闹鬼|农场|动线|haunted|farm|ue5|level|blockout/i,
        zh: '她在关卡设计上兼具腾讯实习与双引擎实机作品：① 腾讯 IEG 光子工作室群 BST 关卡策划实习（FPS PVP 开放世界 Figma 一/二级路网 Layout、POI 疏密与折角推敲、UE 白盒及光线/视差/地形/声音引导）；②《长夜守望者》Godot 无缝 3D 河谷 73 处 POI 与 4 条无死路回环；③《闹鬼农场》个人独立 150×150m UE5.8 可玩白盒，禁用任务箭头，用高处观察点 + 金/青/暖三色灯光语义与蓝图跑通破晓结局。',
        en: 'Her level design track spans: (1) Tencent IEG LIGHTSPEED BST Level Design Internship (FPS PVP open-world Figma road/POI layouts, UE blockout & multi-sensory guidance); (2) The Long Watch seamless 3D Godot valley (73 POIs, 4 loops); (3) Haunted Farm solo 150×150m UE5.8 playable blockout using vantage sightlines & 3-tier lighting semantics.'
      },
      {
        k: /玛卡薇|缚命|英雄设计|数值|平衡|悠米|makavi|moba|hero|balance|yuumi/i,
        zh: '《玛卡薇·缚命船医》是她个人独立完成的《英雄联盟手游》原创辅助英雄机制与数值平衡作品（25 页完整文档）。基于国服 1290 场悠米一手体验拆解软辅「低能动性 ↔ 高团队影响力」结构矛盾，原创大招 R「替死契」（承接队友 50/65/80% 致死伤害），含 1–15 级完整数值框架与四步对局模拟平衡验证。',
        en: 'Makavi is her solo Wild Rift champion & numerical counterplay design (25P doc). Grounded in 1,290 firsthand Yuumi matches, she solves the low-agency vs. high-impact dilemma via Ultimate "Death Pact" (50/65/80% lethal damage transfer), complete with 15-level stat tables and 4-step balance simulation.'
      },
      {
        k: /项目管理|统筹|敏捷|看板|风险|复盘|\bpm\b|kanban|dashboard/i,
        zh: '项目管理与统筹方向代表作是《AI 赋能游戏项目管理》：以《英雄联盟手游》7.1 版本为蓝本完成新人 PM 全链路方案（认知地图、48h 上手 SOP、冲刺三冲突资源一本账、复盘与三月 Roadmap），并部署上线了交互式「版本风险与进度看板」。此外她还在《记忆当铺》与《你就是系统》中两次担任 8 人团队主策划兼统筹。',
        en: 'Her flagship PM work "AI-Empowered Game PM" models a full Wild Rift 7.1 version lifecycle (48h SOP, unified 3-crisis sprint triage, 3-month roadmap) plus a live Vercel Version Risk Dashboard — backed by twice leading 8-person live teams.'
      },
      {
        k: /狸|旅行日记|lico|travel diary|游戏创作大赛/i,
        zh: '《狸的旅行日记》是投递腾讯游戏创作大赛初赛的团队 Windows Demo。何旭提出最初设想；心雅参与共同策划，主要负责 AI 美术构图规范与提示词体系（10P 专项文档），并与队友共同制作 8P 宣传 PPT 及迭代剪辑 1:58 讲解视频（在队友初版视频基础上修改完善）；场景与动画由其他队友实现。页面完整收录全部 7 份共 37 页文档。',
        en: 'Lico’s Travel Diary is a team Windows demo submitted to the Tencent Game Creation Competition. Cynthia co-designed features, authored the 10P composition prompt system, and co-produced the 8P pitch deck and 1:58 walkthrough video with teammates.'
      },
      {
        k: /无畏|水友赛|赛事|赛程|比赛|解说|集锦|投放|哪些群|valorant|tournament|caster/i,
        zh: '无畏契约娱乐水友赛（2026.06.25–27）在三个核心玩家社群精准招募（报名 33 人、确认 30 人），历经海选、小组赛至总决赛抖音直播。心雅参与共同策划，承担主要宣传/赛程/倒计时视觉制作、比赛群组织公告、9:16 集锦剪辑，并在二解缺口时协调同学补齐解说。',
        en: 'Held June 25–27, 2026 across 3 communities (33 signups, 30 confirmed) and streamed on Douyin, Cynthia co-planned the VALORANT Cup, created primary promo/schedule visuals, managed match groups, edited the 9:16 reel and recruited the second caster.'
      },
      {
        k: /金陵|红楼|黛玉|石青|温遇|jinling|daiyu/i,
        zh: '《金陵残梦》是她 100% 个人独立完成的双人分屏协作叙事冒险概念设计（PC/Steam）：以《红楼梦》为蓝本，石青看见机关结构因果、温遇看见残影记忆情绪，按隐式「理解度 × 靠近度」导向四种关系结局，交付 50 页主策划案、35P 美术概念集、22P PPT、112s 动态分镜 PV 及交互导航站。',
        en: 'Remnant Dream of Jinling is her 100% solo split-screen co-op narrative adventure concept adapting Dream of the Red Chamber (structural vs. emotional view, 4 relationship endings, 35P art collection, 22P deck, 112s animatic PV & web hub).'
      },
      {
        k: /记忆当铺|你就是系统|路演|五感|pawnshop|human|canvas/i,
        zh: '她在《记忆当铺》与《你就是系统》中两次担任 8 人团队主策划兼统筹：前者用听/嗅/触三感舱与「典金」量化情感完成全校去屏幕化路演；后者设计「动作→模仿→实时成画」零硬件人肉渲染管线完成 29 人现场交互。',
        en: 'She twice led 8-person teams as Lead Designer & PM: The Memory Pawnshop (screen-free campus sensory pods & pawn-gold economy) and You Are The System (zero-hardware 29-person live human render pipeline).'
      },
      {
        k: /教育|学校|大学|学历|背景|排名|共创营|school|edu/i,
        zh: '目前在腾讯 IEG 光子工作室群 BST 创想中心担任游戏关卡策划实习生（2026.10–至今）；本科就读于湖北大学数字媒体艺术专业（2025–2029，专业排名 1/120，专业第一）；获腾讯光子工作室群「光核共创营」一期优秀结业生、结业总分排名第一。',
        en: 'Currently Level Design Intern at Tencent IEG LIGHTSPEED BST (Oct 2026–Present); BA Digital Media Art at Hubei University (2025–2029, Academic Rank 1/120, 1st in major); No.1 overall graduate of Tencent LIGHTSPEED Co-Creation Camp Cohort 1.'
      },
      {
        k: /\bai\b|工作流|工具|claude|deepseek|gpt|tripo|边界/i,
        zh: '她的原则是「AI 做杠杆，不做拐杖」：用大模型做交叉反驳论证，用图像/视频工具与 Tripo 加速概念分镜和遗迹白盒，用辅助编程工具搭建看板与导航站；全部空间 Layout 推敲、机制取舍、事实核验与实测验收均由本人主导。',
        en: 'Her rule: "AI as leverage, never a crutch." LLMs, generative media, Tripo and coding assistants accelerate iteration — while all spatial layouts, mechanical trade-offs, fact-checking and playtest QA are led firsthand.'
      },
      {
        k: /简历|综合简历|resume|\bcv\b/i,
        zh: '点击首屏右侧的「牛皮纸综合简历档案袋」（或顶栏 / 底部按钮），即可播放抽出动画并查看已收录腾讯 IEG 关卡策划实习经历的最新版《莫心雅_综合简历.pdf》(2026.12)。',
        en: 'Click the Kraft Resume Envelope on the Hero right side (or the top-bar / footer button) to draw out and read her updated 2026.12 Comprehensive Resume PDF including her Tencent IEG Level Design internship.'
      },
      {
        k: /游戏|玩过|阅历|偏好|player|games|play/i,
        zh: '她的玩家阅历覆盖三大板块：① 叙事与情感体验（《艾迪芬奇的记忆》《底特律：变人》《奇异人生》《风之旅人》《锈湖》等）；② 双人非对称协作（《双人成行》《逃出生天》《双影奇境》《胡闹厨房》等）；③ 开放世界、FPS 与系统循环（《赛博朋克2077》《GTA5》《原子之心》《无畏契约》《潜水员戴夫》《星露谷物语》《英雄联盟手游》1290+ 场等）。',
        en: 'Her player library spans Narrative games (Edith Finch, Detroit, Life is Strange, Journey), Asymmetric Co-op (It Takes Two, A Way Out, Split Fiction), and Open-World / FPS / System Loops (Cyberpunk 2077, GTA5, Atomic Heart, VALORANT, Dave the Diver, Stardew Valley, Wild Rift 1,290+ matches).'
      },
      {
        k: /联系|邮箱|电话|合作|岗位|contact|email|phone|hire/i,
        zh: '开放交流方向：游戏策划（系统、关卡、叙事均可）、游戏项目统筹。邮箱 2062491054@qq.com（右侧联系方式条可一键复制），电话 135-5413-7459，GitHub @Cynthia-Mo-Ya。',
        en: 'Open to Game Design (Systems, Level, Narrative) & Game Production! Email: 2062491054@qq.com, Phone: +86 135-5413-7459, GitHub: @Cynthia-Mo-Ya.'
      }
    ],

    aiFallback: {
      zh: '你可以直接问我：她在腾讯 IEG 光子工作室群的关卡策划实习细节、《长夜守望者》《闹鬼农场》《金陵残梦》《玛卡薇》等 10 项作品的设计思路与分工边界、游戏阅历或综合简历；也可发邮件至 2062491054@qq.com。',
      en: 'Try asking about her Level Design internship at Tencent IEG LIGHTSPEED BST, any of her 10 projects (The Long Watch, Haunted Farm, Jinling, Makavi, AI PM), role boundaries, or 2026.12 resume — or email 2062491054@qq.com.'
    }
  };
})();
