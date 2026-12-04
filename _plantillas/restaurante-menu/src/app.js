"use strict";
(function(){
var F=/*FOTOS*/;
var WA="51942024644";
var $=function(s){return document.querySelector(s)};
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function soles(n){return"S/ "+(Math.round(n*100)%100?n.toFixed(2):n)}
function abrirWA(t){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(t),"_blank","noopener")}

/* menú publicado el viernes 4/12 */
var FECHA="2026-12-04";
var ENTRADAS=["Sancochado de res","Ensalada de verduras"];
var PLATOS=[
["Pollo a la cacerola",13,15,"Pollo","cacerola"],["Arroz con chancho",13,15,"Cerdo"],["Chicharrón de pollo",13,15,"Pollo"],
["Pechuga a la plancha",13,15,"Pollo"],["Hígado encebollado",13,15,"Res"],["Churrasco con papas fritas",13,15,"Res"],
["Lomo saltado",15,17,"Res","saltado"],["Tilapia frita con patacones",15,17,"Pescado"],["Filete de tilapia con patacones",15,17,"Pescado"],
["Bistec a lo pobre",16,18,"Res"],["Gamitana frita con patacones",16,18,"Pescado"],["Trucha frita con patacones",20,22,"Pescado"]
].map(function(p,i){return{id:i,n:p[0],mesa:p[1],llevar:p[2],t:p[3],f:p[4],agotado:false}});

var modo="mesa",entrega="mesa",filtro="Todos",entrada=0,pedido=[];

function hoyLima(){
  var p={};new Intl.DateTimeFormat("en-CA",{timeZone:"America/Lima",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
  return{iso:p.year+"-"+p.month+"-"+p.day,min:+p.hour*60+ +p.minute};
}
function fechaLarga(iso){return new Intl.DateTimeFormat("es-PE",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(iso+"T12:00:00Z")).replace(",","")}
function sumar(iso,d){var x=new Date(iso+"T12:00:00Z");x.setUTCDate(x.getUTCDate()+d);return x.toISOString().slice(0,10)}

var H=hoyLima();
$("#menuTitulo").textContent=H.iso===FECHA?"Menú de hoy":"Menú del día";
$("#menuFecha").textContent=(H.iso===FECHA?"Hoy, "+fechaLarga(FECHA):"Último menú publicado: "+fechaLarga(FECHA))+". Dos entradas y "+PLATOS.length+" platos de fondo.";

/* estado abierto o cerrado */
(function(){
  var abre=450,cierra=990,e=$("#estado"),ab=H.min>=abre&&H.min<cierra;
  e.classList.toggle("abierto",ab);
  e.lastElementChild.textContent=ab?"Abierto ahora, hasta las 4:30 p. m.":"Cerrado a esta hora. Abre "+(H.min<abre?"hoy":"mañana")+" a las 7:30 a. m.";
})();

/* portada: los platos cambian de lugar */
var VITR=[["cacerola","Pollo a la cacerola",0],["saltado","Lomo saltado",6],["frito","Presa frita con arroz"],["ensalada","Ensalada de verduras"],["tallarin","Tallarín con presa"]];
var mesa=$("#mesa"),orden=[0,1,2,3,4],reloj=null;
var platosP=VITR.map(function(v,i){
  var b=document.createElement("button");b.type="button";b.className="plato p"+i;
  b.setAttribute("aria-label","Ver "+v[1]);
  b.innerHTML='<img src="'+F[v[0]]+'" alt="'+v[1]+'">';
  b.addEventListener("click",function(){traer(i);parar()});mesa.appendChild(b);return b;
});
function pintarMesa(){
  orden.forEach(function(v,pos){platosP[v].className="plato p"+pos});
  var v=VITR[orden[0]],p=v[2]!=null?PLATOS[v[2]]:null;
  $("#etiNombre").textContent=v[1];
  $("#etiDato").textContent=p?(p.agotado?"Agotado hoy":soles(p.mesa)+" en mesa, "+soles(p.llevar)+" para llevar"):"Foto referencial";
}
function traer(i){var k=orden.indexOf(i);if(k<1)return;orden[k]=orden[0];orden[0]=i;pintarMesa()}
function parar(){clearInterval(reloj);reloj=null}
pintarMesa();
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)reloj=setInterval(function(){if(!document.hidden){orden.push(orden.shift());pintarMesa()}},4500);

/* menú */
var HOJA='<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M14 38C14 22 24 13 40 13c0 17-9 26-24 25" fill="none" stroke="#2f7d3a" stroke-width="2"/><path d="M14 40l17-18" stroke="#2f7d3a" stroke-width="2" fill="none"/></svg>';
function pintarEntradas(){
  $("#entradas").innerHTML=ENTRADAS.map(function(n,i){
    var img=/ensalada/i.test(n)?'<img src="'+F.ensalada+'" alt="">':'<span class="sinfoto" style="width:56px;height:56px;border-radius:50%;background:#e9ecda;flex:none">'+HOJA+'</span>';
    return'<button type="button" class="entrada" data-ent="'+i+'" aria-pressed="'+(entrada===i)+'">'+img+'<span><b>'+esc(n)+'</b><small>'+(entrada===i?"Elegida":"Tocar para elegir")+'</small></span></button>';
  }).join("");
}
function cuantos(id){return pedido.reduce(function(a,l){return a+(l.id===id?l.c:0)},0)}
function pintarPlatos(){
  var tipos=["Todos","Pollo","Res","Pescado","Cerdo"];
  $("#filtros").innerHTML=tipos.map(function(t){return'<button type="button" data-f="'+t+'" aria-pressed="'+(filtro===t)+'">'+t+'</button>'}).join("");
  $("#platos").innerHTML=PLATOS.filter(function(p){return filtro==="Todos"||p.t===filtro}).map(function(p){
    var c=cuantos(p.id),otro=modo==="mesa"?"Para llevar "+soles(p.llevar):"En mesa "+soles(p.mesa);
    var ctrl=p.agotado?"Se agotó":(c?'<button type="button" data-q="'+p.id+'" aria-label="Quitar un '+esc(p.n)+'">−</button><span>'+c+'</span><button type="button" data-a="'+p.id+'" aria-label="Agregar otro '+esc(p.n)+'">+</button>':'<button type="button" class="add" data-a="'+p.id+'" aria-label="Agregar '+esc(p.n)+'">Agregar</button>');
    return'<li class="fila'+(p.agotado?" agotado":"")+'">'+(p.f?'<img class="foto" src="'+F[p.f]+'" alt="">':'<span class="sinfoto">'+HOJA+'</span>')+'<span><b>'+esc(p.n)+'</b><small>'+otro+'</small></span><span class="precio">'+soles(p[modo])+'</span><span class="mas">'+ctrl+'</span></li>';
  }).join("");
}
function precioDe(l){return PLATOS[l.id][modo]}
function suma(){return pedido.reduce(function(a,l){return a+l.c*precioDe(l)},0)}
function pintarPedido(){
  $("#lineas").innerHTML=pedido.length?pedido.map(function(l){return'<li><span>'+l.c+" × "+esc(PLATOS[l.id].n)+'<small>Entrada: '+esc(ENTRADAS[l.e])+'</small></span><b>'+soles(l.c*precioDe(l))+'</b></li>'}).join(""):'<li class="vacio" style="border:0">Todavía no ha agregado platos.</li>';
  $("#total").textContent=soles(suma());
  var n=pedido.reduce(function(a,l){return a+l.c},0);
  $("#flotN").textContent=n===1?"1 plato · ver pedido":n+" platos · ver pedido";
  $("#flotT").textContent=soles(suma());
  flotante();
}
var comandaVisible=false;
function flotante(){$("#flotante").classList.toggle("ver",pedido.length>0&&!comandaVisible)}
if("IntersectionObserver" in window)new IntersectionObserver(function(x){comandaVisible=x[0].isIntersecting;flotante()},{threshold:.15}).observe($("#comanda"));
function ponerModo(m){modo=m;document.querySelectorAll("#precioPara button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.modo===m)});pintarPlatos();pintarPedido()}
function ponerEntrega(e){
  entrega=e;document.querySelectorAll("#entrega button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.e===e)});
  $("#campoDir").hidden=e!=="delivery";
  $("#notaEnvio").textContent=e==="delivery"?"Se cobra el precio para llevar. El costo del envío lo confirma el restaurante.":"El restaurante confirma su pedido por WhatsApp.";
  ponerModo(e==="mesa"?"mesa":"llevar");
}
$("#precioPara").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;ponerEntrega(b.dataset.modo==="mesa"?"mesa":(entrega==="delivery"?"delivery":"llevar"))});
$("#entrega").addEventListener("click",function(ev){var b=ev.target.closest("button");if(b)ponerEntrega(b.dataset.e)});
$("#entradas").addEventListener("click",function(ev){var b=ev.target.closest("[data-ent]");if(!b)return;entrada=+b.dataset.ent;pintarEntradas();$('#entradas [data-ent="'+entrada+'"]').focus()});
$("#filtros").addEventListener("click",function(ev){var b=ev.target.closest("[data-f]");if(!b)return;filtro=b.dataset.f;pintarPlatos();$('#filtros [data-f="'+filtro+'"]').focus()});
$("#platos").addEventListener("click",function(ev){
  var a=ev.target.closest("[data-a]"),q=ev.target.closest("[data-q]");if(!a&&!q)return;
  var id=+(a?a.dataset.a:q.dataset.q);
  if(a){var l=pedido.find(function(x){return x.id===id&&x.e===entrada});if(l)l.c++;else pedido.push({id:id,e:entrada,c:1})}
  else{for(var i=pedido.length-1;i>=0;i--)if(pedido[i].id===id){if(!--pedido[i].c)pedido.splice(i,1);break}}
  pintarPlatos();pintarPedido();
  var f=$('#platos [data-a="'+id+'"]');if(f)f.focus({preventScroll:true});
  $("#avisoPedido").hidden=true;
});
function aviso(sel,t,campo){var a=$(sel);a.textContent=t;a.hidden=!t;if(campo)$(campo).focus()}
$("#formPedido").addEventListener("submit",function(ev){
  ev.preventDefault();
  var nom=$("#pNombre").value.trim(),dir=$("#pDir").value.trim(),hora=$("#pHora").value;
  if(!pedido.length)return aviso("#avisoPedido","Agregue al menos un plato.");
  if(!nom)return aviso("#avisoPedido","Escriba su nombre.","#pNombre");
  if(entrega==="delivery"&&!dir)return aviso("#avisoPedido","Escriba la dirección de entrega.","#pDir");
  aviso("#avisoPedido","");
  var como={mesa:"En mesa",llevar:"Para recoger",delivery:"Delivery a "+dir}[entrega];
  abrirWA("Hola, quiero hacer un pedido.\n"+pedido.map(function(l){return"• "+l.c+" × "+PLATOS[l.id].n+" (entrada: "+ENTRADAS[l.e]+") "+soles(l.c*precioDe(l))}).join("\n")+"\nTotal: "+soles(suma())+(entrega==="delivery"?" + envío":"")+"\n"+como+(hora?"\nHora: "+hora:"")+"\nPago: "+$("#pPago").value+"\nA nombre de "+nom);
});

/* fotos */
$("#vitrina").innerHTML=VITR.map(function(v){return'<button type="button" data-v="'+v[0]+'" data-n="'+v[1]+'"><img src="'+F[v[0]]+'" alt="'+v[1]+'"><span>'+v[1]+'</span></button>'}).join("");
$("#vitrina").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;$("#visorImg").src=F[b.dataset.v];$("#visorImg").alt=b.dataset.n;$("#visorTxt").textContent=b.dataset.n;$("#visor").showModal()});
$("#cerrar").addEventListener("click",function(){$("#visor").close()});
$("#visor").addEventListener("click",function(ev){if(ev.target===this)this.close()});

/* regional */
$("#listaRegional").innerHTML=[["Avispa juane","El plato que da nombre a la casa"],["Tacacho con cecina y chorizo","Plátano asado y machacado, con carnes ahumadas"],["Ensalada de chonta","Palmito fresco cortado en tiras"],["Patarashca de paiche","Pescado amazónico asado en hoja de bijao"],["Inchicapi de gallina","Sopa de maní de la selva"]].map(function(r){
  return'<li><span><b>'+r[0]+'</b><small>'+r[1]+'</small></span><a href="https://wa.me/'+WA+'?text='+encodeURIComponent("Hola, ¿hoy tienen "+r[0].toLowerCase()+"? ¿Qué precio tiene?")+'" target="_blank" rel="noopener">Consultar</a></li>';
}).join("");
var nj=6,manana=sumar(H.iso,1);
$("#jFecha").min=manana;$("#jFecha").value=manana;
function pj(d){nj=Math.min(100,Math.max(1,nj+d));$("#nJuanes").textContent=nj}
$("#menos").addEventListener("click",function(){pj(-1)});
$("#masJ").addEventListener("click",function(){pj(1)});
$("#pedirJ").addEventListener("click",function(){
  var f=$("#jFecha").value;
  if(!f||f<manana)return aviso("#avisoJ","Elija un día a partir de mañana.","#jFecha");
  aviso("#avisoJ","");
  abrirWA("Hola, quiero encargar "+nj+" juane"+(nj>1?"s":"")+" de pollo para el "+fechaLarga(f)+". ¿Qué precio tienen?");
});

/* reserva */
var horas=[];for(var m=480;m<=930;m+=30)horas.push(Math.floor(m/60)+":"+("0"+m%60).slice(-2));
$("#rHora").innerHTML=horas.map(function(h){return"<option"+(h==="13:00"?" selected":"")+">"+h+"</option>"}).join("");
$("#rFecha").min=H.iso;$("#rFecha").value=manana;
$("#formReserva").addEventListener("submit",function(ev){
  ev.preventDefault();
  var f=$("#rFecha").value,n=+$("#rPers").value,nom=$("#rNombre").value.trim(),nota=$("#rNota").value.trim(),h=$("#rHora").value;
  if(!f||f<H.iso)return aviso("#avisoR","Elija un día desde hoy.","#rFecha");
  var hm=h.split(":");if(f===H.iso&&+hm[0]*60+ +hm[1]<=H.min)return aviso("#avisoR","Esa hora ya pasó. Elija otra hora u otro día.","#rHora");
  if(!(n>=1&&n<=60))return aviso("#avisoR","Indique cuántas personas (de 1 a 60).","#rPers");
  if(!nom)return aviso("#avisoR","Escriba su nombre.","#rNombre");
  aviso("#avisoR","");
  abrirWA("Hola, quiero reservar una mesa.\nDía: "+fechaLarga(f)+"\nHora: "+h+"\nPersonas: "+n+"\nA nombre de "+nom+(nota?"\nNota: "+nota:""));
});

/* horario */
var dia=(new Date(H.iso+"T12:00:00Z").getUTCDay()+6)%7;
$("#horario").innerHTML=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"].map(function(d,i){return"<tr"+(i===dia?' class="hoy"':"")+"><td>"+d+(i===dia?" (hoy)":"")+"</td><td>7:30 a. m. a 4:30 p. m.</td></tr>"}).join("");

/* editor del dueño */
function textoMenu(){
  return"El Avispa Juane · menú del "+fechaLarga(FECHA)+"\n\nEntradas: "+ENTRADAS.join(" o ")+"\n\n"+PLATOS.filter(function(p){return!p.agotado}).map(function(p){return"• "+p.n+": "+soles(p.mesa)+" en mesa, "+soles(p.llevar)+" para llevar"}).join("\n")+"\n\nDelivery y reservas: 942 024 644 - 942 024 535\nJr. Alonso de Alvarado, Moyobamba";
}
function pintarEditor(){
  $("#editor").innerHTML='<div class="ed titulo"><span>Plato</span><span>Mesa</span><span>Llevar</span><span>Estado</span></div>'+PLATOS.map(function(p){
    return'<div class="ed" data-id="'+p.id+'"><span>'+esc(p.n)+'</span><input type="number" min="1" step="0.5" value="'+p.mesa+'" aria-label="Precio en mesa de '+esc(p.n)+'" data-k="mesa"><input type="number" min="1" step="0.5" value="'+p.llevar+'" aria-label="Precio para llevar de '+esc(p.n)+'" data-k="llevar"><label><input type="checkbox"'+(p.agotado?" checked":"")+'>Agotado</label></div>';
  }).join("");
  $("#e1").value=ENTRADAS[0];$("#e2").value=ENTRADAS[1];$("#textoMenu").value=textoMenu();
}
$("#aplicar").addEventListener("click",function(){
  document.querySelectorAll("#editor .ed[data-id]").forEach(function(f){
    var p=PLATOS[+f.dataset.id];
    f.querySelectorAll("input[data-k]").forEach(function(i){var v=parseFloat(i.value);if(v>0)p[i.dataset.k]=v;else i.value=p[i.dataset.k]});
    p.agotado=f.querySelector("input[type=checkbox]").checked;
  });
  ENTRADAS[0]=$("#e1").value.trim()||ENTRADAS[0];ENTRADAS[1]=$("#e2").value.trim()||ENTRADAS[1];
  pedido=pedido.filter(function(l){return!PLATOS[l.id].agotado});
  pintarEntradas();pintarPlatos();pintarPedido();pintarMesa();$("#textoMenu").value=textoMenu();
  $("#okEd").textContent="Web actualizada. Suba a “Menú del día” para verla.";
});
$("#copiar").addEventListener("click",function(){
  var t=$("#textoMenu");
  var no=function(){t.focus();t.select();$("#okEd").textContent="Texto seleccionado: cópielo."};
  if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(function(){$("#okEd").textContent="Menú copiado."},no);else no();
});

document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(a.dataset.wa);a.target="_blank";a.rel="noopener"});
pintarEntradas();pintarPlatos();pintarPedido();pintarEditor();
})();
