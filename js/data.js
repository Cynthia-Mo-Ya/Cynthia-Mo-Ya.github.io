/* Bilingual portfolio. */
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
    resumePdf: '/assets/pdf/莫心雅_简历.pdf?v=20261224n',
    resumePreview: '/assets/img/resume-preview.webp?v=20261224n',

    ui: {
      zh: {
        gutterWarn: '注意：装订线外，勿写答案；',
        coverKicker: 'PERSONAL DESIGN ARCHIVE // 2026.12 · 腾讯 IEG 实习在岗',
        navOrigin: '实习与教育',
        navCards: '作品总目',
        navGame: '游戏与关卡',
        navPm: '统筹与赛事',
        navArt: '游戏美术',
        navSkills: '装备库',
        navContact: '联系我',

        heroTag: '腾讯 IEG 光子工作室群实习在岗 · 深圳 / 武汉 · 2026.12',
        heroSubEn: 'MO XINYA',
        heroRole1: '游戏策划',
        heroRole2: '项目统筹',
        heroRole3: '视觉表达',
        heroRole4: "AI 辅助全栈开发",
        heroLine: "不懂项管的美术不是好策划",
        heroScroll: '浏览作品 ↓',
        envBadge: 'PERSONAL ARCHIVE // 2026.12',
        envTitle: '莫心雅 · 简历档案袋',
        envSub: 'RESUME // 2026.12',
        envRole: '游戏策划（系统 · 关卡 · 叙事） · 项目统筹',
        envHint: '点击档案袋 · 抽出简历 →',
        remOpenPdf: '打开简历 PDF ↗',
        remCloseBtn: '关闭 [ESC]',
        originTitle: '实习与<br>教育经历',
        originTimeline: "腾讯光子 · 光核共创营 · 湖北大学",
        originAnswerPrefix: '答：',
        posKicker: "个人能力",
        posRoleMain: "游戏策划与设计",
        posThird1: '三分之一个系统与关卡',
        posThird2: '三分之一个叙事与视觉',
        posThird3: '三分之一个统筹与落地',
        posStamp: '核验通过',
        posStampSub: 'VERIFIED',
        cardsKicker: 'DESIGN INDEX',
        cardsTitle: '个人设计档案总目',
        cardsStudentK: '姓 名',
        cardsStudentV: '莫心雅 · Cynthia Mo',
        cardsMajorK: '方 向',
        cardsMajorV: '游戏策划（系统 · 关卡 · 叙事） · 项目统筹 · 视觉表达',
        cardsSubHint: "点封面速览，点编号看完整项目。",
        peel1Title: '游戏与关卡<br><span>设计</span>',
        peel1Sub: 'Game &amp; Level Design <span>01</span>',
        peel2Title: '项目统筹<br><span>与赛事</span>',
        peel2Sub: 'Production &amp; Events <span>02</span>',
        peel3Title: '游戏美术<br><span>与分镜</span>',
        peel3Sub: 'Game Art &amp; Storyboards <span>03</span>',
        peel4Title: '个人能力<br><span>定位</span>',
        peel4Sub: 'Skills Profile',
        examReqLine: '设计说明：概述核心设计思路、个人职责与协作边界。',
        handSolveTitle: '设计思路',
        roleBoxTitle: '我的工作',
        skillsTitle: "工具与工作流程",
        skillsSub: "点图标看用法",
        playerTitle: "我常玩的游戏",
        contactCopy: '复制',
        contactCopied: '已复制',
        contactCall: '拨号',
        contactVisit: '访问',
        contactOpen: '打开',
        contactResumeShort: '简历 PDF',
        contactPreviewDossier: '抽出简历档案袋预览',
        contactCityHint: '深圳 / 武汉',
        footerCopy: '© 2026 莫心雅 CYNTHIA MO · 个人设计作品集',
        cardModalJump: "看完整项目 ↓",
        cardModalClose: '关闭速览 ✕',
        lbOpenPdf: "打开完整 PDF ↗",
        lbClose: '关闭 [ESC]'
      },
      en: {
        gutterWarn: 'NOTICE: KEEP WRITING INSIDE THE BINDING LINE.',
        coverKicker: 'PERSONAL DESIGN ARCHIVE // 2026.12 · TENCENT IEG INTERN',
        navOrigin: 'Internship & Education',
        navCards: 'Index',
        navGame: 'Games & Levels',
        navPm: 'PM & Events',
        navArt: 'Game Art',
        navSkills: 'Toolkit',
        navContact: 'Contact',

        heroTag: 'TENCENT IEG LIGHTSPEED INTERN · SHENZHEN / WUHAN · 2026.12',
        heroSubEn: 'MO XINYA',
        heroRole1: 'Game Design',
        heroRole2: 'Production',
        heroRole3: 'Visual Art',
        heroRole4: "AI-assisted full-stack development",
        heroLine: "An artist who doesn’t get project management can’t be a good game designer.",
        heroScroll: 'Browse projects ↓',
        envBadge: 'PERSONAL ARCHIVE // 2026.12',
        envTitle: 'Cynthia Mo · Resume Envelope',
        envSub: 'RESUME // 2026.12',
        envRole: 'Game Design (Systems · Level · Narrative) · Production',
        envHint: 'Click envelope to draw out Resume →',
        remOpenPdf: 'Open résumé PDF ↗',
        remCloseBtn: 'Close [ESC]',
        originTitle: 'Internship<br>&amp; Education',
        originTimeline: "Tencent LIGHTSPEED · Co-Creation Camp · Hubei University",
        originAnswerPrefix: 'ANS:',
        posKicker: "Skills",
        posRoleMain: "Game design",
        posThird1: '1/3 Systems & Level Design',
        posThird2: '1/3 Narrative & Visual Expression',
        posThird3: '1/3 Team Production & Delivery',
        posStamp: 'VERIFIED',
        posStampSub: 'ARCHIVE PASS',
        cardsKicker: 'DESIGN INDEX',
        cardsTitle: 'Personal Design Archive Index',
        cardsStudentK: 'DESIGNER',
        cardsStudentV: 'Cynthia Mo (Mo Xinya)',
        cardsMajorK: 'TRACK',
        cardsMajorV: 'Game Design (Systems · Level · Narrative) · Production · Visuals',
        cardsSubHint: "Select a cover for a preview or a number for the full project.",
        peel1Title: 'Game &amp; Level<br><span>Design</span>',
        peel1Sub: 'Selected Projects <span>01</span>',
        peel2Title: 'Production<br><span>&amp; Events</span>',
        peel2Sub: 'Selected Projects <span>02</span>',
        peel3Title: 'Game Art<br><span>&amp; Storyboards</span>',
        peel3Sub: 'Selected Work <span>03</span>',
        peel4Title: 'Skills<br><span>Profile</span>',
        peel4Sub: 'Game Design<br>Production &amp; Visuals',
        examReqLine: 'Design overview: Core design reasoning, individual responsibilities, and team collaboration.',
        handSolveTitle: 'Design Reasoning',
        roleBoxTitle: 'My contribution',
        skillsTitle: "Tools & workflow",
        skillsSub: "Select a tool for an example",
        playerTitle: "Games I study",
        contactCopy: 'Copy',
        contactCopied: 'Copied',
        contactCall: 'Call',
        contactVisit: 'Visit',
        contactOpen: 'Open',
        contactResumeShort: 'Cynthia Mo / PDF',
        contactPreviewDossier: 'Draw Out Resume Preview',
        contactCityHint: 'Shenzhen / Wuhan',
        footerCopy: '© 2026 CYNTHIA MO (MO XINYA) · Personal Design Portfolio · Complete Scroll Edition',
        cardModalJump: "View project ↓",
        cardModalClose: 'Close Preview ✕',
        lbOpenPdf: "Open PDF ↗",
        lbClose: 'Close [ESC]'
      }
    },

    /* Hero 3 Archival Stamps — "腾讯" front and center! */
    heroStickers: [
      {
        badge: '腾讯在岗实习 · TENCENT',
        enBadge: 'TENCENT · INTERN',
        isPrimary: true,
        zhTitle: '腾讯 IEG · 游戏关卡策划实习',
        zhSub: '光子工作室群 BST · 开放地图关卡设计',
        enTitle: 'TENCENT IEG · Level Design Intern',
        enSub: 'LIGHTSPEED BST · Open Map Design'
      },
      {
        badge: 'TENCENT CAMP No.1',
        zhTitle: '腾讯光核共创营 · 总分第一',
        zhSub: '一期优秀结业',
        enTitle: 'Tencent Lightspeed Camp No.1',
        enSub: 'Cohort 1 · Distinguished Graduate'
      },
      {
        badge: 'ACADEMIC RANK 1/120',
        zhTitle: '数字媒体艺术 · 专业第一',
        zhSub: '湖北大学 · 本科在读',
        enTitle: 'Digital Media Art · 1st in Major',
        enSub: 'Hubei University · Undergraduate'
      }
    ],

    /* Section 01: Work & Education Record (University & Tencent ONLY — high school & art studio removed) */
    workAndOrigin: [
      {
        period: '2026.10 – 至今',
        enPeriod: '2026.10 – Present',
        isInternship: true,
        orgZh: '腾讯 IEG · 光子工作室群 BST 创想中心（深圳）',
        orgEn: 'Tencent IEG · LIGHTSPEED STUDIOS · BST Innovation Center (Shenzhen)',
        roleZh: '关卡策划实习生 · 开放地图关卡设计',
        roleEn: 'Level Design Intern · Open Maps',
        badgeZh: '在岗实习',
        badgeEn: 'CURRENT',
        highlights: [
          {"zh": ["街区布局", "在 Figma 手绘街区路网与楼栋，借助 AI 搭建 UE 白盒。"], "en": ["Level layout", "Drew streets and buildings in Figma and built an Unreal blockout with AI assistance."]},
          {"zh": ["3C 体验拆解", "录制竞品操作，拆解操控、角色动作与镜头响应，编写 3C 图鉴并提出调整建议。"], "en": ["3C analysis", "Recorded gameplay, compared controls, character movement and camera response, and wrote an illustrated guide with recommendations."]},
          {"zh": ["道具交互与特效", "梳理道具交互，提出特效需求，在 AI 辅助下制作特效并对照版本验收。"], "en": ["Interaction & VFX", "Defined VFX needs for interactive props, created effects with AI assistance and checked them across builds."]},
          {"zh": ["竞品地图分析", "对比路线、掩体与物资分布，整理白盒评审清单。"], "en": ["Map analysis", "Compared routes, cover and item placement to create a blockout review checklist."]}
        ]
      },
      {
        period: '2026年4–6月',
        enPeriod: 'Apr–Jun 2026',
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
          {"zhT": "空间与玩法", "zhD": "在《长夜守望者》里，我用四条回环串起河谷，让玩家白天敢走支路，入夜能赶回营地。", "enT": "Level design", "enD": "I connected four loops in The Long Watch so players can explore side paths and still make it back by nightfall."},
          {"zhT": "团队统筹", "zhD": "两次带领 8 人团队做现场体验，负责动线、分工、台本和培训。", "enT": "Production", "enD": "I led two eight-person teams through floor planning, staffing, scripts and rehearsal."},
          {"zhT": "美术与动效", "zhD": "我为《一腚要发柴》绘制了开场和加载动画，设计了游戏主界面和两只豆豆的对话式菜单。", "enT": "Art & motion", "enD": "I drew the opening and loading animations for Doudou Valley and designed the main menu and its dialogue-based transition."}
        ],

    /* Projects with Unified Calm Archival Covers */
    projects: [
      {
        id: 'forest',
        reelTime: '0:33',
        film: {"src": "/assets/img/forest/home.webp?v=0354217-aa53f95", "clip": "/assets/video/forest-film.mp4?v=02559011a7", "zh": "完整宣传片", "en": "Full film", "time": "03:36", "chapters": [[0, "游戏开场", "Opening"], [52, "豆豆捏脸", "Character creator"], [63, "伐木交货", "Log delivery"], [128, "宠物帮工", "Pet helpers"], [139, "地图与载具", "Map & vehicles"], [171, "屁股攻击", "Butt attacks", true], [198, "队友互殴", "Teammate brawl", true], [202, "联机救援", "Rescue"]], "earlierBuild": true},
        contributions: [
          { zh: ["玩法与地图", "我设计了三条运木路线和四招屁股攻击。扛着木头也能用裤兜夹晕熊，或用牛仔布法棍扫飞队友。互殴不扣血。"],
            en: ["Gameplay & map", "I designed three delivery routes and four butt attacks. Even while hauling logs, players can stun bears with their pockets or send teammates flying without hurting them."] },
          { zh: ["角色与界面", "我画了开场和加载动画，设计了主界面和两只豆豆对话的菜单转场，还想出了豆豆上岸扭屁股甩水的动作。"],
            en: ["Art & interface", "I drew the intro and loading animations and designed the menus. Two speech bubbles let players host or join. I also devised Doudou’s post-swim shake."] },
          { zh: ["联机开发", "我用 AI 辅助编程，解决两人争抢同一块滑板时的归属问题，复测多人乘车和宠物协作伐木。"],
            en: ["Multiplayer", "With AI coding assistance, I resolved conflicting skateboard claims and retested shared rides and logging with pets."] },
        ],
        num: '01',
        code: 'DOUDOU',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-forest.webp?v=0354217-927d2e1',
        heroImg: '/assets/img/forest/opening.webp?v=0354217-186deaf',
        catLabel: 'Game Jam · 4 人 · 2 天 · 从零到联机',
        enCatLabel: 'Game Jam · 4 people · 2 days · Multiplayer from scratch',
        title: '一腚要发柴',
        enTitle: 'A BUTTLOAD OF FIREWOOD · DOUDOU VALLEY',
        cardTagZh: "屁股攻击 · 队友互殴 · 最佳热梗创意奖提名",
        cardTagEn: "Butt attacks · Teammate brawls",
        metaZh: "4 人 · 2 天 · 从零到联机",
        metaEn: "4 people · 2 days · Multiplayer from scratch",
        summary: "这是一款伐木派对游戏，玩家扛着木头赶去交货，路上能用屁股攻击护林熊，联机时还能和队友互殴。",
        enSummary: "In this logging party game, you can fight bears with butt attacks while carrying logs, or turn those same moves on your teammates mid-delivery.",
        video: '/assets/video/forest-trailer.mp4?v=0354217-31b4a43',
        poster: '/assets/img/forest/home.webp?v=0354217-aa53f95',
        videoLabel: "实机集锦 · 00:33",
        enVideoLabel: "Gameplay highlights · 00:33",
        duel: { src: '/assets/img/forest/brawl.webp?v=0354217-e65599c', clip: '/assets/video/forest-brawl.mp4?v=0354217-4892ae4',
          zh: '队友互殴', en: 'Teammate brawl', time: '0:07' },
        scenes: [
          { src: '/assets/img/forest/opening.webp?v=0354217-186deaf', clip: '/assets/video/forest.mp4?v=0354217-cf64958',
            zh: '游戏开场', en: 'Opening sequence', time: '0:47' },
          { featured: true, src: '/assets/img/forest/moves.webp?v=0354217-2e1de3a', clip: '/assets/video/forest-moves.mp4?v=0354217-c719512',
            zh: '四招屁股攻击', en: 'Butt attacks', time: '0:09' },
          { src: '/assets/img/forest/loading.webp?v=0354217-04fba12', clip: '/assets/video/forest-loading.mp4?v=0354217-8b71840',
            zh: '加载动画与菜单转场', en: 'Loading & menu transition', time: '0:07' },
          { src: '/assets/img/forest/shake.webp?v=0354217-89fe238', clip: '/assets/video/forest-shake.mp4?v=0354217-40a76f9',
            zh: '豆豆上岸甩水', en: 'Shaking off water', time: '0:05' }
        ],
        stills: [
          { src: '/assets/img/forest/home.webp?v=0354217-aa53f95', zh: '游戏主界面与联机菜单', en: 'Main menu & lobby',
            next: { src: '/assets/img/forest/party.webp?v=0354217-490decc', zh: '联机菜单', en: 'Multiplayer menu' },
            note: '我用木牌区分单人和联机模式。点开可看两级菜单。',
            enNote: "I used wooden signs for solo and multiplayer. Open to see both menus." },
          { src: '/assets/img/forest/hud.webp?v=0354217-e765b60', zh: '伐木噪声', en: 'Noise meter',
            note: '噪声条贴着树干，方便玩家决定是否再砍一刀。',
            enNote: "The meter beside the trunk helps players decide when to stop chopping." },
          { src: '/assets/img/forest/delivery.webp?v=0354217-d5834dd', zh: '首趟运木', en: 'First delivery',
            note: '首次交货后撤去虚线，下一趟由玩家自己选路。',
            enNote: "After the first delivery, the dotted route disappears." }
        ],
        docStrips: [
          { id: 'forest-guide', title: '游戏设计与实机 · 10 页', enTitle: 'Game design & gameplay · 10 pages', pdf: '/assets/pdf/豆豆谷_关卡与试玩.pdf?v=20261224j-96cd43b', pages: [
            {src:'/assets/img/forest/guide-1.jpg?v=20261224j-48114e2'},
            {src:'/assets/img/forest/guide-2.jpg?v=0354217-c06dcd9'},
            {src:'/assets/img/forest/guide-3.jpg?v=0354217-7d54bbd'},
            {src:'/assets/img/forest/guide-4.jpg?v=0354217-57c2e1a'},
            {src:'/assets/img/forest/guide-5.jpg?v=0354217-a703cea'},
            {src:'/assets/img/forest/guide-6.jpg?v=0354217-25672b0'},
            {src:'/assets/img/forest/guide-7.jpg?v=0354217-55cd794'},
            {src:'/assets/img/forest/guide-8.jpg?v=0354217-3be97fe'},
            {src:'/assets/img/forest/guide-9.jpg?v=0354217-24b51e8'},
            {src:'/assets/img/forest/guide-10.jpg?v=0354217-6371101'}
          ] }
        ],
        links: [
          { label: '查看游戏与运行说明', enLabel: 'Game repository & setup', href: 'https://github.com/Cynthia-Mo-Ya/gamejam-forest', primary: true },
          { label: '游戏设计与实机 PDF', enLabel: 'Game design PDF', href: '/assets/pdf/豆豆谷_关卡与试玩.pdf?v=20261224j-96cd43b' }
        ]
      },

      {
        id: 'longwatch',
        contributions: [
          { zh: ["关卡设计", "我把八座堡垒间的支路连成四个回环，规划了 73 处交互点和 25 处野外事件，让玩家入夜前能绕回营地。"],
            en: ["Level design", "I linked eight forts with four side loops, planning 73 interaction points and 25 events along routes that lead back to camp by nightfall."] },
          { zh: ["遗物交互", "我为 14 类巨人遗物设计操作、角色动作和镜头反馈。玩家可以爬上巨车轮取宝箱，也能挥剑敲响战鼓震退怪物。"],
            en: ["Relic interactions", "I designed controls, movement and camera feedback for 14 types of giant relics. Players climb wheels for loot and strike drums to repel enemies."] },
          { zh: ["叙事与战斗", "我写了河谷三百年的历史，参与设计三种战技和 16 条改字誓言，也和队友一起定稿了宣传片。"],
            en: ["Story & combat", "I wrote 300 years of valley history, helped design three combat skills and 16 oaths, and finalized the trailer with my team."] },
        ],
        num: '02',
        code: 'LONG WATCH',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-longwatch.webp?v=12',
        heroImg: '/assets/img/longwatch/gallery-01.webp',
        catLabel: '团队完整可玩游戏 (Godot 4.7.2)',
        enCatLabel: 'Complete Playable Build (Godot 4.7.2)',
        title: '长夜守望者',
        enTitle: 'THE LONG WATCH · GODOT 4.7.2',
        cardTagZh: "可玩游戏 · 关卡与叙事",
        cardTagEn: "Playable game · Levels & story",
        metaZh: "3 人团队 · 16 天开发 · Windows 正式版",
        metaEn: "Team of three · 16 days · Windows release",
        summary: "一款 2.5D 动作生存游戏，玩家白天探索河谷、搜集补给，入夜后回到营地抵御敌人，守住营火。",
        enSummary: "In this 2.5D action survival game, players explore the valley for supplies by day and defend their campfire from enemies at night.",
        video: '/assets/video/longwatch-pv.mp4?v=3ec3774ddd',
        poster: '/assets/img/longwatch/video-poster.jpg',
        film: {
          zh: "实机宣传片", en: "Gameplay trailer", time: "05:30",
          chapters: [
            [0, "守夜序章", "Prologue"],
            [77, "白昼探索", "Daytime routes"],
            [104, "小灵同行", "Spirit guide"],
            [129, "河谷旅人", "Travelers"],
            [145, "巨人遗物", "Giant relics", true],
            [168, "守卫营火", "Camp defense"],
            [241, "改字立誓", "Word magic", true],
            [276, "雪地决战", "Final battle"]
          ]
        },
        scenes: [
          { src: '/assets/img/longwatch/campfires.webp?v=008043bb03', clip: '/assets/video/longwatch-campfires.mp4?v=ba20370610',
            zh: "从巨人遗骸到雪原", en: "From giant bones to snowfields", time: '0:16' },
          { src: '/assets/img/longwatch/relics.webp?v=e22ee84bb9', clip: '/assets/video/longwatch-relics.mp4?v=a6e276010c',
            zh: "巨人遗物互动", en: "Using giant relics", time: '0:11' },
          { src: '/assets/img/longwatch/oath.webp?v=8ffd6fb141', clip: '/assets/video/longwatch-oath.mp4?v=5957149d89',
            zh: "改写守夜规则", en: "Rewriting the night watch", time: '0:12' }
        ],
        ledgerNote: "",
        enLedgerNote: "",
        docStrips: [
          { id: 'lw-lvl', title: '关卡与系统设计 · 5P', enTitle: 'Level & System Doc · 5P', pdf: '/assets/pdf/longwatch/长夜守望者_关卡与系统设计文档.pdf', pages: lwLevel },
          { id: 'lw-brief', title: '项目说明', enTitle: 'Project Overview', pdf: '/assets/pdf/longwatch/长夜守望者_项目说明.pdf', pages: lwBrief },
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
        id: 'jinling',
        contributions: [
          { zh: ["双人解谜", "我把《红楼梦》里六个人物的困境设计成六章关卡。黛玉章里，温遇用绢袋收花，石青再用画笔把花瓣织成桥。"],
            en: ["Co-op puzzles", "I designed six chapters around six characters. In Daiyu’s chapter, Wenyu gathers petals in a silk pouch so Shiqing can paint a bridge."] },
          { zh: ["关系系统", "我用「理解度」和「靠近度」推导四种结局。两人即使完全理解彼此，也可以选择分开。"],
            en: ["Relationship design", "I tracked understanding and closeness separately across four endings. The pair can understand each other and still part ways."] },
          { zh: ["概念呈现", "我独立完成 50 页策划案和 35 页美术概念集，借助 AI 制作概念图与分镜，剪成 112 秒概念片。"],
            en: ["Concept work", "I produced a 50-page proposal, a 35-page art book and a 112-second film, using AI for concept art and storyboards."] },
        ],
        num: '03',
        code: 'JINLING',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-jinling.webp?v=12',
        heroImg: '/assets/img/jinling-art/jinling-art-03.webp',
        catLabel: '游戏概念与双人机制设计',
        enCatLabel: 'Co-op Narrative & Systems Concept',
        title: '金陵残梦',
        enTitle: 'REMNANT DREAM OF JINLING',
        cardTagZh: "个人策划案 · 概念 PV",
        cardTagEn: "Solo concept · Trailer",
        metaZh: "个人策划案 · 概念 PV · 2026.03 起",
        metaEn: "Solo proposal · Concept trailer · Since Mar 2026",
        summary: "这份双人分屏解谜游戏策划案改编自《红楼梦》，两名玩家分别看见机关构造和人物记忆，需要交换线索才能解谜。",
        enSummary: "In this split-screen puzzle game proposal based on Dream of the Red Chamber, one player sees mechanisms and the other sees memories, so they must trade clues to progress.",
        video: 'https://cynthia-mo-ya.github.io/assets/video/jinling-pv.mp4?v=14',
        poster: '/assets/img/posters/jinling-pv.jpg',
        videoLabel: "概念 PV · AI 辅助分镜 · 01:52",
        enVideoLabel: "Concept trailer · AI-assisted boards · 01:52",
        docStrips: [
          { id: 'jl-art', linkLabelZh: '打开游戏概念设计 PDF ↗', linkLabelEn: 'Game concept PDF ↗', title: '美术概念集 · 35P', enTitle: 'Art Concept Collection · 35P', pdf: '/assets/pdf/金陵残梦_游戏概念设计.pdf', pages: seqPages('/assets/img/jinling-art/jinling-art-', 35) },
          { id: 'jl-ppt', title: '概念 PPT 节选 · 22P', enTitle: 'Concept Deck · 22P', pdf: '/assets/pdf/金陵残梦_概念PPT.pdf', pages: seqPages('/assets/img/jinling-ppt/jinling-ppt-', 22) }
        ],
        links: [
          { label: '⚡ 进入交互式导航网站', enLabel: '⚡ Interactive Project Hub', href: 'https://cynthia-mo-ya.github.io/jinling-canmeng/', primary: true },
          { label: '完整概念设计文档 PDF', enLabel: 'Full Concept Design PDF', href: '/assets/pdf/金陵残梦_游戏概念设计.pdf' },
          { label: '概念 PPT PDF', enLabel: 'Concept Deck PDF', href: '/assets/pdf/金陵残梦_概念PPT.pdf' }
        ]
      },

      {
        id: 'lico',
        contributions: [
          { zh: ["美术构图", "我把 20 种构图整理成 10 页 AI 绘图提示词指南。用门洞框住狸，再用蜿蜒的山路把视线引向远景。"],
            en: ["Art direction", "I wrote a 10-page AI prompt guide covering 20 compositions, using doorways to frame Lico and winding paths to draw the eye into the distance."] },
          { zh: ["策划与剪辑", "我参与旅行玩法策划，和队友合做 8 页宣传提案，在队友初剪的基础上一起完成了 1 分 58 秒的讲解视频。"],
            en: ["Design & editing", "I helped plan travel interactions, co-created an eight-slide pitch and worked with the team to refine a teammate’s rough cut into a 1:58 walkthrough."] },
        ],
        num: '04',
        code: 'LICO DIARY',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-lico.webp?v=12',
        heroImg: '/assets/img/lico/promo-2.webp',
        catLabel: '团队游戏 Demo 研发',
        enCatLabel: 'Team Playable Windows Demo',
        title: '狸的旅行日记',
        enTitle: "LICO'S TRAVEL DIARY",
        cardTagZh: "团队 Demo · AI 美术构图",
        cardTagEn: "Team demo · AI art direction",
        metaZh: "团队作品 · Windows Demo · 2026.08–09",
        metaEn: "Team project · Windows demo · Aug–Sep 2026",
        summary: "在这款 AI 宠物旅行游戏中，玩家用文字描述目的地，和宠物狸一起旅行、拍照，再通过信件和画作回顾旅程。",
        enSummary: "In this AI pet travel game, players describe a destination, explore it with Lico, take photos and revisit the trip through letters and drawings.",
        video: '/assets/video/lico-walkthrough.mp4?v=d57594464d',
        poster: '/assets/img/lico/travel-title.webp?v=b87dfa2493',
        film: {
          zh: "实机讲解", en: "Walkthrough", time: "01:58",
          chapters: [
            [0, "旅行开场", "Opening"],
            [7, "许愿出发", "Make a wish"],
            [35, "旅行偏好", "Trip settings"],
            [46, "场景互动", "Exploring"],
            [58, "切换风景", "New scenery", true],
            [73, "取景拍照", "Take a photo"],
            [87, "书信与画", "Letters & art", true],
            [102, "海边留言", "Beach notes"]
          ]
        },
        scenes: [
          { src: '/assets/img/lico/scenery.webp?v=47b0f0efa7', clip: '/assets/video/lico-scenery.mp4?v=92b66c7f57',
            zh: "从花田到海岸", en: "From flower fields to the coast", time: '0:14' },
          { src: '/assets/img/lico/camera.webp?v=aa7f843bea', clip: '/assets/video/lico-camera.mp4?v=bc4a5b0995',
            zh: "取景与旅行相册", en: "Taking photos & browsing the album", time: '0:12' },
          { src: '/assets/img/lico/letter.webp?v=76dc045efc', clip: '/assets/video/lico-letter.mp4?v=cfb0767ffa',
            zh: "给狸写信，收一幅画", en: "A drawing in reply", time: '0:11' }
        ],
        ledgerNote: "长期玩法见策划案，试玩 Demo 请邮件联系。",
        enLedgerNote: "The design documents include planned features. Email me for the playable demo.",
        docStrips: [
          { id: 'lc-ppt', title: '宣传 PPT · 8P', enTitle: 'Pitch Deck · 8P', pdf: '/assets/pdf/lico/宣传PPT.pdf', pages: licoPres },
          { id: 'lc-cmp', title: '构图提示词整理 · 10P', enTitle: 'Composition Prompts · 10P', pdf: '/assets/pdf/lico/构图提示词整理.pdf', pages: licoComp },
          { id: 'lc-gdd', title: '游戏主策划案 · 9P', enTitle: 'Main GDD · 9P', pdf: '/assets/pdf/lico/游戏主策划案.pdf', pages: licoGdd },
          { id: 'lc-letter', title: '书画模块', enTitle: 'Letter & Painting', pdf: '/assets/pdf/lico/书画模块策划.pdf', pages: licoLet },
          { id: 'lc-character', title: '宠物形象', enTitle: 'Pet Design Brief', pdf: '/assets/pdf/lico/宠物形象需求.pdf', pages: licoChar },
          { id: 'lc-inspiration', title: '灵感词库', enTitle: 'Inspiration Lexicon', pdf: '/assets/pdf/lico/灵感词库.pdf', pages: licoInsp },
          { id: 'lc-music', title: '音乐提示词', enTitle: 'Music Prompts', pdf: '/assets/pdf/lico/AI音乐提示词.pdf', pages: licoMus }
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
        contributions: [
          { zh: ["关卡布局", "我独立搭建了 UE 5.8 农场白盒，把六段记忆藏在不同高度。玩家跳过荷叶拿木马，爬上风车找种子。"],
            en: ["Level layout", "I built the UE 5.8 blockout around six keepsakes at different heights. Players cross lily pads for a toy horse and climb a windmill for seeds."] },
          { zh: ["灯光引导", "我用暖色球灯标路、青色光柱标遗物、金光标祭坛，让玩家不用任务箭头也能找到方向。"],
            en: ["Wayfinding", "I used warm lamps for paths, cyan beams for keepsakes and gold for the altar, guiding players without quest arrows."] },
          { zh: ["蓝图实现", "我用蓝图实现了收集和战斗。集齐遗物后祭坛解锁，整座农场迎来破晓。"],
            en: ["Blueprints", "I built combat and collection in Blueprints. Finding all six items unlocks the altar and brings dawn to the farm."] },
        ],
        num: '05',
        code: 'HAUNTED FARM',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-farm.webp?v=12',
        heroImg: '/assets/img/posters/farm.jpg',
        catLabel: 'UE5.8 关卡设计与白盒落地',
        enCatLabel: 'UE5.8 Level Design & Blockout',
        title: '闹鬼农场',
        enTitle: 'HAUNTED FARM · UE5.8 WHITE-BOX',
        cardTagZh: "个人白盒 · 灯光引导",
        cardTagEn: "Solo blockout · Lighting",
        metaZh: "个人作品 · UE 5.8 可玩白盒 · 2026.06",
        metaEn: "Solo project · Playable UE 5.8 blockout · Jun 2026",
        summary: "这是一个可玩的夜间农场探索关卡，玩家循着灯光找齐六件遗物，击败守门恶灵，让农场迎来破晓。",
        enSummary: "In this playable exploration level, players follow lights across a farm at night, collect six keepsakes and defeat a guardian spirit to bring back daylight.",
        video: 'https://cynthia-mo-ya.github.io/assets/video/farm-walkthrough.mp4?v=14',
        poster: '/assets/img/posters/farm.jpg',
        videoLabel: "白盒实机走查",
        enVideoLabel: "Blockout walkthrough",
        docStrips: [
          { id: 'fm-doc', title: '关卡设计完整文档 · 9P', enTitle: 'Level Design Document · 9P', pdf: '/assets/pdf/闹鬼农场_关卡设计文档.pdf?v=2', pages: seqPages('/assets/img/farm/farm-', 9, '.webp?v=2') }
        ],
        links: [
          { label: '📄 打开完整关卡设计文档 PDF (9P)', enLabel: '📄 Open Full Level Design PDF (9P)', href: '/assets/pdf/闹鬼农场_关卡设计文档.pdf?v=2', primary: true }
        ]
      },

      {
        id: 'moba',
        enVideoLabel: "Champion concept",
        videoLabel: "英雄概念设计",
        contributions: [
          { zh: ["技能设计", "我围绕「替队友挡下致命一击」设计了五个技能。大招「替死契」最多转移 80% 的伤害，对手能拉开两人的距离断开连接。"],
            en: ["Kit design", "I designed five abilities around taking a lethal hit for an ally. Death Pact redirects up to 80% of damage, but enemies can separate the pair to break the link."] },
          { zh: ["平衡评估", "我编制了 1 至 15 级成长表，对照同类辅助，用木桩模拟和整局推演评估保护能力。角色概念图由我写提示词、AI 生成。"],
            en: ["Balance study", "I mapped levels 1–15 and compared other supports through simulated dummy tests and matches. I wrote the prompts for the AI-generated character art."] },
        ],
        num: '06',
        code: 'MAKAVI',
        chapterGroup: 'game',
        coverImg: '/assets/img/covers/cover-moba.webp?v=13',
        heroImg: '/assets/img/moba/moba-hero.webp?v=13',
        catLabel: 'MOBA 英雄机制与数值对抗平衡',
        enCatLabel: 'MOBA Champion Kit & Numerical Balance',
        title: '玛卡薇 · 缚命船医',
        enTitle: 'MAKAVI · THE LIFEBOUND SHIP-SURGEON',
        cardTagZh: "英雄设计 · 数值模拟",
        cardTagEn: "Champion design · Balance",
        metaZh: "个人方案 · 5 个技能 · 15 级数值表",
        metaEn: "Solo concept · 5 abilities · 15 levels",
        summary: "玛卡薇是我为《英雄联盟手游》设计的原创辅助英雄，她能替队友承受部分致命伤害，自己也可能因此倒下。",
        enSummary: "Makavi is my support champion concept for Wild Rift, designed to save a teammate by taking part of a lethal hit at the risk of her own life.",
        docStrips: [
          { id: 'mb-doc', title: '英雄设计与平衡评估完整文档 · 25P', enTitle: 'Champion Design & Balance Doc · 25P', pdf: '/assets/pdf/MOBA英雄设计_玛卡薇.pdf', pages: seqPages('/assets/img/moba/moba-', 25) }
        ],
        links: [
          { label: '📄 打开完整英雄设计文档 PDF (25P)', enLabel: '📄 Open Full Champion Design PDF (25P)', href: '/assets/pdf/MOBA英雄设计_玛卡薇.pdf', primary: true }
        ]
      },

      {
        id: 'aipm',
        enVideoLabel: "Release planning study",
        videoLabel: "版本管理方案",
        contributions: [
          { zh: ["版本接手", "我以《英雄联盟手游》7.1 版本为例，推演接手后的 48 小时，安排游戏体验、资料核对和访谈。"],
            en: ["Handover", "For a Wild Rift 7.1 case study, I planned play sessions, document checks and interviews for the first 48 hours."] },
          { zh: ["冲刺决策", "核心程序员临时被借调，我在排期里优先保留交接时间，再重排测试、评估新增需求。"],
            en: ["Sprint planning", "In a staffing scenario, I protected handover time first, then rescheduled testing and assessed a late feature request."] },
          { zh: ["风险看板", "我借助 AI 搭建并上线风险看板，把版本进度和玩家反馈放在一起，配套设计了复盘和季度迭代计划。"],
            en: ["Dashboard", "I built and published a risk dashboard with AI assistance, combining progress and player feedback. I also drafted a retrospective and quarterly roadmap."] },
        ],
        num: '07',
        code: 'AI × GAME PM',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-aipm.webp?v=13',
        heroImg: '/assets/img/aipm/aipm-hero.webp?v=13',
        catLabel: '游戏版本项目管理与在线风险看板',
        enCatLabel: 'Game Version PM & Live Risk Kanban',
        title: 'AI 赋能游戏项目管理',
        enTitle: 'AI-EMPOWERED GAME PROJECT MANAGEMENT',
        cardTagZh: "版本推演 · 在线风险看板",
        cardTagEn: "Release planning · Dashboard",
        metaZh: "个人推演 · 以《英雄联盟手游》7.1 版本为例",
        metaEn: "Individual simulation · Wild Rift patch 7.1",
        summary: "冲刺期同时遇到人手不足、需求变更和范围冲突。我按紧急度和玩家影响排出优先级。",
        enSummary: "In a release simulation, I prioritized competing staffing, feature and scope changes by urgency and player impact.",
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
        contributions: [
          { zh: ["赛制与宣传", "我参与策划三天赛程，制作报名长图、对阵表和倒计时海报，组织报名群和比赛群。33 人报名，30 人确认参赛。"],
            en: ["Planning & promotion", "I helped plan the three-day tournament, designed sign-up graphics, brackets and countdown posters, and ran the chats. Of 33 entrants, 30 confirmed."] },
          { zh: ["直播与剪辑", "我协调同学补上第二个解说席位，从海选到决赛的直播录像里选出精彩回合，剪成 9 分 16 秒的集锦。"],
            en: ["Broadcast & editing", "I recruited a second caster and edited the best rounds from the qualifiers through the finals into a 9:16 highlight reel."] },
        ],
        num: '08',
        code: 'VALORANT CUP',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-valorant.webp?v=13',
        heroImg: '/assets/img/valorant/live-cover.webp',
        catLabel: '赛事策划、社群运营与直播落地',
        enCatLabel: 'Live Tournament, Community & Broadcast',
        title: '无畏契约娱乐水友赛',
        enTitle: 'VALORANT COMMUNITY CUP',
        cardTagZh: "三日赛事 · 宣传与社群",
        cardTagEn: "Tournament · Promotion",
        metaZh: "团队赛事 · 30 人参赛确认 · 2026.06",
        metaEn: "Team event · 30 confirmed players · Jun 2026",
        summary: "三个玩家社群组队参赛，从海选到决赛，连续三天直播。",
        enSummary: "Three player communities competed in a three-day livestreamed tournament.",
        video: 'https://cynthia-mo-ya.github.io/assets/video/valorant-highlights.mp4?v=14',
        poster: '/assets/img/valorant/video-poster.jpg',
        videoLabel: "赛事集锦 · 09:16",
        enVideoLabel: "Highlights · 09:16",
        eventLedger: {
          stats: [
            { kZh: '报名登记', kEn: 'Registered', v: '33' },
            { kZh: '确认选手', kEn: 'Confirmed', v: '30', subZh: '替补 2 人 · 未确认 1 人', subEn: '2 subs · 1 unconfirmed' },
            { kZh: '正式比赛日', kEn: 'Matchdays', v: '3', subZh: '06.25 海选 → 06.26 小组 → 06.27 半决/总决', subEn: '06.25 Quals → 06.26 Groups → 06.27 Finals' }
          ],
          communitiesZh: ['微信 · 光核实战训练生 1 期群', 'QQ · 光核高校共创 1 群（报名群）', 'QQ · 光核玩家前哨群'],
          communitiesEn: ['WeChat · Guanghe Cohort 1 Group', 'QQ · Guanghe College Applicant Group 1', 'QQ · Guanghe Player Outpost']
        },
        docStrips: [
          { id: 'ev-prm', title: '宣发专项策划案 · 4P', enTitle: 'Promotion Plan · 4P', pdf: '/assets/pdf/valorant/光核共创杯水友赛_宣发专项策划案.pdf', pages: evPromo },
          { id: 'ev-ann', title: '群宣文案 · 8P', enTitle: 'Announcements · 8P', pdf: '/assets/pdf/valorant/光核共创杯水友赛_群宣文案.pdf', pages: evAnn },
          { id: 'ev-rules', title: '赛制专项', enTitle: 'Rules & Roles', pdf: '/assets/pdf/valorant/光核共创杯水友赛_赛制专项.pdf', pages: evRule },
          { id: 'ev-fmt', title: '小型赛事赛制方案', enTitle: 'Tournament Format', pdf: '/assets/pdf/valorant/无畏契约_小型赛事赛制方案.pdf', pages: evFmt },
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
        contributions: [
          { zh: ["体验设计", "我担任主策划，用一张典当单串起四段体验。参与者蒙眼闻到花露水、听见夏天的声音，再摘下眼罩寻找记忆里的竹蜻蜓。"],
            en: ["Experience design", "As lead designer, I connected four stages with a pawn ticket. Visitors smell floral cologne and hear summer sounds before lifting a blindfold to find a bamboo dragonfly."] },
          { zh: ["现场统筹", "我编写引导台本、培训引导员，统筹八人团队搭建三个感官舱并完成全校路演，独立撰写了 13 页结项汇报。"],
            en: ["Production", "I scripted the experience, trained guides and coordinated our eight-person team across three sensory booths. I wrote the 13-page final report."] },
        ],
        num: '09',
        code: 'PAWNSHOP',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-pawnshop.webp?v=12',
        heroImg: '/assets/img/pawnshop/receipt-design.webp',
        catLabel: '线下五感体验策划与 8 人统筹',
        enCatLabel: 'Sensory Experience Design & 8-Person PM',
        title: '记忆当铺',
        enTitle: 'THE MEMORY PAWNSHOP',
        cardTagZh: "8 人团队 · 主策划与统筹",
        cardTagEn: "Team of eight · Design lead",
        metaZh: "8 人团队 · 校园路演 · 2026.04",
        metaEn: "Team of eight · Campus event · Apr 2026",
        summary: "参与者带着一张典当单，在声音、气味和触感里重访记忆，最后为它估价。",
        enSummary: "Visitors carry a pawn ticket through sound, scent and touch before putting a value on a memory.",
        video: 'https://cynthia-mo-ya.github.io/assets/video/pawnshop-vlog.mp4?v=14',
        poster: '/assets/img/posters/pawnshop-vlog.jpg?v=14',
        videoLabel: "活动实录",
        enVideoLabel: "Event footage",
        flowSteps: {
          zh: ['01 典当估重', '02 蒙眼入舱（听/嗅/触）', '03 睁眼探索与典金结算', '04 记忆长廊留存'],
          en: ['01 Pawn Appraisal', '02 Blindfolded Sensory Pods', '03 Eyes-Open Gold Settlement', '04 Memory Corridor']
        },
        docStrips: [
          { id: 'ps-ppt', title: '结项汇报 PPT · 13P（独立完成）', enTitle: 'Final Report Deck · 13P (Solo)', pdf: '/assets/pdf/记忆当铺_汇报PPT.pdf', pages: seqPages('/assets/img/pawnshop-ppt/pawnshop-ppt-', 13) }
        ],
        links: [
          { label: '📑 下载完整汇报 PPT PDF (13P)', enLabel: '📑 Download Report Deck PDF (13P)', href: '/assets/pdf/记忆当铺_汇报PPT.pdf', primary: true }
        ]
      },

      {
        id: 'system',
        contributions: [
          { zh: ["互动规则", "我提出让同学用身体和画笔模拟互动系统，和队友设计了动作规则。挥手画点，跳跃画放射线，转圈画弧线。"],
            en: ["Interaction design", "I proposed a human-powered drawing system. We mapped waves to dots, jumps to radiating lines and spins to arcs."] },
          { zh: ["现场统筹", "我带领八人团队划分场地、安排角色轮换，制作循环演示视频，并为全班 29 人现场讲解、示范。"],
            en: ["Production", "I led an eight-person team, planned the space and role rotations, edited a looping tutorial and demonstrated the activity to a class of 29."] },
        ],
        num: '10',
        code: 'THE SYSTEM',
        chapterGroup: 'pm',
        coverImg: '/assets/img/covers/cover-system.webp?v=12',
        heroImg: '/assets/img/system/system-poster.webp',
        catLabel: '互动系统机制与现场统筹',
        enCatLabel: 'Human Interactive Pipeline & PM',
        title: '你就是系统',
        enTitle: 'YOU ARE THE SYSTEM',
        cardTagZh: "8 人团队 · 互动机制与统筹",
        cardTagEn: "Team of eight · Interaction",
        metaZh: "8 人团队 · 29 人参与 · 2026.03",
        metaEn: "Team of eight · 29 participants · Mar 2026",
        summary: "一人做动作，一人同步模仿，另一人把动作画下来。三个人就能组成一块互动画布。",
        enSummary: "One person moves, a second mirrors the gesture and a third draws it. Together they form a living canvas.",
        video: 'https://cynthia-mo-ya.github.io/assets/video/system-vlog.mp4?v=14',
        poster: '/assets/img/posters/system-vlog.jpg',
        videoLabel: "现场演示",
        enVideoLabel: "Live demonstration",
        flowSteps: {
          zh: ['01 体验者（姿态输入）', '02 模仿者（动作转译）', '03 绘画者（实时成画）', '04 系统反馈闭环'],
          en: ['01 Participant (Input)', '02 Mimic (Process)', '03 Painter (Live Render)', '04 Feedback Closure']
        },
        docStrips: [
          { id: 'sy-ppt', title: '宣讲 PPT · 7P', enTitle: 'Presentation Deck · 7P', pdf: '/assets/pdf/你就是系统_宣讲PPT.pdf', pages: seqPages('/assets/img/system-ppt/system-ppt-', 7) }
        ],
        links: [
          { label: '📑 下载宣讲 PPT PDF (7P)', enLabel: '📑 Download Presentation PDF (7P)', href: '/assets/pdf/你就是系统_宣讲PPT.pdf', primary: true }
        ]
      },

      {
        id: 'gameart',
        enVideoLabel: "Selected work",
        videoLabel: "作品集选页",
        contributions: [
          { zh: ["原创手绘", "我手绘了《异兽志》和「城市英雄」系列，把角色职责画进装备。星际判官一旦判错，手里的天平就会倾斜。"],
            en: ["Character art", "I drew the bestiary and City Heroes series, designing gear around each job. The interstellar judge’s scales tip at an unfair ruling."] },
          { zh: ["双视角设定", "我主导《金陵残梦》的美术设定，用冷蓝表现石青看见的结构，暖金表现温遇感知的情绪，借助 AI 生成概念图。"],
            en: ["Art direction", "I directed the art for Remnant Dream of Jinling, using cool blues for structure and warm gold for emotion. I used AI to generate concept images."] },
          { zh: ["造型与速写", "我绘制载具和建筑，练习体积与透视，也拆解昆虫的关节和甲壳，用人物速写研究姿态与重心。"],
            en: ["Drawing studies", "I studied volume and perspective through vehicles and buildings, drew insect anatomy and sketched poses to understand balance."] },
        ],
        num: '11',
        code: 'GAME ART',
        chapterGroup: 'art',
        coverImg: '/assets/img/covers/cover-gameart.webp?v=20261222b',
        heroImg: '/assets/img/gameart/gameart-01.webp',
        catLabel: '手绘原创、叙事预研与视觉研究',
        enCatLabel: 'Original Design, Jinling Pre-Research & Studies',
        title: '游戏美术作品集',
        enTitle: 'GAME ART & VISUAL PORTFOLIO',
        cardTagZh: "原创手绘 · 概念设定",
        cardTagEn: "Drawing · Concept art",
        metaZh: "个人作品 · 角色、载具与场景",
        metaEn: "Personal work · Characters, vehicles and environments",
        summary: "从角色剪影到建筑透视，我用草图试出画面的视觉重心和玩家的视线走向。",
        enSummary: "I use sketches to test where the eye lands, from character silhouettes to architectural perspective.",
        hideTopMediaCard: true,
        docStrips: [
          { id: 'ga-all', linkLabelZh: '打开作品说明 PDF ↗', linkLabelEn: 'Portfolio notes PDF ↗', title: '游戏美术作品集 · 28 页与说明', enTitle: 'Game Art Portfolio · Plates & Notes', pdf: '/assets/pdf/莫心雅_游戏美术_说明.pdf', pages: gameArtCuratedPages }
        ],
        links: [
          { label: '📄 打开美术能力说明 PDF', enLabel: '📄 Open Art Capability Statement PDF', href: '/assets/pdf/莫心雅_游戏美术_说明.pdf', primary: true }
        ]
      }
    ],

    /* Section 04: Compact 4-Tag Workflow + Pure-Icon 28 Tools Matrix + Expanded Player Profile (+9 New Titles!) */
    aiWorkflow: [
          {"step": "01", "zhT": "定目标", "zhD": "明确玩家动作与验收条件", "enT": "Set the goal", "enD": "Define player actions and success criteria."},
          {"step": "02", "zhT": "做原型", "zhD": "Figma 画动线，Codex 辅助实现", "enT": "Prototype", "enD": "Map routes in Figma. Prototype with Codex."},
          {"step": "03", "zhT": "查逻辑", "zhD": "用 Claude Code 追踪触发条件", "enT": "Check logic", "enD": "Trace triggers with Claude Code."},
          {"step": "04", "zhT": "实机走查", "zhD": "在 UE 或 Godot 复核节奏", "enT": "Playtest", "enD": "Test pacing in Unreal or Godot."}
        ],

    toolsMatrix: [
      { name: 'Codex', icon: 'codex', agent: true, catZh: '交互原型与调试', catEn: 'Prototyping & debugging', noteZh: '我把玩法拆成触发条件、操作和反馈，用 Codex 搭出可玩的原型，再复现问题、逐项调试。', noteEn: 'I break mechanics into triggers, actions and feedback, then use Codex to build a playable prototype and reproduce bugs.' },
      { name: 'Claude Code', icon: 'claudecode', agent: true, catZh: '代码分析与修改', catEn: 'Code analysis & editing', noteZh: '我用 Claude Code 追踪交互逻辑，定位需要改动的脚本，再逐项核对修改前后的行为。', noteEn: 'I use Claude Code to trace interaction logic, identify the scripts to change and compare behavior before and after each edit.' },
      { name: 'Antigravity', icon: 'antigravity', agent: true, catZh: '任务拆解与验收', catEn: 'Task planning & validation', noteZh: '我在 Antigravity 里拆分开发任务，限定每步能改的文件，按验收标准检查运行结果。', noteEn: 'In Antigravity I divide work into tasks, specify which files each can change and check the results against acceptance criteria.' },
      { name: 'Unreal Engine 5.8', icon: 'unrealengine', catZh: '关卡白盒与引擎', catEn: 'Level Blockout', noteZh: "在腾讯实习中复核街区白盒的转角视线、跨层通路与局部碰撞。在《闹鬼农场》中制作可玩白盒与蓝图交互。", noteEn: "Reviewed sightlines, vertical routes and local collision at Tencent. Built the playable blockout and Blueprint interactions in Haunted Farm." },
      { name: 'Figma', icon: 'figma', catZh: '关卡平面 Layout', catEn: '2D Level Layout', noteZh: "在腾讯实习中手绘样板街区的主次路网与普通楼栋，参与地标位置和路线迭代。", noteEn: "Drew the road hierarchy and ordinary buildings of a sample district at Tencent and helped refine routes and landmarks." },
      { name: 'Godot 4.7.2', mono: 'GD', catZh: '游戏引擎', catEn: 'Game Engine', noteZh: '《长夜守望者》无缝 3D 河谷关卡拓扑、73 处交互 POI 与完整可玩正式版联调', noteEn: 'The Long Watch seamless 3D valley topology, 73 POIs & playable Windows build' },
      { name: 'Tripo 3D', mono: '3D', catZh: '3D 资产白盒', catEn: '3D White-box', noteZh: '快速生成远古遗迹白盒占位模型，加速 3D 空间尺度与视线防遮挡验证', noteEn: 'Rapid 3D blockout meshes for spatial scale and camera occlusion checks' },
      { name: 'Procreate', mono: 'Pr', catZh: '手绘与原画', catEn: 'Digital Painting', noteZh: '手绘原创角色设定、建筑场景构图、分镜草图绘制与概念图后期精修', noteEn: 'Hand-drawn character sheets, architectural layouts, storyboards & paint-overs' },
      { name: '剪映 CapCut', icon: 'capcut', catZh: '影像与 PV 剪辑', catEn: 'Video Editing', noteZh: '与队友共同剪辑打磨《长夜守望者》5:30 实机 PV 与《狸》1:58 演示视频，剪辑 9:16 无畏契约水友赛集锦', noteEn: 'Co-edited 5:30 Long Watch PV & 1:58 Lico walkthrough with teammates; edited 9:16 VALORANT tournament reel' },
      { name: 'Cursor', icon: 'cursor', catZh: '原型辅助构建', catEn: 'AI IDE', noteZh: '辅助搭建交互展示原型与批量文档图像处理脚本', noteEn: 'Rapid interactive web prototypes and automated asset tooling' },
      { name: '即梦 Seedance', mono: '即', catZh: '动态分镜', catEn: 'AI Animatics', noteZh: '《金陵残梦》112 秒概念 PV 图生视频动态镜头生成', noteEn: 'Image-to-video dynamic storyboard shots for the 112s Jinling concept PV' },
      { name: '可灵 Kling', mono: '灵', catZh: '动态分镜', catEn: 'AI Animatics', noteZh: '氛围镜头动态化实验与概念预告片镜头预演', noteEn: 'Atmospheric motion studies and concept animatic previews' },
      { name: 'Suno', icon: 'suno', catZh: '音频草图', catEn: 'Audio Sketching', noteZh: '《狸的旅行日记》旅途氛围音乐提示词实验与情绪参考小样', noteEn: 'Atmospheric BGM prompt sketching for Lico’s Travel Diary' },
      { name: 'Notion', icon: 'notion', catZh: '团队统筹与考据', catEn: 'PM & Research', noteZh: '8 人团队里程碑与台本统筹、现实建筑动线与开放世界关卡灵感库归档', noteEn: '8-person team milestones/scripts & real-world architectural level-design wikis' },
      { name: 'Pinterest', icon: 'pinterest', catZh: '地标与建筑考据', catEn: 'Spatial Reference', noteZh: '收集现实地点地貌、真实建筑空间结构与关卡母题参考图板', noteEn: 'Real-world location topology, architectural flow and spatial motif curation' },
      { name: 'Canva', icon: 'canva', catZh: '协同宣发排版', catEn: 'Event Collateral', noteZh: '赛事与校园路演宣发物料、汇报文稿快速协同排版', noteEn: 'Tournament and campus roadshow collateral & collaborative decks' },
      { name: 'Python', icon: 'python', catZh: '数值模拟与脚本', catEn: 'Simulation & CLI', noteZh: '《玛卡薇》四步对局平衡模拟脚本与文档自动化处理', noteEn: 'Makavi 4-step combat balance simulation scripts & batch asset tooling' },
      { name: 'Git / GitHub', icon: 'github', catZh: '版本管理与协作', catEn: 'Version control', noteZh: '用 Git 同步游戏工程分支、提交资产，和队友在 GitHub 上协作，管理作品集与风险看板的源码。', noteEn: 'I use Git for branches and asset commits, and GitHub to collaborate on games and manage my portfolio and risk dashboard.' },
      { name: 'Next.js', icon: 'nextdotjs', catZh: '交互展示框架', catEn: 'Web Framework', noteZh: '《金陵残梦》交互导航站与《版本风险看板》前端框架（AI 辅助工程）', noteEn: 'Jinling interactive hub & live PM risk dashboard frontend (AI-assisted)' },
      { name: 'React', icon: 'react', catZh: '状态化看板', catEn: 'UI Components', noteZh: '构建可交互策划演示面板与风险预警可视化组件（AI 辅助工程）', noteEn: 'Interactive design playbooks and risk visualization widgets (AI-assisted)' },
      { name: 'Node.js', icon: 'nodedotjs', catZh: '自动化构建', catEn: 'Build tools', noteZh: '作品集本地构建与脚本检查', noteEn: 'Local builds and script checks for the portfolio' },
      { name: 'Vercel', icon: 'vercel', catZh: '云端部署', catEn: 'Cloud Hosting', noteZh: '部署交互导航站和版本风险看板', noteEn: 'Hosts interactive project hubs and a live project risk dashboard' },
      { name: 'Supabase', icon: 'supabase', catZh: '轻量数据同步', catEn: 'Cloud State', noteZh: '在线交互原型轻量状态存储实验', noteEn: 'Lightweight cloud state experiments for web prototypes' }
    ],

    playerProfile: [
      {
        code: 'SHELF 01',
        badgeZh: '核心方向',
        badgeEn: 'CORE TRACK',
        titleZh: "叙事与空间",
        titleEn: "Environmental storytelling",
        gamesZh: '艾迪芬奇的记忆 · 底特律：变人 · 奇异人生 · 风之旅人 · 锈湖系列 · 全网公敌 · 纸房子 · Flower · 光·遇 · 纪念碑谷',
        gamesEn: 'What Remains of Edith Finch · Detroit: Become Human · Life is Strange · Journey · Rusty Lake · Cyber Manhunt · Paper House · Flower · Sky · Monument Valley',
        noteZh: "我留意场景怎样用光线、高差和声音讲故事。",
        noteEn: "How light, height and sound tell a story."
      },
      {
        code: 'SHELF 02',
        badgeZh: '核心方向',
        badgeEn: 'CORE TRACK',
        titleZh: "双人协作",
        titleEn: "Co-op design",
        gamesZh: '双人成行 · 逃出生天 · 双影奇境 · 胡闹厨房 · 猫和老鼠手游',
        gamesEn: 'It Takes Two · A Way Out · Split Fiction · Overcooked! · Tom and Jerry: Chase',
        noteZh: "我关注两人各自能看见和需要交换的线索。",
        noteEn: "What each player sees and needs to share."
      },
      {
        code: 'SHELF 03',
        badgeZh: '开放世界 · 射击 · 模拟循环',
        badgeEn: 'OPEN WORLD · FPS · LOOPS',
        titleZh: "路线与资源",
        titleEn: "Routes & resources",
        gamesZh: '赛博朋克2077 · GTA5 · 原子之心 · 无畏契约 · 和平精英 · 使命召唤手游 · 潜水员戴夫 · 星露谷物语 · 英雄联盟手游 · 明日方舟 · 我的世界 · 奇迹暖暖 · 食物语 · Phigros',
        gamesEn: 'Cyberpunk 2077 · GTA5 · Atomic Heart · VALORANT · Peacekeeper Elite · CODM · Dave the Diver · Stardew Valley · Wild Rift · Arknights · Minecraft · Shining Nikki · Tale of Food · Phigros',
        noteZh: "我比较走近路和绕路时的视野、风险与收益。",
        noteEn: "How shortcuts change visibility, risk and reward."
      }
    ]
  };
})();
