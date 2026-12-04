(function(){
"use strict";
var F={logo:"{{logo}}",fachada:"{{fachada}}",letrero:"{{letrero}}",doble:"{{doble}}",doble2:"{{doble2}}",simple:"{{simple}}",matri:"{{matri}}",tv:"{{tv}}"};
var ALT={fachada:"Edificio del Hotel Robin al atardecer",letrero:"Fachada con el letrero del Hotel Robin",doble:"Habitación con dos camas, escritorio y cortinas",doble2:"Habitación con dos camas y cabeceras de madera",simple:"Habitación con una cama y ropero de madera",matri:"Habitación con cama de dos plazas, velador y mesa",tv:"Habitación con televisor en la pared"};
var HAB={s:{n:"Simple",p:40,pax:1,f:["simple","tv"],t:"Para quien viaja solo por trabajo o trámites.",d:"Una cama, ropero de madera y lo necesario para descansar después del viaje.",l:["Una cama","Ropero de madera","Televisión por cable","Agua caliente","Internet"]},
 m:{n:"Matrimonial",p:55,pax:2,f:["matri"],t:"Cama de dos plazas y mesa para sus cosas.",d:"Para dos personas, con velador, espejo, televisor y una mesa amplia.",l:["Cama de dos plazas","Velador, espejo y mesa","Televisión por cable","Agua caliente","Internet"]},
 d:{n:"Doble",p:70,pax:2,f:["doble","doble2"],t:"Dos camas para compañeros de viaje o familia.",d:"Dos camas separadas, velador, escritorio con silla y cortinas en la ventana.",l:["Dos camas","Escritorio con silla","Televisión por cable","Agua caliente","Internet"]}};
var VISITA={d:{img:"doble",n:"Habitación doble",p:[["Dos camas",50,60,"Separadas, cada una con su propio juego de cama."],["Velador",18,57,"Entre las camas, para el celular y lo que quiera tener a la mano."],["Escritorio",85,54,"Mesa y silla para revisar documentos o usar la laptop."],["Cortinas",63,28,"Cubren toda la ventana, para regular la luz al dormir."],["Toalla lista",46,71,"Toalla y útiles sobre la cama, como se ve en la foto."]]},
 m:{img:"matri",n:"Habitación matrimonial",p:[["Cama de dos plazas",46,43,"Con cabecera de madera."],["Mesa amplia",72,80,"Para sus papeles, la comida o la maleta."],["Velador",25,59,"Con cajón y puertas para guardar cosas."],["Espejo",25,27,"En el reflejo se ve el televisor de la habitación."]]}};
var NAV=[["inicio","Inicio"],["habitaciones","Habitaciones"],["hotel","El hotel"],["fotos","Fotos"],["ubicacion","Ubicación"]];
var DIAPOS=[["fachada","Nuestro edificio al atardecer"],["doble","Habitación doble"],["matri","Habitación matrimonial"],["doble2","Habitación doble"]];
var GAL=["fachada","doble","doble2","letrero","matri","tv","simple"],FORMA={fachada:"an",letrero:"al",tv:"al"};
var MAPA="https://www.google.com/maps/search/?api=1&query=Hotel+ROBIN+Chota&query_place_id=ChIJwRiQPDyfs5ER0D81njvblzo";
var app=document.getElementById("app"),cab=document.getElementById("cab"),menu=document.getElementById("menu"),hamb=document.getElementById("hamb");
var quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
function $(s,r){return(r||document).querySelector(s)}function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function wa(t){return"https://wa.me/51976997603?text="+encodeURIComponent(t)}
function chota(){return new Date(Date.now()-5*36e5)}
function iso(d){return d.getUTCFullYear()+"-"+("0"+(d.getUTCMonth()+1)).slice(-2)+"-"+("0"+d.getUTCDate()).slice(-2)}
function fch(s){var p=s.split("-");return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]))}
function mas(s,n){var d=fch(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)}
function corta(s){if(!s)return"";var d=fch(s),S=["dom","lun","mar","mié","jue","vie","sáb"],M=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];return S[d.getUTCDay()]+" "+d.getUTCDate()+" "+M[d.getUTCMonth()]}
var HOY=iso(chota()),R={in:HOY,out:mas(HOY,1),hab:"m",pax:2,hora:"",nombre:"",nota:""};
function noches(){if(!R.in||!R.out)return 0;return Math.round((fch(R.out)-fch(R.in))/864e5)}
function img(k,extra){return'<img src="'+F[k]+'" alt="'+ALT[k]+'"'+(extra||"")+'>'}

function campoFecha(){return'<label>Llegada<input type="date" data-r="in" min="'+HOY+'" value="'+R.in+'"></label><label>Salida<input type="date" data-r="out" min="'+mas(HOY,1)+'" value="'+R.out+'"></label><label>Huéspedes<select data-r="pax">'+[1,2,3,4].map(function(n){return'<option'+(n==R.pax?" selected":"")+'>'+n+'</option>'}).join("")+'</select></label>'}
function fichas(sin){return'<div class="fichas">'+["s","m","d"].filter(function(k){return k!==sin}).map(function(k){var h=HAB[k];return'<a class="ficha" href="#habitacion-'+k+'"><div class="img">'+img(h.f[0])+'</div><h3>'+h.n+'</h3><p>'+h.t+'</p><div class="pr"><b>S/ '+h.p+'</b><span>por noche, precio de ejemplo</span></div></a>'}).join("")+'</div>'}

var IC={agua:'<path d="M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',tv:'<rect x="3" y="5" width="18" height="12" rx="1.500"/><path d="M8 21h8M12 17v4"/>',net:'<path d="M2.500 9a14 14 0 0 1 19 0M6 12.700a9 9 0 0 1 12 0M9.500 16.300a4 4 0 0 1 5 0"/><circle cx="12" cy="19.500" r=".8"/>',reloj:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',salida:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',auto:'<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v2.500M18 16v2.500"/>'};
function servicios(){var l=[["agua","Agua caliente","Para la ducha después del viaje."],["tv","Televisión por cable","En las habitaciones."],["net","Internet","Para trabajar o comunicarse con casa."],["reloj","Recepción las 24 horas","Llegue de noche o salga temprano."],["salida","Salida a las 12:00 m.","Hora de salida publicada en Google."],["auto","Cochera","Con costo aparte. Consulte disponibilidad."]];
 return'<div class="servi">'+l.map(function(s){return'<div><svg viewBox="0 0 24 24" aria-hidden="true">'+IC[s[0]]+'</svg><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div>'}).join("")+'</div>'}

var VK="d";
function visita(){var v=VISITA[VK];return'<div class="pestanas" role="group" aria-label="Elegir habitación">'+["d","m"].map(function(k){return'<button type="button" data-vis="'+k+'" aria-pressed="'+(k===VK)+'">'+VISITA[k].n+'</button>'}).join("")+'</div><div class="visita"><div><div class="lente" id="lente"><div class="plano" id="plano">'+img(v.img)+'</div>'+v.p.map(function(p,i){return'<button type="button" class="punto" data-pt="'+i+'" style="left:'+p[1]+'%;top:'+p[2]+'%" aria-pressed="false" aria-label="Acercar: '+p[0]+'"></button>'}).join("")+'</div><span class="ref">Foto referencial. Toque un punto para acercarse; tóquelo otra vez para ver todo.</span></div><ul class="detalles">'+v.p.map(function(p,i){return'<li><button type="button" data-pt="'+i+'" aria-pressed="false"><b>'+p[0]+'</b><small>'+p[3]+'</small></button></li>'}).join("")+'</ul></div>'}
var PT=-1;
function acercar(i){var v=VISITA[VK],K=1.9;PT=(PT===i)?-1:i;var tx=0,ty=0,k=1;
 if(PT>=0){k=K;var p=v.p[PT];tx=Math.min(0,Math.max(100-100*K,50-p[1]*K));ty=Math.min(0,Math.max(100-100*K,50-p[2]*K))}
 var pl=$("#plano");pl.style.transformOrigin="0 0";pl.style.transform="translate("+tx+"%,"+ty+"%) scale("+k+")";
 $$(".punto").forEach(function(b,j){var q=v.p[j],x=q[1]*k+tx,y=q[2]*k+ty,l=$("#lente");b.style.transform="translate("+((x-q[1])/100*l.clientWidth)+"px,"+((y-q[2])/100*l.clientHeight)+"px)"});
 $$("[data-pt]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.pt===PT)})}

function opiniones(){var l=[[5,"Limpio, a 1 una cdra de la plaza, precio Excelente","coco Puente"],[5,"Muy buena atención, recomendado.","Yudith Diaz Villalobos"],[4,"La habitación tiene todos los servicios y el precio es muy cómodo","Andree Cubas Paucar"],[5,"Es un buen hotel da muy buen servicio buena ubicación","Sergio Diaz ruiz"]];
 return'<section class="bloque"><div class="w opiniones"><div><h2>Lo que dicen los huéspedes</h2><p class="nota-g">4,0</p><p class="est" aria-hidden="true">★★★★☆</p><p class="sub">Promedio de 31 reseñas en Google.</p><a class="mas" target="_blank" rel="noopener" href="'+MAPA+'">Ver en Google Maps</a></div><div class="citas">'+l.map(function(r){return'<figure><p class="est" aria-label="'+r[0]+' de 5">'+"★★★★★".slice(0,r[0])+'</p><blockquote>“'+r[1]+'”</blockquote><figcaption>'+r[2]+', en Google</figcaption></figure>'}).join("")+'</div></div></section>'}
function tarde(){return'<section class="franja">'+img("fachada")+'<div class="w"><div class="caja"><h2>¿Su bus llega de noche?</h2><p>La recepción atiende las 24 horas. Avise a qué hora calcula llegar para que lo esperen.</p><div class="hora"><b id="hora">--:--</b><span>hora actual en Chota</span></div><a class="boton clara" target="_blank" rel="noopener" href="'+wa("Hola, Hotel Robin. Voy a llegar de noche a Chota, calculo llegar a las ")+'">Avisar mi hora de llegada</a></div></div></section>'}
function ubic(){return'<section class="bloque"><div class="w llegar"><div><h2>A una cuadra de la Plaza de Armas</h2><p class="sub">En pleno centro de Chota, para hacer sus trámites y compras a pie.</p><ul class="datos"><li><span>Dirección</span><b>Jr. 30 de Agosto 413</b></li><li><span>Celular y WhatsApp</span><b><a href="tel:+51976997603">976 997 603</a></b></li><li><span>Atención</span><b>Las 24 horas</b></li></ul><div class="botones" style="margin-top:28px"><a class="boton" target="_blank" rel="noopener" href="'+MAPA+'">Cómo llegar en Google Maps</a><a class="boton linea" target="_blank" rel="noopener" href="'+wa("Hola, Hotel Robin. ¿Me envían indicaciones para llegar?")+'">Pedir indicaciones</a></div></div>'+
 '<div><h2>Cerca del hotel</h2><ul class="datos"><li><span>Plaza de Armas e iglesia matriz</span><b>1 cuadra</b></li><li><span>Complejo cultural Akunta y parque El Maestro</span><b>A pocas cuadras</b></li><li><span>Plaza de toros El Vizcaíno</span><b>En la ciudad</b></li><li><span>Grutas de Negropampa</span><b>Unos 19 km</b></li></ul><span class="ref">Distancias referenciales. Confirme horarios antes de ir.</span></div></div></section>'}

var P={};
P.inicio=function(){
 return'<section class="hero" aria-label="Hotel Robin">'+DIAPOS.map(function(d,i){return'<div class="diapo'+(i?"":" activa")+'">'+img(d[0])+'</div>'}).join("")+
 '<div class="titular"><h1>Hotel Robin</h1><p>Habitaciones en el centro de Chota, a una cuadra de la Plaza de Armas.</p><div class="botones"><a class="boton" href="#reservar">Reservar habitación</a><a class="boton clara" href="#habitaciones">Ver habitaciones</a></div></div>'+
 '<div class="guia">'+DIAPOS.map(function(d,i){return'<button type="button" data-d="'+i+'" aria-current="'+!i+'" aria-label="'+d[1]+'"></button>'}).join("")+'<span id="pie-d">'+DIAPOS[0][1]+'</span></div></section>'+
 '<div class="barra w"><form id="barra">'+campoFecha()+'<label>Habitación<select data-r="hab">'+["s","m","d"].map(function(k){return'<option value="'+k+'"'+(k===R.hab?" selected":"")+'>'+HAB[k].n+'</option>'}).join("")+'</select></label><button class="boton" type="submit">Consultar disponibilidad</button></form></div>'+
 '<section class="bloque"><div class="w dos"><div><h2>Llegue, deje la maleta y descanse en el centro de Chota</h2><p class="sub">Hotel Robin recibe a quienes vienen por trabajo, trámites, estudios o visita familiar. Está en Jr. 30 de Agosto 413, con atención a toda hora.</p><ul class="datos"><li><span>Ubicación</span><b>A una cuadra de la plaza</b></li><li><span>Recepción</span><b>Las 24 horas</b></li><li><span>En la habitación</span><b>Cable, internet y agua caliente</b></li><li><span>Reseñas en Google</span><b>4,0 de 5</b></li></ul><a class="mas" href="#hotel">Conocer el hotel</a></div><div class="alta">'+img("letrero")+'<span class="ref">Foto referencial de la fachada.</span></div></div></section>'+
 '<section class="bloque gris"><div class="w"><div class="cabecera"><div><h2>Habitaciones</h2><p class="sub">Elija según su viaje.</p></div><a class="mas" href="#habitaciones">Ver las tres en detalle</a></div>'+fichas()+'</div></section>'+
 '<section class="bloque oscuro"><div class="w"><h2>Mire la habitación de cerca</h2><p class="sub">Toque los detalles antes de reservar, como si abriera la puerta.</p><div id="visita">'+visita()+'</div></div></section>'+
 '<section class="bloque"><div class="w"><h2>Lo que encuentra al hospedarse</h2>'+servicios()+'</div></section>'+tarde()+opiniones()+'<div class="gris">'+ubic()+'</div>'};

function visor(h){return'<div class="visor"><button type="button" data-ver="'+h.f[0]+'">'+img(h.f[0])+'</button><div class="minis">'+(h.f.length>1?h.f.map(function(f,i){return'<button type="button" data-mini="'+f+'" aria-pressed="'+!i+'" aria-label="'+ALT[f]+'"><img src="'+F[f]+'" alt=""></button>'}).join(""):"")+'<span class="ref">Foto referencial</span></div></div>'}
function fila(k,det){var h=HAB[k];return'<article class="fila">'+visor(h)+'<div><h2>'+h.n+'</h2><p class="sub">'+h.d+'</p><ul class="lista">'+h.l.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ul><p class="precio"><b>S/ '+h.p+'</b><span>por noche, precio de ejemplo</span></p><div class="botones"><button class="boton" type="button" data-pedir="'+k+'">Reservar</button>'+(det?"":'<a class="boton linea" href="#habitacion-'+k+'">Ver detalle</a>')+'</div></div></article>'}
function titulo(t,s){return'<header class="titulo"><div class="w"><h1>'+t+'</h1><p class="sub">'+s+'</p></div></header>'}
P.habitaciones=function(){return titulo("Habitaciones","Fotografías del hotel. Los tipos y precios son de ejemplo hasta que el hotel los confirme.")+'<div class="w" style="padding-bottom:70px">'+fila("s")+fila("m")+fila("d")+'</div>'+tarde()};
P.habitacion=function(k){var h=HAB[k];return titulo("Habitación "+h.n.toLowerCase(),h.t)+'<div class="w">'+fila(k,true)+'</div><section class="bloque"><div class="w"><h2 style="margin-bottom:30px">Las otras habitaciones</h2>'+fichas(k)+'</div></section>'};
P.hotel=function(){return titulo("El hotel","En el centro de Chota, con recepción a toda hora.")+'<section class="bloque"><div class="w dos"><div class="alta">'+img("letrero")+'<span class="ref">Foto referencial.</span></div><div><h2>Antes de llegar</h2><div style="margin-top:20px"><details open><summary>¿Puedo llegar de madrugada?</summary><p>La atención es las 24 horas. Avise su hora aproximada para que lo esperen.</p></details><details><summary>¿A qué hora debo dejar la habitación?</summary><p>La salida publicada en Google es a las 12:00 m.</p></details><details><summary>¿Tienen cochera?</summary><p>Con costo aparte. Consulte antes la disponibilidad.</p></details><details><summary>¿Hay agua caliente e internet?</summary><p>Sí, el hotel publica agua caliente, televisión por cable e internet.</p></details><details><summary>¿Cómo confirmo mi reserva?</summary><p>El hotel responde por WhatsApp con la disponibilidad y el precio.</p></details></div></div></div></section><section class="bloque gris"><div class="w"><h2>Servicios</h2>'+servicios()+'</div></section>'+opiniones()+tarde()};
P.fotos=function(){return titulo("Fotos","Toque una foto para verla grande.")+'<section class="bloque"><div class="w"><div class="mosaico">'+GAL.map(function(f){return'<button type="button" class="'+(FORMA[f]||"")+'" data-ver="'+f+'">'+img(f)+'</button>'}).join("")+'</div><span class="ref">Fotos referenciales publicadas en la ficha del hotel.</span></div></section>'};
P.ubicacion=function(){return titulo("Ubicación","Jr. 30 de Agosto 413, Chota.")+ubic()+tarde()};

function resumen(){var h=HAB[R.hab],n=noches();return'<dl><dt>Llegada</dt><dd>'+(corta(R.in)||"Por elegir")+'</dd><dt>Salida</dt><dd>'+(corta(R.out)||"Por elegir")+'</dd><dt>Noches</dt><dd>'+(n>0?n:"Revise las fechas")+'</dd><dt>Habitación</dt><dd>'+h.n+'</dd><dt>Huéspedes</dt><dd>'+R.pax+'</dd></dl><div class="total"><span>Aproximado, de ejemplo</span><b>S/ '+(n>0?n*h.p:0)+'</b></div>'}
function pintaResumen(){var r=$("#res-datos");if(!r)return;r.innerHTML=resumen();var i=$("#res-img");i.src=F[HAB[R.hab].f[0]];i.alt=ALT[HAB[R.hab].f[0]]}
P.reservar=function(){return titulo("Reservar","Complete sus datos y envíe el pedido por WhatsApp. El hotel confirma disponibilidad y precio.")+'<section class="bloque"><div class="w reserva"><div><h2>Habitación</h2><div class="elige">'+["s","m","d"].map(function(k){var h=HAB[k];return'<button type="button" data-hab="'+k+'" aria-pressed="'+(R.hab===k)+'"><img src="'+F[h.f[0]]+'" alt=""><b>'+h.n+'</b><small>S/ '+h.p+', de ejemplo</small></button>'}).join("")+'</div><h2>Fechas</h2><div class="campos">'+campoFecha()+'<label>Hora aproximada de llegada<input type="time" data-r="hora" value="'+R.hora+'"></label></div><h2>Sus datos</h2><div class="campos"><label class="todo">Nombre y apellido<input data-r="nombre" autocomplete="name" value="'+esc(R.nombre)+'"></label><label class="todo">Algo que el hotel deba saber (opcional)<textarea data-r="nota" rows="3">'+esc(R.nota)+'</textarea></label></div></div>'+
 '<aside class="resumen" aria-live="polite"><img id="res-img" src="'+F[HAB[R.hab].f[0]]+'" alt="'+ALT[HAB[R.hab].f[0]]+'"><div><h3>Su reserva</h3><div id="res-datos">'+resumen()+'</div><button class="boton" type="button" data-enviar>Enviar por WhatsApp</button><p class="error" id="error" role="alert"></p></div></aside></div></section>'};

function ruta(){var h=location.hash.slice(1)||"inicio",m=/^habitacion-([smd])$/.exec(h);if(m)return{p:"habitaciones",k:m[1]};return{p:P[h]&&h!=="habitacion"?h:"inicio"}}
function cabEstado(){document.body.classList.toggle("arriba",ruta().p==="inicio"&&scrollY<220);cab.classList.toggle("sobre",ruta().p==="inicio"&&scrollY<60&&!menu.classList.contains("abierto"))}
var turno=0,reloj;
function diapo(i){var d=$$(".diapo");if(!d.length)return;turno=(i+d.length)%d.length;d.forEach(function(x,j){x.classList.toggle("activa",j===turno)});$$("[data-d]").forEach(function(x,j){x.setAttribute("aria-current",j===turno)});$("#pie-d").textContent=DIAPOS[turno][1]}
function girar(){clearInterval(reloj);if(!quieto&&ruta().p==="inicio")reloj=setInterval(function(){diapo(turno+1)},6000)}
function cerrarMenu(){menu.classList.remove("abierto");hamb.setAttribute("aria-expanded","false")}
function pintar(){var r=ruta();cerrarMenu();PT=-1;turno=0;app.innerHTML='<div class="vista-in">'+(r.k?P.habitacion(r.k):P[r.p]())+'</div>';
 menu.innerHTML=NAV.map(function(x){return'<a href="#'+x[0]+'"'+(x[0]===r.p?' aria-current="page"':"")+'>'+x[1]+'</a>'}).join("");
 window.scrollTo(0,0);cabEstado();tic();girar();
 if(r.p==="inicio"){var a=$(".diapo.activa");if(a&&!quieto){a.classList.remove("activa");a.offsetWidth;requestAnimationFrame(function(){a.classList.add("activa")})}}
 $("#wa").href=wa(r.k?"Hola, Hotel Robin. Quisiera consultar por la habitación "+HAB[r.k].n.toLowerCase()+".":"Hola, Hotel Robin. Quisiera consultar por una habitación.")}
function tic(){var e=$("#hora");if(e){var d=chota();e.textContent=("0"+d.getUTCHours()).slice(-2)+":"+("0"+d.getUTCMinutes()).slice(-2)}}
setInterval(tic,15000);

var lb=$("#lb"),act=0;
function ver(i){act=(i+GAL.length)%GAL.length;var f=GAL[act];$("#lbi").src=F[f];$("#lbi").alt=ALT[f];$("#lbt").textContent=ALT[f]+". Foto referencial."}
function fechasOk(){if(!R.in||!R.out||noches()<1)return"La salida debe ser al menos un día después de la llegada.";if(R.in<HOY)return"La llegada no puede ser una fecha pasada.";return""}
document.addEventListener("click",function(e){
 var a=e.target.closest("a[href^='#']");if(a&&a.getAttribute("href")===location.hash){e.preventDefault();pintar();return}
 var b=e.target.closest("button");
 if(!b){if(e.target===lb)lb.close();return}
 var d=b.dataset;
 if(b===hamb){var ab=menu.classList.toggle("abierto");hamb.setAttribute("aria-expanded",ab);cabEstado();return}
 if(d.l!==undefined){if(d.l==="0")lb.close();else ver(act+ +d.l);return}
 if(d.d!==undefined){diapo(+d.d);girar();return}
 if(d.vis){VK=d.vis;PT=-1;$("#visita").innerHTML=visita();return}
 if(d.pt!==undefined){acercar(+d.pt);return}
 if(d.ver){ver(GAL.indexOf(d.ver));lb.showModal();return}
 if(d.mini){var v=b.closest(".visor"),big=$(":scope>button",v),im=big.firstElementChild,n=im.cloneNode();n.src=F[d.mini];n.alt=ALT[d.mini];big.replaceChild(n,im);big.dataset.ver=d.mini;$$("[data-mini]",v).forEach(function(x){x.setAttribute("aria-pressed",x===b)});return}
 if(d.pedir){R.hab=d.pedir;R.pax=HAB[d.pedir].pax;location.hash="reservar";return}
 if(d.hab){R.hab=d.hab;$$("[data-hab]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});pintaResumen();return}
 if(d.enviar!==undefined){var er=fechasOk()||(R.nombre.trim()?"":"Escriba su nombre para enviar el pedido.");if(er){$("#error").textContent=er;return}
  var n2=noches();window.open(wa("Hola, Hotel Robin. Quisiera reservar:\nNombre: "+R.nombre.trim()+"\nHabitación: "+HAB[R.hab].n+"\nHuéspedes: "+R.pax+"\nLlegada: "+corta(R.in)+(R.hora?", cerca de las "+R.hora:"")+"\nSalida: "+corta(R.out)+" ("+n2+(n2===1?" noche":" noches")+")"+(R.nota.trim()?"\nNota: "+R.nota.trim():"")+"\n¿Me confirman disponibilidad y precio?"),"_blank","noopener")}
});
document.addEventListener("submit",function(e){if(e.target.id==="barra"){e.preventDefault();location.hash="reservar"}});
function campo(e){var k=e.target.dataset&&e.target.dataset.r;if(!k)return;R[k]=e.target.value;if(k==="in"&&R.in&&noches()<1){R.out=mas(R.in,1);var o=$('[data-r="out"]');if(o)o.value=R.out}var er=$("#error");if(er)er.textContent="";pintaResumen()}
document.addEventListener("input",campo);document.addEventListener("change",campo);
lb.addEventListener("keydown",function(e){if(e.key==="ArrowRight")ver(act+1);if(e.key==="ArrowLeft")ver(act-1)});
addEventListener("keydown",function(e){if(e.key==="Escape"&&menu.classList.contains("abierto")){cerrarMenu();cabEstado();hamb.focus()}});
addEventListener("scroll",cabEstado,{passive:true});
addEventListener("resize",function(){if(PT>=0){var i=PT;PT=-1;acercar(i)}});
addEventListener("hashchange",pintar);
pintar();
})();
