(function(){
  var topbar=document.getElementById('topbar'),bookbar=document.getElementById('bookbar');
  function onScroll(){
    var y=window.scrollY||window.pageYOffset;
    topbar.classList.toggle('scrolled',y>10);
    bookbar.classList.toggle('show',y>360);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(e){io.observe(e);});
  }else{els.forEach(function(e){e.classList.add('in');});}

  var langBtn=document.getElementById('langBtn');
  function apply(lang){
    var en=lang==='en';
    document.documentElement.lang=en?'en':'ar';
    document.documentElement.dir=en?'ltr':'rtl';
    document.querySelectorAll('[data-ar]').forEach(function(el){
      var v=el.getAttribute(en?'data-en':'data-ar');
      if(v!==null)el.innerHTML=v;
    });
    langBtn.textContent=en?'ع':'EN';
    try{localStorage.setItem('bh-lang',lang);}catch(e){}
  }
  var saved='ar';
  try{saved=localStorage.getItem('bh-lang')||'ar';}catch(e){}
  if(saved==='en')apply('en');
  langBtn.addEventListener('click',function(){apply(document.documentElement.lang==='en'?'ar':'en');});

  var a2hs=document.getElementById('a2hs'),sheet=document.getElementById('sheet');
  var hidden=false;
  try{hidden=localStorage.getItem('bh-a2hs')==='1';}catch(e){}
  if(!hidden){
    setTimeout(function(){a2hs.classList.add('show');},6000);
  }
  document.getElementById('a2hsClose').addEventListener('click',function(){
    a2hs.classList.remove('show');
    try{localStorage.setItem('bh-a2hs','1');}catch(e){}
  });
  document.getElementById('a2hsOpen').addEventListener('click',function(){sheet.classList.add('show');});
  document.getElementById('sheetClose').addEventListener('click',function(){sheet.classList.remove('show');});
  sheet.addEventListener('click',function(e){if(e.target===sheet)sheet.classList.remove('show');});
})();