/* Small acoustic gestures for paper, rubber stamps and mechanical controls.
   The only sample data is a pool of noise shared by the filters below. */
(() => {
  const buttons = [...document.querySelectorAll('.sound-switch')];
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!buttons.length || !Context) return;
  const key = 'cynthia:paper-sound';
  let enabled = true, armed = false, ctx, master, noise, pressTarget;
  const voices = new Set();
  const random = (a, b) => a + Math.random() * (b-a);
  try { enabled = localStorage.getItem(key) !== 'off'; } catch {}

  function label() {
    const en = document.documentElement.lang.startsWith('en');
    for (const button of buttons) {
      button.setAttribute('aria-label', en ? 'Sound effects' : '交互音效');
      button.setAttribute('aria-pressed', String(enabled));
      button.title = en ? 'Sound effects ' + (enabled ? 'on' : 'off') : '交互音效' + (enabled ? '已开启' : '已关闭');
    }
  }

  // Initialising the audio device can take much longer than making a sound.
  // Prepare a silent graph after first paint. Only a trusted gesture may arm it.
  function prepare() {
    if (!enabled || ctx || document.hidden) return;
    try {
      ctx = new Context({latencyHint:'interactive'});
      master = ctx.createGain();
      master.gain.value = .78;
      master.connect(ctx.destination);
      noise = ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i=0; i<data.length; i++) data[i]=Math.random()*2-1;
    } catch {
      if (armed) buttons.forEach(b => b.hidden = true);
    }
  }
  function unlock() {
    if (!enabled) return;
    armed=true;
    prepare();
    if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
  }
  requestAnimationFrame(() => {
    if (window.requestIdleCallback) requestIdleCallback(prepare,{timeout:170});
    else setTimeout(prepare,0);
  });

  // Stop tails on mute, tab hide, video playback or an interrupted pull.
  function hush(name) {
    if (!ctx) return;
    const now = ctx.currentTime;
    for (const voice of voices) {
      if (name && voice.name !== name) continue;
      voice.bus.gain.setTargetAtTime(0,now,.003);
      for (const src of voice.sources) src.stop(now+.017);
      voices.delete(voice);
    }
  }
  const watching = () => Array.from(document.getElementsByTagName('video')).some(v => !v.paused && !v.muted && v.volume);
  let lastSlide = -Infinity;
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  for (const event of ['play','volumechange']) {
    document.addEventListener(event,e => {
      const v=e.target;
      if (v.tagName==='VIDEO' && !v.paused && !v.muted && v.volume) hush();
    },true);
  }

  function play(name, direction = 1) {
    if (!enabled || !armed || !ctx || !noise || document.hidden) return;
    if (name === 'return') hush('pull');
    if (watching() || (ctx.state !== 'running' && !navigator.userActivation?.isActive)) return;
    // Limit the friction texture while scrubbing. Never block a different action.
    if (name === 'slide') {
      if (ctx.currentTime-lastSlide < .052) return;
      lastSlide=ctx.currentTime;
    }
    // A fast change of direction should replace the previous page sound.
    if (name==='page' || name==='slide' || name==='chapter') hush(name);
    const t = ctx.currentTime;
    const pitch = random(.90,1.10), pace = random(.93,1.07);
    const bus = ctx.createGain();
    const voice = {name,bus,sources:new Set()};
    bus.gain.value = random(.92,1.04);
    if ((name==='page' || name==='slide' || name==='chapter') && ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.setValueAtTime(.32*direction,t);
      pan.pan.linearRampToValueAtTime(-.26*direction,t+(name==='slide' ? .10 : .22));
      bus.connect(pan).connect(master);
    } else bus.connect(master);

    // Each layer has its own transient, resonant band and decay.
    function layer(dt, len, from, to, level, rise=.001, q=1, wave='') {
      const start=t+dt*pace, end=start+len*pace;
      const source=wave ? ctx.createOscillator() : ctx.createBufferSource();
      const env=ctx.createGain();
      const filter=wave ? source : ctx.createBiquadFilter();
      if (wave) source.type=wave;
      else {
        source.buffer=noise;
        filter.type='bandpass';
        filter.Q.value=q;
        source.connect(filter);
      }
      filter.frequency.setValueAtTime(from*pitch,start);
      filter.frequency.exponentialRampToValueAtTime(to*pitch,end);
      env.gain.setValueAtTime(0,start);
      env.gain.linearRampToValueAtTime(level,start+rise*pace);
      env.gain.exponentialRampToValueAtTime(.0001,end);
      filter.connect(env).connect(bus);
      voice.sources.add(source);
      source.onended=()=>{
        voice.sources.delete(source);
        if (!voice.sources.size) {
          bus.disconnect();
          voices.delete(voice);
        }
      };
      if (wave) source.start(start);
      else source.start(start,random(0,.28));
      source.stop(end);
    }
    function knock(dt,hz,level,len=.074) {
      layer(dt,len,hz,hz*.53,level,.001,1,'sine');
      layer(dt,len*.65,hz*3.14,hz*1.8,level*.29,.001,1,'triangle');
      layer(dt,len*.77,1450,430,level*1.6,.0008,.68);
    }
    // Closely spaced short creases give the moving sheet a textured edge.
    function fibres(duration,count,level) {
      for (let i=0;i<count;i++) {
        const p=(i+Math.random()*.7)/count;
        layer(p*duration,random(.018,.05),random(1850,5600),random(780,2450),
              level*random(.45,1.1)*(.5+Math.sin(Math.PI*p)*.5),.001,.85);
      }
    }
    switch(name) {
      case 'grip':
        layer(0,.067,2350,600,.18,.001,.55);
        knock(0,253,.062,.055);
        break;
      case 'key':
        knock(0,380,.083,.056);
        layer(.008,.046,3960,1670,.094,.001,1.85);
        break;
      case 'detent':
        layer(0,.037,3850,1020,.106,.001,1.4);
        knock(0,460,.044,.032);
        break;
      case 'toggle':
        knock(0, direction>0?470:330,.112,.069);
        layer(.024,.061,3450,1900,.17,.001,1.25);
        break;
      case 'language':
        knock(0,direction>0?310:525,.087);
        knock(.043,direction>0?525:310,.09,.087);
        break;
      case 'stamp':
        knock(0,189,.173,.134);
        layer(0,.103,962,200,.32,.002,.61);
        layer(.005,.058,4100,1700,.10);
        knock(.044,273,.051,.047);
        break;
      case 'chapter':
        layer(0,.146,1300,410,.215,.002,.65);
        layer(.004,.31,direction>0?705:2840,direction>0?2350:520,.218,.049,.61);
        fibres(.192,7,.08);
        layer(.123,.17,1260,290,.115,.022,.6);
        break;
      case 'cover':
        layer(0,.095,1040,310,.21,.001,.57);
        layer(0,.344,735,3100,.21,.038,.6);
        layer(.093,.35,2910,590,.172,.075,.68);
        fibres(.29,9,.093);
        knock(.289,154,.075,.12);
        break;
      case 'pull':
        layer(0,.12,2200,560,.18,.002,.61);
        layer(0,.49,460,2650,.23,.118,.66);
        layer(.075,.424,4900,1440,.128,.134,.64);
        layer(.199,.30,1450,410,.154,.048,.69);
        fibres(.397,14,.079);
        break;
      case 'return':
        layer(0,.192,3120,720,.183,.006,.59);
        layer(.03,.19,1260,355,.158,.016,.86);
        knock(.087,178,.118,.092);
        break;
      case 'card':
        layer(0,.218,550,3500,.248,.018,.66);
        layer(.036,.151,3600,1300,.118,.039);
        knock(.115,245,.114,.092);
        break;
      case 'close':
        layer(0,.103,1630,320,.19,.003,.7);
        knock(.016,211,.093,.082);
        break;
      case 'view':
      case 'zoom':
        // Two shutter blades, in reverse order when the image recedes.
        layer(0,.043,4650,1460,.182,.001,1.17);
        knock(0,direction>0?560:312,.075,.049);
        knock(name==='zoom' ? .032 : .054,direction>0?310:555,.078,.057);
        break;
      case 'page':
        layer(0,.096,3450,990,.139,.001,.86);
        layer(0,.195,direction>0?1020:3680,direction>0?4300:920,.192,.022,.6);
        fibres(.104,4,.083);
        layer(.077,.132,740,264,.19,.006,.47);
        break;
      case 'slide':
        layer(0,.105,direction>0?1350:3250,direction>0?3500:970,.131,.004,.86);
        layer(.017,.094,1030,850,.124,.012,.69);
        break;
      case 'send':
        knock(0,295,.091,.059);
        layer(.01,.12,700,2770,.104,.019,.66);
        layer(.029,.115,746,785,.039,.003,1,'sine');
        break;
      default: return;
    }
    voices.add(voice);
  }

  // Presses have a quiet contact sound. The movement itself is cued at the
  // actual state change, so it follows drags, arrow keys and taps alike.
  const grip='#envelopeLoader,[data-open-dossier],[data-card-id],.dsb-frame,[data-still],.peel-next,#cqmJumpFull';
  const keys='.sn-brand,.sn-link,.sn-dropdown a,.hero-scroll-cue,.exam-score-table a,.copy-study,.contact-slip,.answer-copy,.archival-btn,.acs-msg a,#lbPdfLink,.rem-resume-link';
  const pressable=grip+','+keys+',#btnLangToggle,.sn-burger,.sn-parent,.dsb-tab,[data-st-dir],.lb-nav,#lbImg,.sib-icon-btn,.acs-chip,#aiSubmitBtn,#btnCloseDossier,#btnCloseCardModal,#lbClose';
  function contact(e) {
    if (!e.isTrusted || e.target.closest('.sound-switch,video')) return;
    if (e.type==='keydown') {
      if (e.repeat) return;
      if (['Escape','Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)) unlock();
      if (!['Enter',' '].includes(e.key)) return;
    }
    if (e.type==='pointerdown' && (!e.isPrimary || e.button!==0)) return;
    const item=e.target.closest(pressable);
    if (!item) return;
    if (e.pointerType==='touch') {
      pressTarget=null; // Only sound a confirmed tap, never the start of a scroll.
      return;
    }
    if (e.type==='pointerdown') unlock();
    pressTarget=item;
    if (item.matches(grip)) play('grip');
    else if (item.matches(keys)) play('key');
    else play('detent');
  }
  for (const event of ['pointerdown','keydown']) {
    document.addEventListener(event,contact,{capture:true,passive:true});
  }
  document.addEventListener('pointerup', e=>{
    if (e.isTrusted && e.pointerType === 'touch' && !e.target.closest('.sound-switch,video')) unlock();
  }, {capture:true,passive:true});
  document.addEventListener('click',e=>{
    if (!e.isTrusted || e.target.closest('.sound-switch,video')) return;
    unlock();
    const item=e.target.closest(pressable);
    if (item && item.matches(keys) && item!==pressTarget) play('key');
    pressTarget=null;
  },true);
  buttons.forEach(b=>{
    b.hidden=false;
    b.addEventListener('click',()=>{
      enabled=!enabled;
      try { localStorage.setItem(key,enabled?'on':'off'); } catch {}
      if (enabled) { unlock(); play('toggle'); }
      else hush();
      label();
    });
  });
  label();
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('portfolio:opening-start',()=>play('cover'));
  window.addEventListener('portfolio:resume-extract',()=>play('pull'));
  window.archiveSound=play;
})();
