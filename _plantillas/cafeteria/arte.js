  /* ===== ARTE: ilustraciones originales (no son fotos) para que la demo se vea viva antes de tener las fotos del local ===== */
  function bean(x,y,r,s,d){return '<g transform="translate('+x+' '+y+') scale('+s+')"><g class="bean" style="--r:'+r+'deg;animation-delay:'+d+'s"><ellipse rx="11" ry="16" fill="#5a3420"/><path d="M0 -14 C-5 -5 5 5 0 14" fill="none" stroke="#2c170b" stroke-width="2.2" stroke-linecap="round"/></g></g>'}
  function cupFrag(night){
    var line=night?' fill="none" stroke="#ff9f5a" stroke-width="3.5" stroke-linejoin="round"':'';
    var body=night?'<path d="M222 200 C222 262 262 290 300 290 C338 290 378 262 378 200 Z"'+line+'/><path d="M376 214 C412 212 414 258 372 262"'+line+' stroke-linecap="round"/><ellipse cx="300" cy="292" rx="112" ry="15"'+line+'/><ellipse cx="300" cy="200" rx="78" ry="19"'+line+'/>':
      '<ellipse cx="300" cy="300" rx="122" ry="14" fill="rgba(42,26,18,.16)"/><path d="M376 214 C412 212 414 258 372 262" fill="none" stroke="#efe6d6" stroke-width="11" stroke-linecap="round"/><ellipse cx="300" cy="292" rx="112" ry="15" fill="#f6efe2" stroke="#d9cdb6"/><path d="M222 200 C222 262 262 290 300 290 C338 290 378 262 378 200 Z" fill="#fffaf0" stroke="#e3d8c2"/><ellipse cx="300" cy="200" rx="78" ry="19" fill="#fffaf0" stroke="#e3d8c2"/>';
    var art='<ellipse cx="300" cy="202" rx="70" ry="15" fill="#6b3a1f"/><ellipse cx="300" cy="202" rx="56" ry="11.500" fill="#f1ddb9"/><ellipse cx="300" cy="201" rx="43" ry="8.500" fill="#6b3a1f"/><ellipse cx="300" cy="200" rx="31" ry="6" fill="#f1ddb9"/><ellipse cx="300" cy="199" rx="19" ry="3.800" fill="#6b3a1f"/><path d="M300 189 L300 214" stroke="#a9693a" stroke-width="1.800" stroke-linecap="round"/>';
    var sc=night?'#7fe0c3':'#ffffff';
    var st='<path class="steam" style="animation-delay:0s" stroke="'+sc+'" d="M278 172 C262 152 292 138 276 112"/><path class="steam" style="animation-delay:1.1s" stroke="'+sc+'" d="M300 168 C284 146 316 130 300 100"/><path class="steam" style="animation-delay:2.2s" stroke="'+sc+'" d="M322 172 C306 152 336 138 320 114"/>';
    return body+art+st;
  }
  function stageSVG(night){
    var s='<svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración de una taza de café con arte latte">';
    if(!night){
      s+='<defs><linearGradient id="skyd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3efd2"/><stop offset="1" stop-color="#f8f0da"/></linearGradient><radialGradient id="sund"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>';
      s+='<rect width="600" height="340" fill="url(#skyd)"/><circle cx="470" cy="88" r="92" fill="url(#sund)"/><circle cx="470" cy="88" r="40" fill="#f6c768"/>';
      s+='<path d="M0 214 C80 150 150 190 230 160 S380 120 470 170 S560 150 600 140 V340 H0Z" fill="#a9c78f"/><path d="M0 250 C90 200 170 238 260 214 S420 190 600 232 V340 H0Z" fill="#7aa56e"/><path d="M0 288 C120 256 230 290 340 268 S520 258 600 280 V340 H0Z" fill="#3f7a52"/>';
      s+='<g transform="translate(26 40)"><path d="M0 60 C30 20 70 20 96 54" fill="none" stroke="#3f7a52" stroke-width="5" stroke-linecap="round"/><path d="M26 38 C14 20 34 10 44 26 C38 36 32 40 26 38Z" fill="#4f8a5c"/><path d="M60 30 C54 10 78 6 82 26 C76 34 66 36 60 30Z" fill="#4f8a5c"/><circle cx="46" cy="52" r="8" fill="#c8402f"/><circle cx="62" cy="58" r="8" fill="#d9503a"/><circle cx="78" cy="56" r="7" fill="#c8402f"/></g>';
    }else{
      s+='<defs><linearGradient id="skyn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0710"/><stop offset=".6" stop-color="#1d1230"/><stop offset="1" stop-color="#3a1f4a"/></linearGradient></defs><rect width="600" height="340" fill="url(#skyn)"/>';
      var st='';[[60,40,1.4,0],[130,90,1,.6],[210,36,1.2,1.2],[330,58,1,.3],[410,30,1.5,.9],[540,70,1.2,1.5],[500,120,1,.2],[90,140,1,1.1]].forEach(function(a){st+='<circle class="tw" style="animation-delay:'+a[3]+'s" cx="'+a[0]+'" cy="'+a[1]+'" r="'+a[2]+'" fill="#f6f1fb"/>'});
      s+=st+'<circle cx="480" cy="86" r="30" fill="#f6f1fb"/><circle cx="494" cy="78" r="28" fill="#1a1028"/>';
      s+='<path d="M0 236 C70 190 120 214 190 196 S320 170 400 206 S540 190 600 200 V340 H0Z" fill="#150c20"/><path d="M0 262 H600 V340 H0Z" fill="#100a1a"/>';
      s+='<path d="M0 222 C150 262 450 262 600 222" fill="none" stroke="#3b2a50" stroke-width="2"/>';
      var li='';for(var k=0;k<13;k++){var t=k/12,x=t*600,y=222+Math.sin(t*Math.PI)*30;li+='<circle class="tw" style="animation-delay:'+(k%5)*.3+'s" cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="4" fill="#ffb77f"/><circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="11" fill="#ff9f5a" opacity=".18"/>'}
      s+=li+'<path d="M0 290 H600 M40 304 H560 M90 318 H510" stroke="#ff9f5a" stroke-opacity=".12" stroke-width="2"/>';
    }
    s+=bean(70,250,-20,.9,0)+bean(535,262,35,1,.8)+bean(150,300,10,.7,1.6)+bean(470,206,-30,.75,2.2)+bean(110,190,40,.65,1.1);
    return s+cupFrag(night)+'</svg>';
  }
  function thumbSVG(kind,h){
    var c='hsl('+h+',55%,38%)',s='<svg viewBox="0 0 64 64" aria-hidden="true">';
    if(kind==="hot")s+='<ellipse cx="32" cy="54" rx="24" ry="4.500" fill="rgba(0,0,0,.25)"/><path d="M12 30 H48 C48 46 40 52 30 52 C20 52 12 46 12 30Z" fill="#fffaf0"/><path d="M47 33 C58 32 58 46 45 46" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/><ellipse cx="30" cy="30" rx="18" ry="5" fill="#6b3a1f"/><ellipse cx="30" cy="30" rx="10" ry="2.600" fill="#f1ddb9"/><path class="steam" style="animation-delay:.2s" stroke="#fff" stroke-width="2.600" d="M24 24 C19 17 29 14 24 7"/><path class="steam" style="animation-delay:1.3s" stroke="#fff" stroke-width="2.600" d="M34 24 C29 17 39 14 34 7"/>';
    else if(kind==="ice")s+='<path d="M38 4 L34 30" stroke="#d9503a" stroke-width="3" stroke-linecap="round"/><path d="M14 16 H50 L45 56 H19Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M16.500 30 H47.500 L45 56 H19Z" fill="'+c+'"/><rect x="21" y="22" width="11" height="11" rx="2" fill="rgba(255,255,255,.6)" transform="rotate(-12 26 28)"/><rect x="32" y="24" width="10" height="10" rx="2" fill="rgba(255,255,255,.5)" transform="rotate(14 37 29)"/><path d="M16.500 30 H47.500" stroke="#f1ddb9" stroke-width="3"/>';
    else if(kind==="food")s+='<ellipse cx="32" cy="52" rx="26" ry="5" fill="rgba(0,0,0,.25)"/><ellipse cx="32" cy="48" rx="25" ry="6" fill="#fffaf0"/><path d="M10 40 C10 24 54 24 54 40 Z" fill="#d9a05c"/><path d="M10 40 H54 V43 C54 46 10 46 10 43Z" fill="#c4833c"/><path d="M12 36 H52" stroke="#3f7a52" stroke-width="4" stroke-linecap="round"/><path d="M13 39 H51" stroke="#d9503a" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="29" r="1.200" fill="#fff4d6"/><circle cx="34" cy="27" r="1.200" fill="#fff4d6"/><circle cx="43" cy="30" r="1.200" fill="#fff4d6"/>';
    else s+='<ellipse cx="32" cy="54" rx="24" ry="4" fill="rgba(0,0,0,.25)"/><path d="M8 50 L56 50 L56 26 Z" fill="#fff0d2"/><path d="M8 50 L56 50 L56 42 L19 42Z" fill="#c78a50"/><path d="M13 42 L56 42 L56 36 L24 36Z" fill="#fffaf0"/><path d="M24 36 L56 36 L56 30 L40 30Z" fill="#7a4426"/><circle cx="52" cy="22" r="5" fill="#c8402f"/><path d="M52 17 C52 12 56 10 58 10" fill="none" stroke="#3f7a52" stroke-width="2" stroke-linecap="round"/>';
    return s+'</svg>';
  }
  function hashH(id){var h=0;String(id).split("").forEach(function(ch){h=(h*31+ch.charCodeAt(0))%360});return h}
  function thumb(cat,id){var k=["hot","ice","food","cake"][cat]||"hot";return '<div class="th k-'+k+'">'+thumbSVG(k,k==="ice"?[24,16,330,200][hashH(id)%4]:0)+'</div>'}
  function sceneSVG(ic){
    var night=(ic==="key"||ic==="music"),kind={sun:"sun",key:"night",flask:"hot",cup:"hot",ice:"ice",food:"food",cake:"cake",music:"night"}[ic]||"hot";
    var s='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    if(kind==="sun"||kind==="night"){
      s+=kind==="sun"?'<rect width="400" height="300" fill="#f3e7c8"/><circle cx="300" cy="80" r="34" fill="#f6c768"/><path d="M0 170 C80 120 150 160 230 140 S350 110 400 130 V300 H0Z" fill="#9dbb86"/><path d="M0 210 C100 170 220 215 400 185 V300 H0Z" fill="#5f9161"/><path d="M0 250 H400 V300 H0Z" fill="#3f7a52"/>':'<rect width="400" height="300" fill="#1a1028"/><circle cx="310" cy="70" r="24" fill="#f6f1fb"/><circle cx="321" cy="63" r="22" fill="#1a1028"/><path d="M0 190 C90 150 160 180 250 160 S350 150 400 165 V300 H0Z" fill="#120a1d"/>';
      for(var k=0;k<9;k++){var t=k/8,x=20+t*360,y=150+Math.sin(t*Math.PI)*26;s+='<circle class="tw" style="animation-delay:'+(k%4)*.3+'s" cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="5" fill="'+(kind==="sun"?'#fff3c4':'#ffb77f')+'"/>'}
      s+='<path d="M20 150 C130 200 270 200 380 150" fill="none" stroke="'+(kind==="sun"?'#7a6a46':'#4a3560')+'" stroke-width="2"/><path d="M0 258 H400" stroke="'+(kind==="sun"?'#2f6b4a':'#2a1c3d')+'" stroke-width="10"/>';
      if(ic==="music")s+='<g fill="#ffb77f"><path d="M110 210 V150 l60 -12 v58" fill="none" stroke="#ffb77f" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="212" rx="14" ry="10"/><ellipse cx="160" cy="198" rx="14" ry="10"/></g>';
    }else{
      var bg={hot:"#3b2519",ice:"#e9dcc2",food:"#efe0bd",cake:"#f3dcc9"}[kind];
      s+='<rect width="400" height="300" fill="'+bg+'"/><circle cx="70" cy="60" r="90" fill="rgba(255,255,255,.12)"/><rect y="228" width="400" height="72" fill="rgba(42,26,18,.28)"/>';
      s+=bean(60,250,-20,1.1,0)+bean(345,262,30,1.2,.8)+bean(320,60,50,.8,1.4);
      s+='<g transform="translate(110 40) scale(2.9)">'+thumbSVG(kind,24).replace(/^<svg[^>]*>/,'').replace('</svg>','')+'</g>';
    }
    return s+'</svg>';
  }
  function scene(ic){return '<div class="art">'+sceneSVG(ic)+'</div>'}
  function edgeSVG(){return '<svg class="edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H1440 V18 C1260 62 1080 -6 900 26 S540 64 360 30 S90 -4 0 24Z" fill="var(--bg)"/></svg>'}
  function marq(){var w=C.sabores.map(function(s){return '<span>'+esc(s.n)+'</span><i>✦</i>'}).join("");return '<div class="mq"><div>'+w+w+w+w+'</div></div>'}
  var RVX=null;
  function reveal(root){
    var els=$$(".head,.metodos article,.ag,.tile,.mesa form,.info dl,.revs>div,.faqs details,.story>*,.stats>div",root||document).filter(function(e){return !e.classList.contains("rvx")});
    els.forEach(function(e){e.classList.add("rvx")});
    if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    if(!RVX)RVX=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");RVX.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -4% 0px"});
    els.forEach(function(e){RVX.observe(e)});
    clearTimeout(reveal.t);reveal.t=setTimeout(rescue,1200);
  }
  function rescue(){var h=innerHeight;$$(".rvx:not(.in)").forEach(function(e){if(e.getBoundingClientRect().top<h*.95)e.classList.add("in")})}
  var rq=0;addEventListener("scroll",function(){if(rq)return;rq=setTimeout(function(){rq=0;rescue()},140)},{passive:true});
  function pour(){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    var d=document.createElement("div");d.className="pour";d.setAttribute("aria-hidden","true");
    d.innerHTML='<div class="liq"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 0 H1440 V40 C1200 90 1000 0 720 38 S240 84 0 30Z" fill="#2a1a12"/></svg></div><div class="pm"><span class="mk">'+(C.logo?'<img src="'+C.logo+'" alt="">':esc(C.inicial))+'</span><b>'+esc(C.nombre)+'</b><small>Café · Jaén</small></div>';
    document.body.appendChild(d);setTimeout(function(){d.classList.add("go")},900);setTimeout(function(){d.remove()},2100);
  }
