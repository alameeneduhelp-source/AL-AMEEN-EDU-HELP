/* AL AMEEN v227 — 3D Simulations inside login Study Center, chapter-wise.
   No download/link: opens in-app overlay iframe, loads sim file only on tap. */
(function(){
  /* REGISTRY: class -> subject -> chapter -> sim file.
     Future chapters: add one entry here + one sim-*.html repo file (same protection+watermark). */
  var SIM_REGISTRY={
    'Class V':{
      'পরিবেশ':{'সূর্য ও চাঁদের ছায়া':'sim-c5a7f3.html'},
      'Science':{'Human Body':'sim-c5d41a.html','Physical Environment: Soil, Water and Biodiversity':'sim-c5e72b.html','Environment and Transport':'sim-c5c26f.html','Agriculture and Fishery':'sim-c5g31a.html','Minerals and Energy':'sim-c5h42b.html','Human Settlement':'sim-c5r42f.html','General Introduction to West Bengal':'sim-c5s53a.html','Environment and Resources':'sim-c5t64b.html','Environment and Forests':'sim-c5u75c.html','Human Rights':'sim-c5v86d.html'},
      'Geography':{'West Bengal: Rivers, Hills and Plains':'sim-c5f93c.html','Sky, Weather and Seasons':'sim-c5i53c.html','Soil and Water':'sim-c5w97e.html','Human Settlements':'sim-c5x08f.html'},
      'Mathematics':{'Fractions':'sim-c5a84d.html','Geometry: Shapes, Lines and Angles':'sim-c5b65e.html','Large Numbers':'sim-c5j64d.html','Factors, HCF and LCM':'sim-c5k75e.html','Percentage':'sim-c5l86f.html','Four Operations':'sim-c5m97a.html','Average':'sim-c5n08b.html','Unitary Method':'sim-c5o19c.html','Measurement':'sim-c5p20d.html','Data Handling':'sim-c5q31e.html'}
    },
    'Class VI':{'পরিবেশ ও বিজ্ঞান':{'জলচক্র':'sim-c6b9e1.html'}}
  };
  var SIMS=[
    {cls:'Class V',sub:'পরিবেশ',ch:'সূর্য ও চাঁদের ছায়া',file:'sim-c5a7f3.html',icon:'🌍',desc:'আহ্নিক/বার্ষিক গতি, ঋতু, সূর্যগ্রহণ, চন্দ্রগ্রহণ, জোয়ারভাটা — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'Human Body (মানবদেহ)',file:'sim-c5d41a.html',icon:'❤️',desc:'হৃৎপিণ্ড, ফুসফুস, পঞ্চেন্দ্রিয়, সুষম খাবার — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'মাটি, জল ও জীববৈচিত্র্য',file:'sim-c5e72b.html',icon:'🌱',desc:'মাটির স্তর, কেঁচো, প্রজাপতি, বন — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'পশ্চিমবঙ্গ: নদী, পাহাড় ও সমভূমি',file:'sim-c5f93c.html',icon:'🏔️',desc:'পাহাড় থেকে নদী সাগরে, ছয় ঋতু, বন — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'ভগ্নাংশ ও দশমাংশ',file:'sim-c5a84d.html',icon:'🍕',desc:'লব-হর, ১/২, ৩/৪, দশমিক — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'জ্যামিতি, পরিসীমা ও ক্ষেত্রফল',file:'sim-c5b65e.html',icon:'📐',desc:'আকৃতি, কোণ, মাঠের পরিসীমা-ক্ষেত্রফল — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'পরিবেশ ও পরিবহন',file:'sim-c5c26f.html',icon:'🚌',desc:'সড়ক-জলপথ, বায়ুদূষণ, পরিবেশ রক্ষা — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'কৃষি ও মৎস্য',file:'sim-c5g31a.html',icon:'🌾',desc:'ধানক্ষেত, মাছ চাষ, ঋতু ও ফসল — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'খনিজ ও শক্তি',file:'sim-c5h42b.html',icon:'⛏️',desc:'কয়লা-লোহা, সৌর ও বায়ুশক্তি — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'আকাশ, আবহাওয়া ও ঋতু',file:'sim-c5i53c.html',icon:'🌤️',desc:'সূর্য-চাঁদ-তারা, মেঘ-বৃষ্টি, ছয় ঋতু — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'বড় সংখ্যা',file:'sim-c5j64d.html',icon:'🔢',desc:'স্থানীয় মান, তুলনা, বিস্তার — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'গুণনীয়ক, গ.সা.গু. ও ল.সা.গু.',file:'sim-c5k75e.html',icon:'🧮',desc:'Factors, HCF, LCM — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'শতকরা',file:'sim-c5l86f.html',icon:'💯',desc:'১০০-এর মধ্যে কত, ছাড়ের হিসাব — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'চার প্রক্রিয়া',file:'sim-c5m97a.html',icon:'➕',desc:'যোগ-বিয়োগ-গুণ-ভাগ — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'গড়',file:'sim-c5n08b.html',icon:'📊',desc:'যোগফল ÷ সংখ্যা, গড় রেখা — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'ঐকিক নিয়ম',file:'sim-c5o19c.html',icon:'🍎',desc:'একটার দাম থেকে অনেকগুলোর — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'পরিমাপ',file:'sim-c5p20d.html',icon:'📏',desc:'স্কেল, সেমি-মিটার-কিমি — 4K colourful 3D'},
    {cls:'Class V',sub:'Mathematics',ch:'তথ্য ও স্তম্ভচিত্র',file:'sim-c5q31e.html',icon:'📈',desc:'Bar graph দিয়ে তুলনা — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'মানব বসতি',file:'sim-c5r42f.html',icon:'🏠',desc:'নদীর ধারে গ্রাম, গ্রাম-শহর — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'পশ্চিমবঙ্গ পরিচিতি',file:'sim-c5s53a.html',icon:'🗺️',desc:'হিমালয়, গঙ্গা, বঙ্গোপসাগর — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'পরিবেশ ও সম্পদ',file:'sim-c5t64b.html',icon:'🌍',desc:'আলো, বাতাস, জল, গাছ — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'বনভূমি',file:'sim-c5u75c.html',icon:'🌳',desc:'গাছ, প্রাণী, বৃষ্টি, সুন্দরবন — 4K colourful 3D'},
    {cls:'Class V',sub:'Science',ch:'মানব অধিকার',file:'sim-c5v86d.html',icon:'🤝',desc:'খাদ্য, শিক্ষা, সবার সমান অধিকার — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'মাটি ও জল',file:'sim-c5w97e.html',icon:'💧',desc:'মাটির স্তর, ভূগর্ভস্থ জল — 4K colourful 3D'},
    {cls:'Class V',sub:'Geography',ch:'মানব বসতি',file:'sim-c5x08f.html',icon:'🏙️',desc:'গ্রাম ও শহরের বসতি — 4K colourful 3D'},
    {cls:'Class VI',sub:'পরিবেশ ও বিজ্ঞান',ch:'জলচক্র',file:'sim-c6b9e1.html',icon:'🌧️',desc:'বাষ্পীভবন, মেঘ, বৃষ্টি, নদী, ভূগর্ভস্থ জল — 4K colourful 3D'}
  ];
  function loggedIn(){
    try{ return !!(localStorage.getItem('aeh_session')||localStorage.getItem('aeh_session_backup')||sessionStorage.getItem('aeh_session')); }catch(e){ return false; }
  }
  window.AEH_SIM={
    open:function(i){
      var s=SIMS[i]; if(!s) return;
      var old=document.getElementById('aehSimOverlay'); if(old) old.remove();
      var ov=document.createElement('div'); ov.id='aehSimOverlay';
      ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b1026;display:flex;flex-direction:column';
      ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;color:#fff;font-family:system-ui">'
        +'<button id="aehSimBack" style="min-height:42px;padding:8px 16px;border:0;border-radius:12px;background:#f59e0b;color:#111;font-weight:700">← ফিরে যান</button>'
        +'<div style="font-weight:700">'+s.icon+' '+s.cls+' '+s.sub+' — '+s.ch+'<div style="font-size:12px;opacity:.8">AL AMEEN EDU HELP • App-এর ভিতরেই দেখুন</div></div></div>'
        +'<iframe id="aehSimFrame" title="3D Simulation" style="flex:1;width:100%;border:0;background:#fff" sandbox="allow-scripts allow-same-origin allow-fullscreen" allowfullscreen></iframe>';
      document.body.appendChild(ov);
      document.getElementById('aehSimFrame').src=s.file;
      document.getElementById('aehSimBack').onclick=function(){ ov.remove(); };
      ov.addEventListener('contextmenu',function(e){e.preventDefault();});
    },
    html:function(){
      return '<div id="aehSimSection" style="margin:14px 0"><h2>🎬 3D Simulation (Chapter-wise)</h2>'
        +'<p class="muted-s" style="margin-top:0">Chapter অনুযায়ী simulation — app-এর ভিতরেই চলবে, zoom ও Full Page আছে।</p>'
        +'<div class="grid c3">'+SIMS.map(function(s,i){
          return '<div class="card" style="padding:16px"><div style="font-size:34px">'+s.icon+'</div>'
            +'<div style="font-weight:800;margin:6px 0">'+s.cls+' • '+s.sub+'</div>'
            +'<div style="font-weight:700">'+s.ch+'</div><p class="muted-s">'+s.desc+'</p>'
            +'<button class="btn gold" style="min-height:44px;width:100%" onclick="AEH_SIM.open('+i+')">▶ Simulation খুলুন</button></div>';
        }).join('')+'</div></div>';
    },
    inject:function(){
      ['stu-courses','adm-courses'].forEach(function(id){
        var host=document.getElementById(id); if(!host) return;
        var ex=host.querySelector('#aehSimSection');
        if(ex){ if(ex.querySelectorAll('.card').length>=SIMS.length) return; ex.remove(); }
        var d=document.createElement('div'); d.innerHTML=window.AEH_SIM.html();
        host.insertBefore(d.firstChild, host.firstChild);
      });
    }
  };
  /* protection on app shell for sim section */
  document.addEventListener('contextmenu',function(e){ if(e.target.closest&&e.target.closest('#aehSimOverlay,#aehSimSection')) e.preventDefault(); });
  var t=setInterval(function(){ window.AEH_SIM.inject(); },1500);
  document.addEventListener('DOMContentLoaded',function(){ window.AEH_SIM.inject(); });
  setTimeout(function(){ window.AEH_SIM.inject(); },800);
})();
