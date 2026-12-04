/* ---------- base ---------- */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var D=CFG.datos,LANG="es",VIEW="1",RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function L(es,en){return LANG==="en"?en:es}
function pk(o){return Array.isArray(o)?o[LANG==="en"?1:0]:o}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function im(k){return IMG[k]||""}
function wa(msg){return"https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(msg)}
function mailto(sub,body){return"mailto:"+CFG.email+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body)}
function toast(m){var e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on")},3200)}
function hola(){return L("Hola, Hotel Dordéan. Quisiera información, por favor.","Hello, Hotel Dordéan. I would like some information, please.")}
function sv(p){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var I={
 arrow:sv('<path d="M4 12h16M14 6l6 6-6 6"/>'),
 search:sv('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.500 4.500"/>'),
 menu:sv('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 x:sv('<path d="M6 6l12 12M18 6 6 18"/>'),
 prev:sv('<path d="m15 5-7 7 7 7"/>'),next:sv('<path d="m9 5 7 7-7 7"/>'),
 wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.300-.2.300-.9.900-.9 2.200s.9 2.500 1 2.700c.1.2 1.800 2.800 4.400 3.900 1.600.7 2.300.7 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.1-1.200-.1-.1-.2-.2-.5-.3Z"/></svg>',
 wifi:sv('<path d="M2.500 9a14 14 0 0 1 19 0M5.500 12.500a10 10 0 0 1 13 0M8.800 16a5 5 0 0 1 6.400 0"/><circle cx="12" cy="19" r="1"/>'),
 pin:sv('<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>'),
 bell:sv('<path d="M4 17h16M5.500 17a6.500 6.500 0 0 1 13 0M12 10.500V8M10 8h4M3 20h18"/>'),
 fork:sv('<path d="M7 3v8M4.500 3v5a2.500 2.500 0 0 0 5 0V3M7 11v10M17 3c-2 1-3 4-3 8h3v10"/>'),
 glass:sv('<path d="M4 4h16l-8 9zM12 13v7M8 20h8"/>'),
 cup:sv('<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12 3v3"/>'),
 wash:sv('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.500"/><path d="M7 6.500h.1M10 6.500h.1"/>'),
 leaf:sv('<path d="M5 19c0-8 5-13 15-14 0 10-5 15-13 14M5 19c2-4 5-7 9-9"/>'),
 car:sv('<path d="M5 16V11l2-5h10l2 5v5M3.500 11h17M5 16h14v3h-2.500v-3M7.500 19H5v-3"/><path d="M8 13.500h.1M16 13.500h.1"/>'),
 bag:sv('<rect x="5" y="8" width="14" height="12" rx="2"/><path d="M9 8V5h6v3M9 8v12M15 8v12"/>'),
 pc:sv('<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>'),
 print:sv('<path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z"/>'),
 gift:sv('<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-5 0-5-6 0-2 5-4 5 2 0 2"/>'),
 map:sv('<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>')
};

/* ---------- datos publicados por el hotel ---------- */
var HAB=[
 {id:"simple",n:["Habitación Simple","Single Room"],cama:["1 cama de dos plazas","1 full-size bed"],m2:20,tv:["Smart TV de 50\" con cable","50\" Smart TV with cable"],max:2,img:"h_simple",gal:["h_simple","h_sofa","h_cojines","h_bano"],
  lema:["Descanso sencillo y cálido después de un día de descubrimientos.","Simple, warm rest after a day of discoveries."]},
 {id:"doble",n:["Habitación Doble","Double Room"],cama:["2 camas de dos plazas","2 full-size beds"],m2:25,tv:["Smart TV de 50\" con cable","50\" Smart TV with cable"],max:4,img:"h_doble",gal:["h_doble","h_cojines","h_bano","pasillo"],
  lema:["La más amplia: para viajar en compañía.","The most spacious one, for travelling together."]},
 {id:"matrimonial",n:["Habitación Matrimonial","Matrimonial Room"],cama:["1 cama de dos plazas","1 full-size bed"],m2:20,tv:["Smart TV de 50\" con cable","50\" Smart TV with cable"],max:2,img:"h_matri",gal:["h_matri","h_cojines","h_ancha","h_bano"],
  lema:["Intimidad de casona para dos.","Casona intimacy for two."]},
 {id:"deluxe",n:["Deluxe con balcón","Deluxe with balcony"],cama:["Cama King Size","King Size bed"],m2:20,tv:["Smart TV de 55\" con DirecTV","55\" Smart TV with DirecTV"],max:2,img:"h_delux",gal:["h_deluxw","h_ancha","h_delux","h_bano"],
  extra:[["Estación de café","Coffee station"],["Balcón con vista al Jr. Amazonas","Balcony over Jr. Amazonas"],["Secador de cabello","Hair dryer"]],
  lema:["Su propio balcón sobre el jirón más conocido de Chachapoyas.","Your own balcony over the best-known street in Chachapoyas."]}
];
var COMUN=[["Sábanas y toallas 100% algodón","100% cotton sheets and towels"],["Desayuno incluido","Breakfast included"],["WiFi gratis","Free WiFi"],["Agua caliente","Hot water"],["Baño con ducha","Private bathroom with shower"],["Ropero","Wardrobe"],["Adaptador de corriente","Power adapter"]];
var SERV=[
 ["pin",["Excelente ubicación","Great location"],["A pocos metros de la Plaza de Armas.","A few metres from the Main Square."]],
 ["wifi",["WiFi gratis","Free WiFi"],["En el hotel y las habitaciones.","In the hotel and rooms."]],
 ["bell",["Recepción 24 horas","24-hour front desk"],["Siempre hay alguien para atenderle.","Someone is always there to help."]],
 ["fork",["Restaurante","Restaurant"],["Cocina de autor peruana fusión.","Peruvian fusion signature cuisine."]],
 ["glass",["Bar","Bar"],["Coctelería de inspiración amazónica.","Amazon-inspired cocktails."]],
 ["cup",["Desayuno","Breakfast"],["De 7:00 a 10:00.","From 7:00 to 10:00."]],
 ["wash",["Lavandería","Laundry"],["Servicio con pago adicional.","Paid service."]],
 ["leaf",["Masajes a la habitación","In-room massages"],["Consulte disponibilidad.","Ask for availability."]],
 ["car",["Cochera","Parking"],["De pago, en las inmediaciones.","Paid parking nearby."]],
 ["bag",["Guarda equipaje","Luggage storage"],["Antes del check-in o después de salir.","Before check-in or after check-out."]],
 ["pc",["Centro de internet","Internet corner"],["Equipo disponible para huéspedes.","A computer for guests."]],
 ["print",["Impresión de boarding pass","Boarding pass printing"],["Imprima su pase de abordar.","Print your boarding pass."]],
 ["gift",["Bienvenida personalizada","Personal welcome"],["Con bebida de cortesía.","With a complimentary drink."]],
 ["map",["Tours","Tours"],["Programas propios por el Reino de los Chachapoyas.","Our own programmes across the Chachapoyas Kingdom."]]
];
var OPIN=[
 ["Really good location, nicely designed boutique hotel. Restaurant and bar were exceptional, the chef and the bartender both deserve only praise.","Gabor",["Hungría","Hungary"],"en"],
 ["Hotel súper lindo con un diseño interior de lujo, tiene un excelente restaurante y bar con platos creativos. Muy buena atención en la recepción.","Sandra",["Colombia","Colombia"],"es"],
 ["La ubicación muy cerca de la plaza, el desayuno muy bueno, todo muy limpio y cuidado, el personal de recepción muy amables me gestionaron los tours.","Jorge",["España","Spain"],"es"],
 ["¡El servicio de desayuno (regional) excelente! y sobre todo insumos típicos de la región.","Katiuska",["Perú","Peru"],"es"]
];
var TIPO={priv:["Privado","Private"],todo:["Todo incluido","All inclusive"],ruta:["Gran ruta","Grand route"]};
function by(a,id){return a.filter(function(x){return x.id===id})[0]}
function pq(id){return by(D.paquetes,id)}
function dst(id){return by(D.destinos,id)}
function pdur(p){return p.d+" "+L("días","days")+" / "+p.nn+" "+L("noches","nights")}
function ptipo(p){return pk(TIPO[p.tipo])}
function pruta(p){return p.ruta==="cha"?"Chachapoyas":p.ruta}

/* ---------- piezas comunes ---------- */
function sh(eb,h,lead,link){return'<div class="sh"><div><div class="eyebrow rv">'+eb+'</div><h2 class="rv">'+h+'</h2>'+(lead?'<p class="lead rv" style="margin-top:1rem">'+lead+'</p>':"")+'</div>'+(link||"")+'</div>'}
function phead(img,eb,h,lead,crumb){return'<section class="phead"><div class="bg" style="background-image:url('+im(img)+')"></div><div class="wrap">'+'<div class="crumb"><a href="#/">'+L("Inicio","Home")+'</a>'+(crumb||"")+'</div><div class="eyebrow">'+eb+'</div><h1>'+h+'</h1>'+(lead?'<p>'+lead+'</p>':"")+'</div></section>'}
function btnRes(txt,q){return'<a class="btn" href="#/reservar'+(q||"")+'">'+(txt||L("Reservar","Book now"))+'</a>'}
function cta(){return'<section class="sec banda"><div class="bg" style="background-image:url('+im("calle")+')"></div><div class="wrap"><div style="max-width:620px"><div class="eyebrow rv">Jr. Amazonas 840</div><h2 class="rv">'+L("Su casona en Chachapoyas le espera","Your casona in Chachapoyas awaits")+'</h2><p class="rv">'+L("Escriba por WhatsApp o arme su reserva en un minuto.","Message us on WhatsApp or build your booking in a minute.")+'</p></div><div class="acts rv">'+btnRes()+'<a class="btn light" href="'+wa(hola())+'" target="_blank" rel="noopener">WhatsApp</a></div></div></section>'}
function ph(k,alt,cls){return'<button type="button" class="zoom'+(cls?" "+cls:"")+'" data-zoom="'+k+'" aria-label="'+L("Ampliar foto","Enlarge photo")+': '+esc(alt||"")+'"><img src="'+im(k)+'" alt="'+esc(alt||"")+'" loading="lazy"></button>'}

/* ---------- cabecera, menú y pie ---------- */
function MENU(){return[
 ["casona",L("La casona","The casona"),[["#/casona",L("El hotel","The hotel")],["#/habitaciones",L("Habitaciones","Rooms")],["#/servicios",L("Servicios","Services")]]],
 ["sabores",L("Restaurante y bar","Restaurant & bar"),[["#/restaurante",L("Restaurante","Restaurant")],["#/bar","Bar Dordéan"]]],
 ["explora",L("Experiencias","Experiences"),[["#/paquetes",L("Paquetes turísticos","Tour packages")],["#/destinos",L("Destinos","Destinations")],["#/planear",L("Arme su viaje","Plan your trip")]]],
 ["galeria",L("Galería","Gallery"),null,"#/galeria"],
 ["contacto",L("Contacto","Contact"),null,"#/contacto"]
]}
var GRUPO={casona:"casona",habitaciones:"casona",habitacion:"casona",servicios:"casona",restaurante:"sabores",bar:"sabores",paquetes:"explora",paquete:"explora",destinos:"explora",destino:"explora",planear:"explora",galeria:"galeria",contacto:"contacto"};
function navHTML(){return'<nav class="main" aria-label="'+L("Menú","Menu")+'">'+MENU().map(function(m){return m[2]?'<div class="dd" data-g="'+m[0]+'"><button type="button" aria-haspopup="true">'+m[1]+'</button><div class="menu">'+m[2].map(function(x){return'<a href="'+x[0]+'">'+x[1]+'</a>'}).join("")+'</div></div>':'<a data-g="'+m[0]+'" href="'+m[3]+'">'+m[1]+'</a>'}).join("")+'</nav>'}
function langHTML(){return'<div class="lang" role="group" aria-label="Idioma / Language">'+["es","en"].map(function(l){return'<button type="button" data-lang="'+l+'" aria-pressed="'+(l===LANG)+'">'+l.toUpperCase()+'</button>'}).join("")+'</div>'}
function logoK(){return VIEW==="2"?"logo":"logo_b"}
function header(){$("#top").innerHTML='<div class="wrap bar"><a class="logo" href="#/" aria-label="Hotel Dordéan"><img src="'+im(logoK())+'" alt="Dordéan Casona Boutique"></a>'+navHTML()+'<div class="tools">'+langHTML()+'<button class="ib" type="button" data-a="search" aria-label="'+L("Buscar","Search")+'">'+I.search+'</button><a class="btn sm" href="#/reservar">'+L("Reservar","Book")+'</a><button class="ib burger" type="button" data-a="menu" aria-label="'+L("Menú","Menu")+'">'+I.menu+'</button></div></div>'}
function mnav(){$("#mnav").innerHTML='<button class="ib" type="button" data-a="menu" style="position:absolute;right:1rem;top:1rem" aria-label="'+L("Cerrar","Close")+'">'+I.x+'</button><div style="margin-bottom:1.2rem">'+langHTML()+'</div>'+
 MENU().map(function(m){return m[2]?m[2].map(function(x){return'<a href="'+x[0]+'">'+x[1]+'</a>'}).join(""):'<a href="'+m[3]+'">'+m[1]+'</a>'}).join("")+'<a href="#/reservar">'+L("Reservar","Book now")+'</a><a class="s" href="#/mejoras">Comparativa con su web actual</a>'}
function footer(){$("#foot").innerHTML='<div class="wrap"><div class="g"><div><img src="'+im("logo_b")+'" alt="Dordéan" style="height:70px;width:auto;margin-bottom:1rem"><p>'+L("Hotel Restaurante Dordéan Casona Boutique. Casona del siglo XIX restaurada en el centro histórico de Chachapoyas.","Dordéan Casona Boutique Hotel & Restaurant. A restored 19th-century manor house in the historic centre of Chachapoyas.")+'</p></div>'+
 '<div><h4>'+L("Explorar","Explore")+'</h4><a href="#/casona">'+L("El hotel","The hotel")+'</a><a href="#/habitaciones">'+L("Habitaciones","Rooms")+'</a><a href="#/restaurante">'+L("Restaurante","Restaurant")+'</a><a href="#/bar">Bar</a><a href="#/paquetes">'+L("Paquetes","Packages")+'</a><a href="#/destinos">'+L("Destinos","Destinations")+'</a></div>'+
 '<div><h4>'+L("Visítenos","Visit us")+'</h4><p>Jr. Amazonas 840<br>Chachapoyas, Amazonas, Perú</p><a href="'+CFG.maps+'" target="_blank" rel="noopener">'+L("Cómo llegar","Directions")+' ↗</a><p style="margin-top:.8rem">Check-in 3:00 p. m.<br>Check-out 12:00 m.</p></div>'+
 '<div><h4>'+L("Reservas","Bookings")+'</h4><a href="'+wa(hola())+'" target="_blank" rel="noopener">WhatsApp +51 936 002 539</a><a href="tel:+51999966694">+51 999 966 694</a><a href="mailto:'+CFG.email+'">'+CFG.email+'</a><div style="display:flex;gap:1rem;margin-top:.6rem"><a href="'+CFG.facebook+'" target="_blank" rel="noopener">Facebook</a></div></div></div>'+
 '<div class="copy"><span>© 2026 Hotel Dordéan Casona Boutique · '+L("Fotos referenciales, tomadas de la web del hotel.","Reference photos from the hotel's website.")+'</span><span class="legal"><a href="#/privacidad">'+L("Privacidad","Privacy")+'</a><a href="#/terminos">'+L("Condiciones","Terms")+'</a><a href="#/reclamos">'+L("Libro de reclamaciones","Complaints book")+'</a></span></div></div>';
 $("#fab").innerHTML='<a href="'+wa(hola())+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+I.wa+'</a>'}
function activeNav(r){var g=GRUPO[r]||"";$$("nav.main [data-g]").forEach(function(e){e.classList.toggle("on",e.getAttribute("data-g")===g)})}

/* ---------- ventanas ---------- */
var LAST=null;
function openModal(h){LAST=document.activeElement;$("#modalbox").innerHTML='<button class="ib x" type="button" data-a="close" aria-label="'+L("Cerrar","Close")+'">'+I.x+'</button>'+h;$("#modal").classList.add("on");document.body.style.overflow="hidden";var f=$("#modalbox input")||$("#modalbox .x");if(f)setTimeout(function(){f.focus()},50)}
function closeModal(){$("#modal").classList.remove("on");document.body.style.overflow="";if(LAST&&LAST.focus)LAST.focus()}
function searchModal(){openModal('<div style="padding:2.2rem 2rem 1.4rem"><div class="eyebrow">'+L("Buscar","Search")+'</div><input id="sq" type="search" aria-label="'+L("Buscar","Search")+'" placeholder="'+L("Kuélap, balcón, desayuno…","Kuélap, balcony, breakfast…")+'" autocomplete="off"><div class="sres" id="sres" style="margin-top:1rem"></div></div>')}
function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
function doSearch(q){
 var r=[];q=norm(q.trim());if(q.length<2){$("#sres").innerHTML="";return}
 function add(g,t,txt,url){if(norm(t+" "+txt).indexOf(q)>-1)r.push([g,t,url])}
 HAB.forEach(function(h){add(L("Habitaciones","Rooms"),pk(h.n),pk(h.cama)+" "+(h.extra||[]).map(pk).join(" ")+" "+COMUN.map(pk).join(" "),"#/habitacion/"+h.id)});
 SERV.forEach(function(s){add(L("Servicios","Services"),pk(s[1]),pk(s[2]),"#/servicios")});
 D.destinos.forEach(function(d){var x=d[LANG];add(L("Destinos","Destinations"),x.nombre,x.intro.join(" ")+" "+x.rec.join(" "),"#/destino/"+d.id)});
 D.paquetes.forEach(function(p){var x=p[LANG];add(L("Paquetes","Packages"),p.n+" · "+p.d+"D/"+p.nn+"N · "+ptipo(p),x.actividades+" "+x.dias.map(function(d){return d.t}).join(" "),"#/paquete/"+p.id)});
 add(L("Restaurante","Restaurant"),L("Restaurante y horarios","Restaurant and hours"),L("desayuno almuerzo cena menu cocina fusion","breakfast lunch dinner menu fusion cuisine"),"#/restaurante");
 add("Bar","Bar Dordéan",L("cocteles coctel trago licores piqueos","cocktails drinks snacks"),"#/bar");
 add(L("Contacto","Contact"),L("Dirección, check-in y preguntas","Address, check-in and questions"),L("direccion mapa telefono horario check-in check-out aeropuerto","address map phone hours check-in check-out airport"),"#/contacto");
 $("#sres").innerHTML=r.length?r.slice(0,12).map(function(x){return'<a href="'+x[2]+'" data-a="close"><small>'+esc(x[0])+'</small>'+esc(x[1])+'</a>'}).join(""):'<p class="mut">'+L("Sin resultados.","No results.")+'</p>';
}
var LB={list:[],i:0};
function lbShow(){$("#lb").innerHTML='<button class="ib x" type="button" data-lb="x" aria-label="'+L("Cerrar","Close")+'">'+I.x+'</button><button class="ib p" type="button" data-lb="-1" aria-label="'+L("Anterior","Previous")+'">'+I.prev+'</button><img src="'+im(LB.list[LB.i])+'" alt=""><button class="ib n" type="button" data-lb="1" aria-label="'+L("Siguiente","Next")+'">'+I.next+'</button><small>'+(LB.i+1)+' / '+LB.list.length+'</small>'}
function lbOpen(k){var l=[];$$("#app [data-zoom]").forEach(function(e){var z=e.getAttribute("data-zoom");if(l.indexOf(z)<0)l.push(z)});LB.list=l;LB.i=Math.max(0,l.indexOf(k));LAST=document.activeElement;lbShow();$("#lb").classList.add("on");document.body.style.overflow="hidden";$("#lb .x").focus()}
function lbMove(d){LB.i=(LB.i+d+LB.list.length)%LB.list.length;lbShow();var b=$('#lb [data-lb="'+d+'"]');if(b)b.focus()}
function lbClose(){$("#lb").classList.remove("on");document.body.style.overflow="";if(LAST&&LAST.focus)LAST.focus()}

/* ---------- revelado y barra de avance ---------- */
var io=null;
function reveal(){var els=$$(".rv:not(.in),.rvi:not(.in)");
 if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
 if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.05,rootMargin:"0px 0px -4% 0px"});
 els.forEach(function(e){io.observe(e)});clearTimeout(reveal.t);reveal.t=setTimeout(rescue,1500)}
function rescue(){var h=innerHeight;$$(".rv:not(.in),.rvi:not(.in)").forEach(function(e){if(e.getBoundingClientRect().top<h*.92)e.classList.add("in")})}
var rq=0;addEventListener("scroll",function(){var p=$("#pbar");if(p){var h=document.documentElement.scrollHeight-innerHeight;p.style.width=(h>0?scrollY/h*100:0)+"%"}if(rq)return;rq=setTimeout(function(){rq=0;rescue()},160)},{passive:true});
