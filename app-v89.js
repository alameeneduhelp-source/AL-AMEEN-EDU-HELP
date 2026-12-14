/* AL AMEEN EDU HELP v89 — Samas interactive drag-drop 3D lab (2026-12-14).
   Owner correction: the Samas "3D diagram" must teach Samas itself —
   drag a word tile into a slot, the two words combine, and the result
   changes: dwandwa / dwigu / karmadharay / tatpurush / bahubrihi /
   avyayibhab etc. This overlay replaces the generic rotating model
   ONLY inside the 3D tab of a Samas chapter (title contains সমাস /
   Samas). Every other chapter, tab and function is untouched.
   Also: note-viewer footer is subject-matched (a Bengali note never
   carries another subject's ad) — see fixNoteViewer().
   No data change. Load after app-v83..v88.js. */
(function () {
  'use strict';

  /* ---- Samas data: purbapad + parapad = samastapad, byasabakya, type ---- */
  var COMBOS = [
    { a:'মা', b:'বাবা', out:'মা-বাবা', byas:'মা ও বাবা', type:'দ্বন্দ্ব সমাস',
      why:'দুটি পদের অর্থই সমান প্রধান, মাঝে “ও” বসে। তাই দ্বন্দ্ব।',
      exam:'মা-বাবা — মা ও বাবা — দ্বন্দ্ব সমাস।' },
    { a:'দিন', b:'রাত', out:'দিনরাত', byas:'দিন ও রাত', type:'দ্বন্দ্ব সমাস',
      why:'দিনও প্রধান, রাতও প্রধান — কেউ কারো অধীন নয়। তাই দ্বন্দ্ব।',
      exam:'দিনরাত — দিন ও রাত — দ্বন্দ্ব সমাস।' },
    { a:'ত্রি', b:'ভুবন', out:'ত্রিভুবন', byas:'ত্রি (তিন) ভুবনের সমাহার', type:'দ্বিগু সমাস',
      why:'পূর্বপদ সংখ্যাবাচক (ত্রি = তিন) আর অর্থ সমাহার (একসঙ্গে সব)। তাই দ্বিগু।',
      exam:'ত্রিভুবন — তিন ভুবনের সমাহার — দ্বিগু সমাস।' },
    { a:'সপ্ত', b:'অহ', out:'সপ্তাহ', byas:'সপ্ত (সাত) অহের (দিনের) সমাহার', type:'দ্বিগু সমাস',
      why:'সপ্ত = সাত, সংখ্যাবাচক পূর্বপদ; সাত দিনের সমাহার বোঝাচ্ছে। তাই দ্বিগু।',
      exam:'সপ্তাহ — সাত দিনের সমাহার — দ্বিগু সমাস।' },
    { a:'নীল', b:'আকাশ', out:'নীলাকাশ', byas:'নীল যে আকাশ', type:'কর্মধারয় সমাস',
      why:'বিশেষণ (নীল) + বিশেষ্য (আকাশ), একই জিনিসকে বোঝাচ্ছে, পরপদের অর্থ প্রধান। তাই কর্মধারয়।',
      exam:'নীলাকাশ — নীল যে আকাশ — কর্মধারয় সমাস।' },
    { a:'সিংহ', b:'আসন', out:'সিংহাসন', byas:'সিংহচিহ্নিত আসন', type:'মধ্যপদলোপী কর্মধারয় সমাস',
      why:'মাঝের পদ “চিহ্নিত” লোপ পেয়েছে। সিংহের আসন নয় — সিংহচিহ্নিত আসন। তাই মধ্যপদলোপী কর্মধারয়।',
      exam:'সিংহাসন — সিংহচিহ্নিত আসন — মধ্যপদলোপী কর্মধারয় সমাস।' },
    { a:'তুষার', b:'শুভ্র', out:'তুষারশুভ্র', byas:'তুষারের ন্যায় শুভ্র', type:'উপমান কর্মধারয় সমাস',
      why:'তুষারের সঙ্গে তুলনা, আর সাধারণ ধর্ম “শুভ্র” বলা আছে। তাই উপমান কর্মধারয়।',
      exam:'তুষারশুভ্র — তুষারের ন্যায় শুভ্র — উপমান কর্মধারয় সমাস।' },
    { a:'মুখ', b:'চন্দ্র', out:'মুখচন্দ্র', byas:'মুখ চন্দ্রের ন্যায়', type:'উপমিত কর্মধারয় সমাস',
      why:'মুখকে চন্দ্রের সঙ্গে তুলনা করা হয়েছে, কিন্তু সাধারণ ধর্ম বলা নেই। তাই উপমিত কর্মধারয়।',
      exam:'মুখচন্দ্র — মুখ চন্দ্রের ন্যায় — উপমিত কর্মধারয় সমাস।' },
    { a:'মন', b:'মাঝি', out:'মনমাঝি', byas:'মন রূপ মাঝি', type:'রূপক কর্মধারয় সমাস',
      why:'মনের উপর মাঝির রূপ আরোপ করা হয়েছে — মনই মাঝি। তাই রূপক কর্মধারয়।',
      exam:'মনমাঝি — মন রূপ মাঝি — রূপক কর্মধারয় সমাস।' },
    { a:'রাজা', b:'পুত্র', out:'রাজপুত্র', byas:'রাজার পুত্র', type:'ষষ্ঠী তৎপুরুষ সমাস',
      why:'“রাজার” — ষষ্ঠী বিভক্তি (র) লোপ পেয়েছে, পরপদ “পুত্র”-এর অর্থ প্রধান। তাই ষষ্ঠী তৎপুরুষ।',
      exam:'রাজপুত্র — রাজার পুত্র — ষষ্ঠী তৎপুরুষ সমাস।' },
    { a:'দেশ', b:'প্রেম', out:'দেশপ্রেম', byas:'দেশের প্রতি প্রেম', type:'তৎপুরুষ সমাস',
      why:'পরপদ “প্রেম”-এর অর্থই প্রধান, পূর্বপদ তার সঙ্গে সম্পর্কে বাঁধা। তাই তৎপুরুষ।',
      exam:'দেশপ্রেম — দেশের প্রতি প্রেম — তৎপুরুষ সমাস।' },
    { a:'দশ', b:'আনন', out:'দশানন', byas:'দশ আনন যার', type:'বহুব্রীহি সমাস',
      why:'দশানন মানে দশটি মুখ নয় — যার দশটি মুখ, সেই রাবণ। অন্য ব্যক্তির অর্থ প্রধান। তাই বহুব্রীহি, দ্বিগু নয়।',
      exam:'দশানন — দশ আনন যার — বহুব্রীহি সমাস।' },
    { a:'পীত', b:'অম্বর', out:'পীতাম্বর', byas:'পীত অম্বর যার', type:'বহুব্রীহি সমাস',
      why:'পীতাম্বর মানে হলুদ কাপড় নয় — যিনি হলুদ কাপড় পরেন, সেই কৃষ্ণ। অন্যের অর্থ প্রধান। তাই বহুব্রীহি।',
      exam:'পীতাম্বর — পীত অম্বর যার — বহুব্রীহি সমাস।' },
    { a:'যথা', b:'শক্তি', out:'যথাশক্তি', byas:'শক্তিকে অতিক্রম না করে', type:'অব্যয়ীভাব সমাস',
      why:'পূর্বপদ “যথা” অব্যয়, তার অর্থই প্রধান। তাই অব্যয়ীভাব।',
      exam:'যথাশক্তি — শক্তিকে অতিক্রম না করে — অব্যয়ীভাব সমাস।' },
    { a:'প্রতি', b:'দিন', out:'প্রতিদিন', byas:'দিনে দিনে', type:'অব্যয়ীভাব সমাস',
      why:'পূর্বপদ “প্রতি” অব্যয়, বীপ্সা (বারবার) অর্থে ব্যবহৃত। তাই অব্যয়ীভাব।',
      exam:'প্রতিদিন — দিনে দিনে — অব্যয়ীভাব সমাস।' }
  ];
  var TYPES = ['দ্বন্দ্ব সমাস','দ্বিগু সমাস','কর্মধারয় সমাস','মধ্যপদলোপী কর্মধারয় সমাস',
    'উপমান কর্মধারয় সমাস','উপমিত কর্মধারয় সমাস','রূপক কর্মধারয় সমাস',
    'তৎপুরুষ সমাস','বহুব্রীহি সমাস','অব্যয়ীভাব সমাস'];
  function baseType(t){ return t.replace('ষষ্ঠী ',''); }
  function findCombo(a,b){
    for (var i=0;i<COMBOS.length;i++) if (COMBOS[i].a===a && COMBOS[i].b===b) return COMBOS[i];
    return null;
  }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function labHtml(){
    var words = [];
    COMBOS.forEach(function(c){ if(words.indexOf(c.a)<0)words.push(c.a);
      if(words.indexOf(c.b)<0)words.push(c.b); });
    /* shuffle bank once per render so position is not the clue */
    for (var i=words.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1));
      var t=words[i]; words[i]=words[j]; words[j]=t; }
    return '<div class="samas-lab" data-v89="samas">' +
      '<h3>🧩 সমাস Lab — শব্দ জোড়া লাগাও, সমাস বদলে যাবে</h3>' +
      '<p class="sl-sub">নিচের শব্দ-কার্ড <b>drag করে</b> (বা tap করে বেছে) পূর্বপদ আর পরপদ ঘরে বসাও। ' +
      'দুটি শব্দ মিললেই সমস্তপদ তৈরি হবে, ব্যাসবাক্য দেখাবে, আর কোন সমাস হলো তা বদলে বদলে দেখতে পাবে — ' +
      'দ্বন্দ্ব, দ্বিগু, কর্মধারয়, তৎপুরুষ, বহুব্রীহি, অব্যয়ীভাব।</p>' +
      '<div class="sl-types">' + TYPES.map(function(t){
        return '<button type="button" class="sl-type" data-type="'+esc(t)+'">'+esc(t)+'</button>';
      }).join('') + '</div>' +
      '<div class="sl-stage"><div class="sl-slots">' +
        '<div class="sl-slot" data-slot="a"><small>পূর্বপদ (আগের শব্দ)</small><span class="sl-word">?</span></div>' +
        '<span class="sl-plus">+</span>' +
        '<div class="sl-slot" data-slot="b"><small>পরপদ (পরের শব্দ)</small><span class="sl-word">?</span></div>' +
        '<span class="sl-eq">=</span>' +
        '<div class="sl-result"><small>সমস্তপদ</small><span class="sl-samasta">—</span></div>' +
      '</div>' +
      '<div class="sl-bank">' + words.map(function(w){
        return '<button type="button" class="sl-tile" draggable="true" data-word="'+esc(w)+'">'+esc(w)+'</button>';
      }).join('') + '</div>' +
      '<div class="sl-answer" hidden></div>' +
      '<div class="sl-row">' +
        '<button type="button" data-act="next">▶ পরের উদাহরণ</button>' +
        '<button type="button" class="ghost" data-act="quiz">❓ Quiz: নিজে বলো কোন সমাস</button>' +
        '<button type="button" class="ghost" data-act="clear">↺ মুছে ফেলো</button>' +
      '</div>' +
      '<p class="sl-sub" style="margin:10px 0 0">Quiz score: <span class="sl-score">0 / 0</span> · ' +
      'পরীক্ষায় লিখবে এই ছকে: <b>সমস্তপদ — ব্যাসবাক্য — সমাসের নাম</b>। শুধু নাম লিখলে পুরো নম্বর নয়।</p>' +
      '</div></div>';
  }

  function bindLab(root){
    if (!root || root.dataset.v89bound) return;
    root.dataset.v89bound = '1';
    var slotA = root.querySelector('[data-slot="a"] .sl-word');
    var slotB = root.querySelector('[data-slot="b"] .sl-word');
    var result = root.querySelector('.sl-result');
    var samasta = root.querySelector('.sl-samasta');
    var answer = root.querySelector('.sl-answer');
    var scoreEl = root.querySelector('.sl-score');
    var state = { a:'', b:'', quiz:false, score:0, asked:0, idx:-1, revealed:true };

    function setTypeChips(type){
      root.querySelectorAll('.sl-type').forEach(function(ch){
        ch.classList.toggle('on', !!type && baseType(type)===ch.dataset.type);
      });
    }
    function showCombo(c){
      samasta.textContent = c.out;
      result.classList.remove('flip'); void result.offsetWidth; result.classList.add('flip');
      setTypeChips(c.type);
      if (state.quiz && !state.revealed){
        var opts = [c.type];
        while (opts.length<4){
          var t = TYPES[Math.floor(Math.random()*TYPES.length)];
          if (opts.indexOf(t)<0 && baseType(c.type)!==t) opts.push(t);
        }
        opts.sort(function(){ return Math.random()-.5; });
        answer.hidden = false;
        answer.innerHTML = '<b>ব্যাসবাক্য:</b> ' + esc(c.byas) +
          '<div style="margin-top:6px">বলো তো — <b>'+esc(c.out)+'</b> কোন সমাস?</div>' +
          '<div class="sl-quiz">' + opts.map(function(o){
            return '<button type="button" data-guess="'+esc(o)+'">'+esc(o)+'</button>';
          }).join('') + '</div>';
        answer.querySelectorAll('[data-guess]').forEach(function(btn){
          btn.addEventListener('click', function(){
            if (state.revealed) return;
            state.revealed = true; state.asked++;
            var right = btn.dataset.guess === baseType(c.type) || btn.dataset.guess === c.type;
            if (right) state.score++;
            btn.classList.add(right ? 'right' : 'wrong');
            scoreEl.textContent = state.score + ' / ' + state.asked;
            setTimeout(function(){ showCombo(c); }, 650);
          });
        });
        return;
      }
      answer.hidden = false;
      answer.innerHTML = '<b class="sl-badge">'+esc(c.type)+'</b><br>' +
        '<b>সমস্তপদ:</b> ' + esc(c.out) + ' &nbsp;·&nbsp; <b>ব্যাসবাক্য:</b> ' + esc(c.byas) +
        '<div class="sl-why">💡 <b>কেন এই সমাস?</b> ' + esc(c.why) + '</div>' +
        '<div class="sl-exam">✍️ <b>পরীক্ষার খাতায় এভাবে লিখবে:</b> ' + esc(c.exam) + '</div>';
    }
    function refresh(){
      slotA.textContent = state.a || '?';
      slotB.textContent = state.b || '?';
      if (state.a && state.b){
        var c = findCombo(state.a, state.b);
        if (c){ showCombo(c); return; }
        samasta.textContent = state.a + state.b;
        setTypeChips('');
        answer.hidden = false;
        answer.innerHTML = '<b>এই জোড়াটা আমাদের উদাহরণে নেই।</b> ' +
          'সমাস চেনার আসল উপায় অর্থ: দুটি পদের অর্থই প্রধান হলে দ্বন্দ্ব, সংখ্যা + সমাহার হলে দ্বিগু, ' +
          'অন্য ব্যক্তিকে বোঝালে বহুব্রীহি, পূর্বপদ অব্যয় হলে অব্যয়ীভাব। ' +
          'উপরের প্রকার-বোতামে tap করলে সেই প্রকারের উদাহরণ আসবে, বা “পরের উদাহরণ” চাপো।';
      } else {
        samasta.textContent = '—'; answer.hidden = true; setTypeChips('');
      }
    }
    function place(word, slot){
      if (slot==='a') state.a = word; else if (slot==='b') state.b = word;
      else if (!state.a) state.a = word; else state.b = word;
      state.revealed = !state.quiz;
      refresh();
    }
    function loadCombo(c){
      state.a = c.a; state.b = c.b; state.revealed = !state.quiz; refresh();
    }

    /* tap-to-place (phone friendly) */
    var selected = '';
    root.querySelectorAll('.sl-tile').forEach(function(tile){
      tile.addEventListener('click', function(){
        root.querySelectorAll('.sl-tile.sel').forEach(function(x){ x.classList.remove('sel'); });
        selected = tile.dataset.word; tile.classList.add('sel');
        place(selected);
      });
      tile.addEventListener('dragstart', function(e){
        tile.classList.add('dragging');
        try{ e.dataTransfer.setData('text/plain', tile.dataset.word); }catch(_){}
      });
      tile.addEventListener('dragend', function(){ tile.classList.remove('dragging'); });
      /* touch drag: follow finger, drop on slot under it */
      tile.addEventListener('pointerdown', function(e){
        if (e.pointerType==='mouse') return;
        var word = tile.dataset.word;
        function move(ev){
          root.querySelectorAll('.sl-slot').forEach(function(s){
            var r = s.getBoundingClientRect();
            s.classList.toggle('over', ev.clientX>=r.left && ev.clientX<=r.right &&
              ev.clientY>=r.top && ev.clientY<=r.bottom);
          });
        }
        function up(ev){
          document.removeEventListener('pointermove', move);
          document.removeEventListener('pointerup', up);
          var done = false;
          root.querySelectorAll('.sl-slot').forEach(function(s){
            var r = s.getBoundingClientRect(); s.classList.remove('over');
            if (!done && ev.clientX>=r.left && ev.clientX<=r.right &&
                ev.clientY>=r.top && ev.clientY<=r.bottom){
              place(word, s.dataset.slot); done = true;
            }
          });
        }
        document.addEventListener('pointermove', move);
        document.addEventListener('pointerup', up);
      });
    });
    root.querySelectorAll('.sl-slot').forEach(function(slot){
      slot.addEventListener('dragover', function(e){ e.preventDefault(); slot.classList.add('over'); });
      slot.addEventListener('dragleave', function(){ slot.classList.remove('over'); });
      slot.addEventListener('drop', function(e){
        e.preventDefault(); slot.classList.remove('over');
        var w = '';
        try{ w = e.dataTransfer.getData('text/plain'); }catch(_){}
        if (w) place(w, slot.dataset.slot);
      });
      slot.addEventListener('click', function(){
        if (selected) place(selected, slot.dataset.slot);
      });
    });
    root.querySelectorAll('.sl-type').forEach(function(chip){
      chip.addEventListener('click', function(){
        var list = COMBOS.filter(function(c){ return baseType(c.type)===chip.dataset.type; });
        if (list.length) loadCombo(list[Math.floor(Math.random()*list.length)]);
      });
    });
    root.querySelector('[data-act="next"]').addEventListener('click', function(){
      state.idx = (state.idx + 1) % COMBOS.length; loadCombo(COMBOS[state.idx]);
    });
    root.querySelector('[data-act="quiz"]').addEventListener('click', function(){
      state.quiz = !state.quiz;
      this.textContent = state.quiz ? '❓ Quiz চলছে — বন্ধ করো' : '❓ Quiz: নিজে বলো কোন সমাস';
      state.idx = (state.idx + 1) % COMBOS.length; loadCombo(COMBOS[state.idx]);
    });
    root.querySelector('[data-act="clear"]').addEventListener('click', function(){
      state.a=''; state.b=''; selected=''; refresh();
    });
    /* gentle 3D tilt of the slot row following pointer on the stage */
    var stage = root.querySelector('.sl-stage'), slots = root.querySelector('.sl-slots');
    stage.addEventListener('pointermove', function(e){
      var r = stage.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - .5;
      slots.style.transform = 'rotateY(' + (dx*10) + 'deg)';
    });
    stage.addEventListener('pointerleave', function(){ slots.style.transform=''; });

    loadCombo(COMBOS[0]); /* মা + বাবা = মা-বাবা, দ্বন্দ্ব — first thing student sees */
  }

  /* ---- inject into Samas chapter 3D tab, replace generic model ---- */
  function isSamasChapter(){
    var heads = document.querySelectorAll('h2,h3,.clib-ch.on');
    for (var i=0;i<heads.length;i++){
      var t = heads[i].textContent || '';
      if (/সমাস|Samas/i.test(t) && /Chapter|অধ্যায়|সমাস|Samas/.test(t)) {
        /* chapter button/header naming this chapter, not a search box */
        if (heads[i].classList && heads[i].classList.contains('clib-ch')) return true;
        if (/Chapter\s*\d+/i.test(t)) return true;
      }
    }
    try{
      var aeh = window.AEH;
      if (aeh && aeh._stuHubTab==='3d' && aeh._stuHub){
        var s = aeh.currentStudent && aeh.currentStudent();
        var st = s && aeh.stuHubState ? aeh.stuHubState(s) : null;
        var list = st && aeh.clibChapters ? aeh.clibChapters(st.cls, st.subject) : [];
        var c = list && list[st.index];
        if (c && /সমাস|Samas/i.test(c.t||'')) return true;
        if (c) return false;
      }
    }catch(_){}
    return false;
  }
  function inject(){
    var stage = document.getElementById('clibStage');
    if (!stage || document.querySelector('.samas-lab')) { fixNoteViewer(); return; }
    if (!isSamasChapter()) { fixNoteViewer(); return; }
    var wrap = document.createElement('div');
    wrap.innerHTML = labHtml();
    var lab = wrap.firstChild;
    stage.parentNode.insertBefore(lab, stage);
    stage.style.display = 'none'; /* generic cube/atom model: gone for Samas */
    bindLab(lab);
    fixNoteViewer();
  }

  /* ---- note viewer: footer/ad must match the open chapter's subject ---- */
  function fixNoteViewer(){
    var ov = document.getElementById('noteViewerOverlay');
    if (!ov || ov.dataset.v89foot) return;
    var ttl = ov.querySelector('[aria-label],div');
    var title = (ov.textContent || '').slice(0, 400);
    var subject = /সমাস|বাংলা|Bengali/i.test(title) ? 'Bengali'
      : /English|Bliss|Blossoms/i.test(title) ? 'English'
      : /Math|গণিত/i.test(title) ? 'Mathematics'
      : /Physical|Physics|Chemistry/i.test(title) ? 'Physical Science'
      : /Life|Biology/i.test(title) ? 'Life Science'
      : /History|ইতিহাস/i.test(title) ? 'History'
      : /Geography|ভূগোল/i.test(title) ? 'Geography' : '';
    /* remove ad/footer blocks naming a different subject */
    var others = ['Science','বিজ্ঞান','Mathematics','গণিত','History','ইতিহাস','Geography','ভূগোল'];
    ov.querySelectorAll('.ad,footer,.note-ad,.ad-banner').forEach(function(el){
      var t = el.textContent || '';
      var wrong = others.some(function(o){
        return t.indexOf(o) >= 0 && o !== subject &&
          !(subject==='Physical Science' && o==='Science') &&
          !(subject==='Life Science' && o==='Science');
      });
      if (wrong && subject) el.remove();
    });
    var foot = document.createElement('div');
    foot.className = 'v89-note-foot';
    foot.innerHTML = '<b>AL AMEEN EDU HELP</b>' +
      (subject ? ' · ' + esc(subject) : '') +
      ' · Admission Open — ভর্তি চলছে · 3D Interactive Learning · Modern Education System<br>' +
      'Founder &amp; Director: Mahamudul Hasan Asif · Phone: 9062340275 · Baruipur, South 24 Parganas';
    ov.appendChild(foot);
    ov.dataset.v89foot = '1';
  }

  var timer = null;
  function soon(){ clearTimeout(timer); timer = setTimeout(inject, 80); }
  document.addEventListener('DOMContentLoaded', soon);
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.documentElement,
      { childList:true, subtree:true });
  }
  window.AEH_SAMAS_LAB = { combos: COMBOS, types: TYPES, find: findCombo };
  soon();
})();
