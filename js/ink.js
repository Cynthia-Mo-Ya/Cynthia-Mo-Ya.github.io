/* Paper silhouettes, colour plates and pen lines, shared by the index and file headings. */
const attachInkDetails = (() => {
  const designs = {
    jinling: {
      tint:'#f2b446',pen:'#a72f28',
      cut:'M45 44C30 10 2 6 11 36Q14 49 29 53C7 66 19 91 38 77L51 60Q73 87 82 69Q88 56 72 50C96 38 90 4 78 12Q59 19 51 43Z',
      paint:'M42 45Q7 1 16 38L37 51Q14 69 26 77L48 56ZM55 49Q75 6 83 19Q88 43 62 49Q87 54 75 70L52 57Z',
      lines:'M40 27Q53 41 53 66L47 44Q45 35 59 23M18 29L42 49L27 47M77 24L57 47L73 38M32 62L43 56M60 55L72 63',
      accent:'M35 68L43 57M57 53L66 63M20 38L27 43M73 31L79 25'
    },
    longwatch: {
      tint:'#ff9952',pen:'#b43422',
      cut:'M16 63Q11 49 27 28Q25 44 35 44Q50 31 45 8Q71 19 68 42L80 31Q99 72 64 78L81 83L78 92L47 84L18 91L15 82L32 77Q22 76 16 63Z',
      paint:'M25 62Q20 49 26 45Q34 55 43 44Q57 30 51 19Q68 35 61 56L80 42Q89 71 57 76L36 76Z',
      lines:'M19 81L65 73M34 79L77 88M30 85L47 81M34 70Q27 58 48 47L53 36Q58 43 55 57L67 52Q70 67 56 71',
      accent:'M41 71L50 53L55 63L60 61L54 72ZM18 19L17 12M75 23L82 13'
    },
    forest: {
      tint:'#e5ad68',pen:'#305841',
      cut:'M14 43Q8 24 24 21L65 12C87 11 103 55 77 64L35 82Q13 91 10 63Z',
      paint:'M14 43Q8 24 24 21L65 12C87 11 103 55 77 64L35 82Q54 57 31 37Q15 26 14 43Z',
      lines:'M26 21Q48 26 51 55Q54 74 35 82M20 39C5 55 28 91 39 69C47 55 31 30 20 39ZM28 50C22 50 25 64 32 63Q39 55 28 50M52 33L74 25M60 56L84 46M55 43L67 39',
      accent:'M53 77Q66 71 79 79Q89 88 95 79M65 75L70 67M73 75L82 69M82 81L89 75M81 83L74 88'
    },
    lico: {
      tint:'#edac68',pen:'#bb3827',
      cut:'M17 42L13 16Q12 8 37 27Q48 22 62 26Q84 6 85 20L82 41C110 81 36 93 12 67Q3 57 17 42Z',
      paint:'M18 22L35 31Q56 25 63 32L80 20L76 43Q92 58 76 67L53 54L47 53L25 68L14 56L23 39Z',
      lines:'M26 43Q40 34 44 48Q49 62 28 61Q16 55 26 43ZM59 42Q70 35 77 46Q84 57 67 60Q50 57 59 42ZM47 60L54 60L51 64L47 60M51 65Q49 72 42 67M51 65Q54 71 59 66M33 48L33 52M67 47L68 51',
      accent:'M25 27L28 30M74 27L71 30M23 63L31 60M71 63L79 62M10 82L20 76M86 74L94 79'
    },
    farm: {
      tint:'#97c8bc',pen:'#245a53',
      cut:'M12 76Q26 67 22 46C19 8 70 3 77 37Q77 69 90 76L75 73L67 87L52 76L41 87L30 77L13 82Z',
      paint:'M52 17Q72 21 72 46Q73 65 85 74L73 70L66 80L51 70L41 80L32 71L21 76Q75 60 52 17Z',
      lines:'M34 37Q30 48 35 48Q39 48 36 37ZM53 36Q51 46 55 46Q59 46 55 36ZM40 58Q43 47 49 56Q49 65 40 58ZM19 52L11 43M74 48L84 38',
      accent:'M27 52L34 50M55 51L62 50M11 28L4 23M16 23L12 12M79 19L87 9'
    },
    moba: {
      tint:'#ed8075',pen:'#9c2f2e',
      cut:'M48 86C37 73 8 59 10 32C11 12 36 4 50 27Q68 4 85 25C100 47 66 77 48 86Z',
      paint:'M49 79Q5 44 17 29Q26 12 49 35Q70 11 82 31Q91 50 49 79Z',
      lines:'M6 51L29 51L37 43L47 63L56 33L63 50L91 49M25 29L31 25',
      accent:'M14 12L19 18M28 4L31 12M71 71L82 82M79 64L92 69'
    },
    aipm: {
      tint:'#8ec5ce',pen:'#23607a',
      cut:'M20 15L37 16Q43 3 56 14L76 12L84 84L24 90L18 16Z',
      paint:'M24 20L73 17L80 80L29 86ZM34 39L39 75L73 72L69 36Z',
      lines:'M35 16Q43 5 56 13L62 14L63 25L33 26L32 16ZM38 39L44 39M57 38L68 37M39 56L45 56M59 54L69 53M41 72L47 72M59 70L68 69',
      accent:'M25 37L33 45L47 30M28 56L36 62L54 45M74 66L93 48'
    },
    events: {
      tint:'#f6c14c',pen:'#b34c22',
      cut:'M23 15L75 13L74 21L93 19Q93 45 70 50Q66 60 55 64L55 76L70 78L71 88L28 89L30 77L43 76L43 65Q30 61 27 50Q9 48 7 22L23 23Z',
      paint:'M28 19L71 18Q71 61 49 61Q29 61 28 19ZM46 63L53 62L52 78L46 78ZM32 80L68 79L68 85L31 86Z',
      lines:'M23 20Q24 62 47 64M75 15Q75 56 53 64M36 77L63 77M15 29Q15 36 21 39M86 27L81 38',
      accent:'M49 24L53 34L64 34L55 41L58 50L49 44L40 51L42 41L34 35L45 34Z'
    },
    pawnshop: {
      tint:'#e9a268',pen:'#8f4626',
      cut:'M19 12L79 14L78 22L70 24Q70 42 56 49Q72 58 72 79L78 79L79 89L18 87L18 78L25 78Q24 57 42 49Q26 37 27 23L20 21Z',
      paint:'M30 28L65 29L50 50ZM28 77Q50 53 69 78ZM23 15L75 17L75 21L22 19ZM21 81L76 82L75 86L21 84Z',
      lines:'M27 22L68 24M25 78L69 79M49 49L49 54M49 60L49 62M31 38Q47 33 60 37M20 12L70 14',
      accent:'M32 75L48 66L61 74M84 41L93 45L84 51L89 56M11 35L5 40L13 45'
    },
    system: {
      tint:'#aab9ec',pen:'#3b5197',
      cut:'M21 11L31 11L31 20L41 20L41 30L51 30L51 40L62 40L62 50L76 50L76 60L56 60L56 69L66 69L66 86L49 86L49 76L40 76L40 66L31 66L31 74L21 74Z',
      paint:'M26 26L35 26L35 35L46 35L46 45L56 45L56 55L48 55L48 69L58 69L58 81L53 81L53 71L43 71L43 60L29 60L26 66Z',
      lines:'M52 15L63 14L63 6M70 30L83 21M78 40L92 40',
      accent:'M8 79L8 91L18 91M80 91L90 91L90 77M4 19L4 6L12 6'
    },
    gameart: {
      tint:'#87c2b3',pen:'#196858',
      cut:'M11 78Q25 78 24 60Q26 47 38 48Q64 9 85 10Q94 17 51 61Q54 91 11 81Z',
      paint:'M22 77Q31 70 29 59Q37 46 47 61Q48 78 22 77ZM54 35L79 14L83 16L62 43Z',
      lines:'M38 49L51 61M46 39L59 50M49 36L62 46M28 71L36 61M23 83Q7 91 43 92L79 86',
      accent:'M8 56L11 49L15 54L12 58ZM63 70L71 65L73 70L68 75ZM74 53L92 49M81 60L92 63'
    }
  };
  const svg = (cls, body, bounds='0 0 100 100') =>
    '<svg aria-hidden="true" focusable="false" class="ink-art '+cls+'" viewBox="'+bounds+'" fill="none" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>';
  const line = (d, color='currentColor', w=4) =>
    '<path class="ink-line" pathLength="1" stroke="'+color+'" stroke-width="'+w+'" d="'+d+'"/>';
  function sticker({cut,paint,lines,accent,pen,tint}) {
    return svg('file-patch',
      '<path fill="#fffbed" stroke="#fffbed" stroke-width="14" d="'+cut+'"/>'+
      '<path fill="'+tint+'" fill-rule="evenodd" d="'+paint+'"/>'+
      line(cut,'#221c17',4.3)+line(lines,'#221c17',3.9)+line(accent,pen,4.6));
  }
  const swirls = [
    'M-5 83C23 95 36 69 27 69C19 69 20 94 57 86',
    'M-3 80Q9 89 19 80T37 82T57 82M13 89Q22 84 30 89',
    'M4 90L18 81L23 87L31 77L36 85L57 77M7 94L18 88',
    'M0 68C20 95 57 92 47 79C37 69 26 92 56 91'
  ];
  function decorateFiles() {
    document.querySelectorAll('.ac-card,.project-case-section').forEach((el,i)=>{
      const design=designs[el.dataset.cardId || el.id];
      if(!design) return;
      el.style.setProperty('--file-pen',design.pen);
      el.style.setProperty('--file-tint',design.tint);
      const mat=el.querySelector('.ac-mat');
      if(!mat || mat.querySelector('.file-patch')) return;
      const trail=swirls[i%swirls.length];
      mat.insertAdjacentHTML('beforeend',svg('file-trail',
        line(trail,'#251f1a',2.7)+line(trail,'#fff9de',1.55)+
        line('M44 70L46 75L51 75L47 78L48 83L44 80L40 83L41 78L37 75L42 75Z',design.tint,1.8))+
        sticker(design));
    });
  }

  // Fresh ink around the existing woodcuts, including those without a caption.
  const margins = {
    games: ['#dd5635','#f4bb46','M0 48L-16 36M9 35L1 17M103 43L117 29M93 28L100 9','M84 20L92 6L103 15L109 8M16 103Q49 112 86 99'],
    production: ['#225883','#91c4d6','M-10 46L-9 0L18 -1M82 1L110 -3L107 34M107 80L108 105L81 103M10 104L-7 106L-6 81','M54 81L68 93L115 49M61 84L68 97L89 74'],
    art: ['#b93824','#f4b75d','M-8 87Q38 98 109 79L21 101L91 96M75 16L91 0M87 27L111 22','M-3 9L8 35L21 4L29 35L43 14L43 39'],
    ability: ['#214d79','#eeca51','M75 0L83 -17M88 4L104 -8M100 17L117 14M18 32L-1 17M30 22L26 5','M12 98Q48 113 72 101T100 95'],
    contact: ['#a9231f','#f7b751','M-4 27Q-23 45 -5 61M-13 15Q-37 45 -16 70M104 27Q119 40 105 60M115 13Q135 43 113 71','M51 51Q67 46 66 61Q65 75 48 74Q33 72 36 61Q39 51 55 51'],
    career: ['#b63726','#f1c762','M7 93L12 59L4 64L34 16M18 24L34 15L34 36','M72 20L89 9M79 35L99 35M75 45L88 55'],
    compass: ['#ad3226','#e9bc49','M-6 70C-28 46 4 29 17 56S43 96 107 4M77 12L106 4L102 31','M45 15L47 -13M2 49L-14 47M90 44L110 41'],
    index: ['#244b74','#99bdc9','M2 24L-6 10M24 11L21 -6M49 11L53 -11M76 13L85 -3M96 22L111 9','M66 18L80 14L81 60L73 51L64 62Z'],
    tools: ['#9c3426','#f5bc55','M9 37L-10 26M15 23L1 9M28 16L25 1M85 21L104 2M95 34L116 26','M-6 73Q47 98 109 68M49 89L81 90']
  };
  function decorateMarks() {
    document.querySelectorAll('img.archive-ink-icon:not(.opening-ink)').forEach(img=>{
      const key=img.src.split('/').pop().split('.')[0];
      if (!designs[key] && !margins[key]) return;
      const host=document.createElement('span');
      host.className=img.className+' ink-print';
      host.setAttribute('aria-hidden','true');
      img.replaceWith(host);
      img.removeAttribute('class');
      host.append(img);
      if(designs[key]){
        host.insertAdjacentHTML('beforeend',sticker(designs[key]));
      }else{
        const [pen,tint,a,b]=margins[key];
        host.style.setProperty('--pen',pen);
        host.style.setProperty('--spot',tint);
        host.insertAdjacentHTML('beforeend',svg('ink-echo',line(a)+line(b)));
      }
    });
  }
  function addOnce(selector,markup){
    const node=document.querySelector(selector);
    if(node && !node.querySelector(':scope > .ink-art')) node.insertAdjacentHTML('beforeend',markup);
  }
  function decorateCover(){
    addOnce('.identity-file',svg('portrait-pencil',
      line('M33 23L23 7L40 15L43 2L55 14L69 3L65 18Q49 15 33 23L63 19','#ad2823',2.6)+
      line('M40 49Q42 43 46 48M56 47Q59 42 63 47M47 54Q52 59 56 53','#fff6da',2.25)+
      line('M36 52L41 50M39 54L43 51M61 51L65 49M64 53L68 50','#fd8675',1.8)+
      line('M17 31L20 36L26 36L22 40L23 46L18 43L13 46L14 40L10 36L16 36ZM84 30L87 36L95 37L89 41L90 48L84 43L78 46L81 40L77 35L83 36Z','#cf8021',2.5)));
  }
  const tools = {
    space:['#254f78','M7 8L16 8M11 4L11 17M81 9L92 9L92 19M8 40L8 51L21 51M81 46L89 40L96 44L87 51Z'],
    paint:['#b83c30','M1 47Q12 23 21 42T31 44M74 17L87 5L83 24L96 12M5 10L11 17M89 39L93 46'],
    screen:['#735290','M4 7L10 7M21 7L27 7M73 7L79 7M89 7L96 7M3 50L9 50M20 50L26 50M75 50L81 50M89 50L96 50M82 21L93 28L81 36Z'],
    stars:['#236659','M13 6Q15 17 25 18Q15 19 15 31Q12 21 4 21Q12 19 13 6ZM84 25Q84 37 96 38Q85 40 84 51Q81 39 73 40Q82 37 84 25ZM74 10L83 12M79 6L77 17'],
    sound:['#92436a','M7 38V17L21 13L22 32M6 39Q-1 38 5 35ZM21 32Q12 33 18 29ZM79 18Q89 29 79 38M86 10Q102 31 87 46'],
    notes:['#9e4123','M4 17L11 24L24 6M4 37L11 44L23 28M74 15L96 13M79 31L92 29M71 47L95 44'],
    code:['#344f78','M20 12L5 28L21 43M79 11L95 29L80 45M64 53L74 52']
  };
  function decorateTools() {
    const special={Procreate:'paint',Pinterest:'paint',Canva:'paint',Suno:'sound',Notion:'notes'};
    document.querySelectorAll('[data-tool-i]').forEach(btn=>{
      if(btn.querySelector('.tool-chalk')) return;
      const name=btn.getAttribute('aria-label');
      const kind=special[name]||(/Unreal|Figma|Godot|Tripo/.test(name)?'space':
        /Seedance|Kling|CapCut/.test(name)?'screen':
        (btn.classList.contains('agent-tool') || name==='DeepSeek')?'stars':'code');
      const [colour,d]=tools[kind];
      btn.style.setProperty('--chalk-bg',colour);
      btn.insertAdjacentHTML('beforeend',svg('tool-chalk',line(d,'#ffe9a3',3),'0 0 100 58'));
    });
  }

  return function attachInkDetails(){
    decorateFiles();
    decorateMarks();
    decorateCover();
    decorateTools();
  };
})();
