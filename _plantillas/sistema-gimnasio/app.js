(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var CLAVE="pfit-demo-v2",DIA=864e5;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function hoy(){return iso(new Date())}
function fch(s){var p=String(s).split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function mas(s,n){var d=fch(s);d.setDate(d.getDate()+n);return iso(d)}
function masPlan(s,id){var p=plan(id);if(p.meses){var d=fch(s),dia=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+p.meses);d.setDate(Math.min(dia,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)}return mas(s,p.dias)}
function corta(s){var m=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],d=fch(s);return d.getDate()+" "+m[d.getMonth()]}
function soles(n){return"S/ "+(Math.round(n*100)/100).toLocaleString("es-PE",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function hora(){var d=new Date();return("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}

/* ---------- datos de ejemplo ---------- */
var S=null;
function semilla(){
 var r=(function(a){return function(){a=(a*9301+49297)%233280;return a/233280}})(1207);
 function de(l){return l[Math.floor(r()*l.length)]}
 var NOM=["Ana","Luis","María","Carlos","Rosa","Jorge","Lucía","Miguel","Karen","Diego","Paola","José","Milagros","Kevin","Fiorella","Renzo","Yessica","Anthony","Claudia","Percy","Greysi","Edwin","Lizbeth","Franco","Daniela","Wilmer","Nataly","César","Jhoana","Álex"];
 var APE=["Vásquez","Tello","Rojas","Chávez","Ríos","Flores","Pinedo","Mendoza","Saavedra","García","Torres","Díaz","Vela","Reátegui","Culqui","Fernández","Ramírez","Silva","Cachique","Del Águila","Torrejón","Panduro","Huamán","Ruiz"];
 var s={v:1,dia:hoy(),planes:[{id:"q",nombre:"Quincena",dias:15,meses:0,precio:40},{id:"m",nombre:"1 mes",dias:30,meses:1,precio:70},{id:"t",nombre:"3 meses",dias:90,meses:3,precio:180}],
  socios:[],pagos:[],asist:[],ventas:[],avisos:{},
  prods:[{id:"p1",n:"Agua 625 ml",p:2,s:48,min:12,i:"agua"},{id:"p2",n:"Agua 2.5 litros",p:5,s:10,min:6,i:"agua"},{id:"p3",n:"Bebida rehidratante",p:3.5,s:24,min:8,i:"agua"},{id:"p4",n:"Proteína (1 scoop)",p:6,s:60,min:15,i:"bote"},{id:"p5",n:"Proteína 1 kg",p:130,s:5,min:3,i:"bote"},{id:"p6",n:"Creatina 300 g",p:85,s:2,min:3,i:"bote"},{id:"p7",n:"Pre-entreno (dosis)",p:5,s:30,min:10,i:"rayo"},{id:"p8",n:"Barra de proteína",p:8,s:18,min:6,i:"barra"}],meta:{}};
 var usados={},h=s.dia;
 for(var i=0;i<105;i++){
  var n;do{n=de(NOM)+" "+de(APE)+" "+de(APE)}while(usados[n]);usados[n]=1;
  var x=r(),pl=x<.18?"q":x<.84?"m":"t",dur=pl==="q"?15:pl==="m"?30:91;
  var y=r(),resta=y<.12?-1-Math.floor(r()*18):y<.23?Math.floor(r()*4):4+Math.floor(r()*(dur-4));
  var vence=mas(h,resta),desde=mas(vence,-dur);
  var so={id:"s"+(i+1),n:n,doc:"EJ"+("000"+(i+1)).slice(-3),tel:"9•• ••• "+("00"+Math.floor(r()*1000)).slice(-3),plan:pl,vence:vence,alta:mas(desde,-Math.floor(r()*200))};
  s.socios.push(so);
  if(desde<=h)s.pagos.push({f:desde,h:"0"+(6+Math.floor(r()*4))+":"+("0"+Math.floor(r()*60)).slice(-2),s:so.id,plan:pl,monto:s.planes.filter(function(p){return p.id===pl})[0].precio,m:r()<.6?"Yape":"Efectivo",hasta:vence});
 }
 s.pagos.sort(function(a,b){return a.f<b.f?-1:1});
 /* tres renovaciones de hoy */
 [["06:08","Yape"],["07:21","Efectivo"],["08:47","Yape"]].forEach(function(x,i){if(x[0]>hora())return;var a=s.socios.filter(function(q){return q.plan==="m"&&q.vence>h})[i*5+2];if(!a)return;var d=fch(h);d.setMonth(d.getMonth()+1);a.vence=iso(d);s.pagos=s.pagos.filter(function(p){return p.s!==a.id});s.pagos.push({f:h,h:x[0],s:a.id,plan:"m",monto:70,m:x[1],hasta:a.vence})});
 /* hoy: algunos ingresos y ventas */
 var activos=s.socios.filter(function(a){return a.vence>=h});
 ["06:05","06:12","06:31","07:02","07:18","07:40","08:05","08:22","09:10","10:03"].forEach(function(hh,i){var a=activos[(i*7)%activos.length];if(hh<=hora())s.asist.push({f:h,h:hh,s:a.id})});
 [["06:40","p1",2,"Efectivo"],["07:10","p4",1,"Yape"],["08:15","p1",1,"Efectivo"],["09:00","p6",1,"Yape"]].forEach(function(v){if(v[0]<=hora()){var p=s.prods.filter(function(q){return q.id===v[1]})[0];s.ventas.push({f:h,h:v[0],items:[{id:p.id,n:p.n,c:v[2],p:p.p}],total:p.p*v[2],m:v[3]})}});
 /* meses anteriores, solo para el resumen */
 s.meta.hist=[[5650,820],[6120,910],[5980,1040],[6540,980],[6890,1210]];
 return s;
}
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch(e){}}
function cargar(){try{var x=JSON.parse(localStorage.getItem(CLAVE));if(x&&x.v===1&&x.dia===hoy())return x}catch(e){}return semilla()}

function plan(id){return S.planes.filter(function(p){return p.id===id})[0]||S.planes[1]}
function socio(id){return S.socios.filter(function(a){return a.id===id})[0]}
function resta(a){return Math.round((fch(a.vence)-fch(hoy()))/DIA)}
function estado(a){var d=resta(a);return d<0?"mal":d<=3?"av":"ok"}
function cuenta(e){return S.socios.filter(function(a){return estado(a)===e}).length}
function porCobrar(){return S.socios.filter(function(a){return estado(a)!=="ok"}).sort(function(a,b){return resta(a)-resta(b)})}
function suma(l,f){return l.reduce(function(t,x){return t+f(x)},0)}
function pagosDe(f){return S.pagos.filter(function(p){return p.f===f})}
function ventasDe(f){return S.ventas.filter(function(p){return p.f===f})}
function cajaHoy(m){var h=hoy();return suma(pagosDe(h).filter(function(p){return!m||p.m===m}),function(p){return p.monto})+suma(ventasDe(h).filter(function(p){return!m||p.m===m}),function(p){return p.total})}
function mesActual(){var m=hoy().slice(0,7);return{mem:suma(S.pagos.filter(function(p){return p.f.slice(0,7)===m}),function(p){return p.monto}),tie:suma(S.ventas.filter(function(p){return p.f.slice(0,7)===m}),function(p){return p.total})}}

/* ---------- pantallas ---------- */
var SEC=[["cobros","Cobros"],["socios","Socios"],["asist","Asistencia"],["ventas","Ventas"],["caja","Caja"],["ajustes","Ajustes"]];
var VISTA="cobros",FIL="todos",BUS="",CAR={},METODO="Yape",SEM=null,PG={},COLA=null,PREV=null;
function etiqueta(a){var d=resta(a),e=estado(a);var t=d<0?"Venció hace "+(-d)+(d===-1?" día":" días"):d===0?"Vence hoy":d<=3?"Vence en "+d+(d===1?" día":" días"):"Al día";return'<span class="est '+e+'">'+t+'</span>'}
function nav(){var n=porCobrar().length;$("#nav").innerHTML=SEC.map(function(s){return'<button type="button" data-ir="'+s[0]+'"'+(VISTA===s[0]?' aria-current="page"':"")+'><span>'+s[1]+'</span>'+(s[0]==="cobros"&&n?'<span class="n">'+n+'</span>':"")+'</button>'}).join("")}
function ir(v){VISTA=v;FIL="todos";BUS="";pintar();window.scrollTo(0,0)}
function pintar(){nav();$("#main").innerHTML=V[VISTA]();if(VISTA==="asist"&&innerWidth>760)$("#qa").focus({preventScroll:true})}
function cab(t,p,a){return'<header class="cab"><div><h1>'+t+'</h1><p>'+p+'</p></div><div class="acc">'+(a||"")+'</div></header>'}
function tabs(l){return'<div class="tabs">'+l.map(function(x){return'<button type="button" data-fil="'+x[0]+'" aria-pressed="'+(FIL===x[0])+'">'+x[1]+'</button>'}).join("")+'</div>'}
function nombre(a){return'<button class="enlace" type="button" data-ficha="'+a.id+'">'+esc(a.n)+'</button>'}
function hoyLargo(){return new Date().toLocaleDateString("es-PE",{weekday:"long",day:"numeric",month:"long"}).replace(",","")}

var V={};
V.cobros=function(){
 var pc=porCobrar(),l=pc.filter(function(a){return FIL==="todos"||estado(a)===FIL}),deuda=suma(pc,function(a){return plan(a.plan).precio});
 return cab("Cobros","Hoy es "+hoyLargo()+". Estos son los socios que ya vencieron o vencen en los próximos 3 días.",'<button class="btn p" type="button" data-a="cola">Recordar uno por uno</button>')+
 '<div class="cifras"><div><span>Por cobrar</span><b>'+soles(deuda)+'</b><small>'+pc.length+' socios</small></div><div><span>Cobrado hoy</span><b>'+soles(cajaHoy())+'</b><small>Yape '+soles(cajaHoy("Yape"))+', efectivo '+soles(cajaHoy("Efectivo"))+'</small></div><div><span>Socios al día</span><b>'+cuenta("ok")+'</b><small>de '+S.socios.length+' registrados</small></div></div>'+
 '<div class="barra">'+tabs([["todos","Todos ("+pc.length+")"],["mal","Vencidos ("+cuenta("mal")+")"],["av","Por vencer ("+cuenta("av")+")"]])+'</div>'+
 '<div class="caja tabla"><table><thead><tr><th>Socio</th><th>Plan</th><th>Vence</th><th>Estado</th><th></th></tr></thead><tbody>'+(l.map(function(a){return'<tr><td>'+nombre(a)+(S.avisos[a.id]?'<small>Recordado el '+corta(S.avisos[a.id])+'</small>':"")+'</td><td>'+plan(a.plan).nombre+', '+soles(plan(a.plan).precio)+'</td><td>'+corta(a.vence)+'</td><td>'+etiqueta(a)+'</td><td class="d"><button class="btn" type="button" data-aviso="'+a.id+'">Recordar</button> <button class="btn" type="button" data-cobrar="'+a.id+'">Registrar pago</button></td></tr>'}).join("")||'<tr><td colspan="5" class="vacio">No hay cobros pendientes.</td></tr>')+'</tbody></table></div>';
};

function listaSocios(){var q=norm(BUS);return S.socios.filter(function(a){return(FIL==="todos"||estado(a)===FIL)&&(!q||norm(a.n+" "+a.doc+" "+a.tel).indexOf(q)>-1)}).sort(function(a,b){return a.n.localeCompare(b.n)})}
function filasSocios(){return(listaSocios().map(function(a){return'<tr><td>'+nombre(a)+'<small>'+esc(a.doc)+', cel. '+esc(a.tel)+'</small></td><td>'+plan(a.plan).nombre+'</td><td>'+corta(a.vence)+'</td><td>'+etiqueta(a)+'</td><td class="d"><button class="btn" type="button" data-cobrar="'+a.id+'">Registrar pago</button></td></tr>'}).join("")||'<tr><td colspan="5" class="vacio">Nadie coincide con la búsqueda.</td></tr>')}
V.socios=function(){return cab("Socios",S.socios.length+" socios registrados. Toque un nombre para ver sus pagos y asistencias.",'<button class="btn" type="button" data-a="importar">Importar desde Excel</button><button class="btn p" type="button" data-a="nuevo">Nuevo socio</button>')+
 '<div class="barra">'+tabs([["todos","Todos"],["ok","Al día"],["av","Por vencer"],["mal","Vencidos"]])+'<input type="search" id="qs" placeholder="Buscar socio" aria-label="Buscar socio" value="'+esc(BUS)+'"></div>'+
 '<div class="caja tabla"><table><thead><tr><th>Socio</th><th>Plan</th><th>Pagado hasta</th><th>Estado</th><th></th></tr></thead><tbody id="tsoc">'+filasSocios()+'</tbody></table></div>'};

function resultado(){
 if(!SEM)return'<div class="resultado"><b>Esperando al socio</b>Aquí aparece si puede ingresar.</div>';
 var a=socio(SEM.id),e=estado(a),d=resta(a);
 var t=e==="ok"?"Puede ingresar":e==="av"?(d===0?"Puede ingresar. Su plan vence hoy":"Puede ingresar. Vence en "+d+(d===1?" día":" días")):"Plan vencido hace "+(-d)+(d===-1?" día":" días");
 return'<div class="resultado '+e+'" aria-live="assertive"><b>'+t+'</b>'+esc(a.n)+', plan '+plan(a.plan).nombre.toLowerCase()+' hasta el '+corta(a.vence)+'.'+(SEM.rep?" Ya había marcado hoy.":"")+(e!=="ok"?'<br><button class="btn p" type="button" data-cobrar="'+a.id+'">Registrar pago</button>':"")+'</div>'}
V.asist=function(){var l=S.asist.filter(function(x){return x.f===hoy()}).slice().reverse();
 return cab("Asistencia","Escriba el nombre del socio cuando llega y presione Enter.")+
 '<div class="dos"><div class="caja p"><div class="buscar"><input id="qa" placeholder="Nombre o código del socio" autocomplete="off" aria-label="Socio que ingresa"><div class="sug" id="sug" hidden></div></div>'+resultado()+'<p class="ayuda">Para probar: <button class="enlace" type="button" data-prueba="ok">un socio al día</button> o <button class="enlace" type="button" data-prueba="mal">un socio vencido</button>.</p></div>'+
 '<div class="caja"><h2>Ingresos de hoy: '+l.length+'</h2><div class="tabla" style="max-height:430px;overflow:auto"><table><tbody>'+(l.map(function(x){var a=socio(x.s);return a?'<tr><td>'+nombre(a)+'</td><td>'+x.h+'</td></tr>':""}).join("")||'<tr><td class="vacio">Todavía no ingresó nadie.</td></tr>')+'</tbody></table></div></div></div>'};
function marcar(id){var h=hoy(),rep=S.asist.some(function(x){return x.f===h&&x.s===id});if(!rep&&estado(socio(id))!=="mal"){S.asist.push({f:h,h:hora(),s:id});guardar()}SEM={id:id,rep:rep};pintar()}
function sugerir(q){var s=$("#sug");q=norm(q.trim());if(!q){s.hidden=true;return}
 var l=S.socios.filter(function(a){return norm(a.n+" "+a.doc).indexOf(q)>-1}).slice(0,6);
 s.innerHTML=l.map(function(a,i){return'<button type="button" data-marcar="'+a.id+'" class="'+(i===0?"s":"")+'"><span>'+esc(a.n)+'</span>'+etiqueta(a)+'</button>'}).join("")||'<button type="button" disabled>No está registrado</button>';s.hidden=false}

function prod(id){return S.prods.filter(function(x){return x.id===id})[0]}
V.ventas=function(){var items=Object.keys(CAR),tot=suma(items,function(k){return prod(k).p*CAR[k]});
 return cab("Ventas","Agua y suplementos. El stock baja solo con cada venta.",'<button class="btn" type="button" data-a="producto">Nuevo producto</button>')+
 '<div class="dos"><div class="caja tabla"><table><thead><tr><th>Producto</th><th class="d">Precio</th><th class="d">Stock</th><th></th></tr></thead><tbody>'+S.prods.map(function(p){var q=p.s-(CAR[p.id]||0);return'<tr><td>'+esc(p.n)+'</td><td class="d"><span class="m">Precio </span>'+soles(p.p)+'</td><td class="d"><span class="m">Stock </span>'+(q<=p.min?'<span class="est mal">'+q+'</span>':q)+'</td><td class="d">'+(p.s<=p.min?'<button class="btn" type="button" data-reponer="'+p.id+'">Reponer 12</button> ':"")+'<button class="btn" type="button" data-add="'+p.id+'"'+(q<=0?" disabled":"")+'>Agregar</button></td></tr>'}).join("")+'</tbody></table></div>'+
 '<div class="caja p"><h2>Venta actual</h2>'+(items.length?items.map(function(k){var p=prod(k);return'<div class="linea"><span>'+esc(p.n)+'</span><span class="cant"><button type="button" data-menos="'+k+'" aria-label="Quitar uno">−</button>'+CAR[k]+'<button type="button" data-add="'+k+'" aria-label="Agregar uno"'+(CAR[k]>=p.s?" disabled":"")+'>+</button></span></div>'}).join(""):'<p class="sub">Agregue productos de la lista.</p>')+
 '<div class="total"><span>Total</span><b>'+soles(tot)+'</b></div><div class="opc">'+["Yape","Efectivo"].map(function(m){return'<button type="button" data-m="'+m+'" aria-pressed="'+(METODO===m)+'">'+m+'</button>'}).join("")+'</div><button class="btn p g" style="width:100%;margin-top:10px" type="button" data-a="vender"'+(items.length?"":" disabled")+'>Registrar venta</button></div></div>'};
function vender(){var it=Object.keys(CAR).map(function(k){var p=prod(k);p.s-=CAR[k];return{id:k,n:p.n,c:CAR[k],p:p.p}});var t=suma(it,function(x){return x.c*x.p});S.ventas.push({f:hoy(),h:hora(),items:it,total:t,m:METODO});CAR={};guardar();pintar();toast("Venta registrada: "+soles(t)+" ("+METODO+")")}

function movimientos(){return pagosDe(hoy()).map(function(p){var a=socio(p.s);return{h:p.h,t:"Mensualidad de "+(a?a.n:""),m:p.m,v:p.monto}}).concat(ventasDe(hoy()).map(function(v){return{h:v.h,t:v.items.map(function(i){return i.c+" × "+i.n}).join(", "),m:v.m,v:v.total}})).sort(function(a,b){return a.h<b.h?1:-1})}
function meses(){var n=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],d=new Date(),a=mesActual(),l=S.meta.hist.concat([[a.mem,a.tie]]);
 return l.map(function(x,i){var mm=new Date(d.getFullYear(),d.getMonth()-(5-i),1).getMonth();return'<tr><td>'+n[mm]+(i===5?" (en curso)":"")+'</td><td class="d">'+soles(x[0])+'</td><td class="d">'+soles(x[1])+'</td><td class="d">'+soles(x[0]+x[1])+'</td></tr>'}).reverse().join("")}
V.caja=function(){var mov=movimientos();
 return cab("Caja","Lo que entró hoy y el resumen por mes.",'<button class="btn" type="button" data-a="csv">Descargar en Excel</button><button class="btn p" type="button" data-a="cierre">Ver cierre del día</button>')+
 '<div class="cifras"><div><span>Yape hoy</span><b>'+soles(cajaHoy("Yape"))+'</b></div><div><span>Efectivo hoy</span><b>'+soles(cajaHoy("Efectivo"))+'</b></div><div><span>Total de hoy</span><b>'+soles(cajaHoy())+'</b></div></div>'+
 '<div class="caja" style="margin-bottom:18px"><h2>Movimientos de hoy</h2><div class="tabla"><table><thead><tr><th>Concepto</th><th>Hora</th><th>Medio</th><th class="d">Monto</th></tr></thead><tbody>'+(mov.map(function(x){return'<tr><td>'+esc(x.t)+'</td><td>'+x.h+'</td><td>'+x.m+'</td><td class="d">'+soles(x.v)+'</td></tr>'}).join("")||'<tr><td colspan="4" class="vacio">Aún no hay cobros hoy.</td></tr>')+'</tbody></table></div></div>'+
 '<div class="caja"><h2>Por mes</h2><div class="tabla"><table><thead><tr><th>Mes</th><th class="d">Mensualidades</th><th class="d">Ventas</th><th class="d">Total</th></tr></thead><tbody>'+meses()+'</tbody></table></div></div>'};

V.ajustes=function(){return cab("Ajustes","Sus precios, su lista de socios y la copia de seguridad.")+
 '<div class="par"><form class="caja p" id="fplan"><h2>Precios de los planes</h2><p class="sub">Son de ejemplo. Escriba los suyos.</p>'+S.planes.map(function(p){return'<label class="f">'+p.nombre+' (S/)<input type="number" min="0" step="1" name="'+p.id+'" value="'+p.precio+'" required></label>'}).join("")+'<div class="pies"><button class="btn p" type="submit">Guardar precios</button></div></form>'+
 '<div class="caja p"><h2>Su lista en Excel</h2><p class="sub">Copie las celdas y péguelas. No hace falta escribir socio por socio.</p><div class="pies"><button class="btn p" type="button" data-a="importar">Importar desde Excel</button><button class="btn" type="button" data-a="csvsocios">Descargar socios</button></div><p class="ayuda">En esta demostración los cambios se guardan solo en este navegador. En su sistema quedan en una base de datos con respaldo y con usuario y contraseña.</p></div></div>'};

/* ---------- ventanas ---------- */
function mensaje(a){var d=resta(a),p=plan(a.plan);
 var que=d<0?"venció el "+corta(a.vence):d===0?"vence hoy":"vence el "+corta(a.vence);
 return"Hola "+a.n.split(" ")[0]+", le saluda Personal Fitness Gimnasio.\nSu plan de "+p.nombre.toLowerCase()+" "+que+". Para renovar son "+soles(p.precio)+".\nPuede pagar por Yape o en efectivo en el gimnasio. Si ya pagó, envíenos la captura. Gracias."}
function avisoModal(id,cola){var a=socio(id),m=mensaje(a);
 abrir('<h2>Recordatorio de pago</h2><p class="sub">'+esc(a.n)+', cel. '+a.tel+(cola?'. Socio '+(cola.i+1)+' de '+cola.l.length:"")+'</p><div class="mensaje">'+esc(m)+'</div><div class="pies"><a class="btn p" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(m)+'" data-enviado="'+a.id+'">Abrir en WhatsApp</a><button class="btn" type="button" data-cobrar="'+a.id+'">Registrar pago</button>'+(cola?'<button class="btn" type="button" data-a="siguiente">'+(cola.i+1<cola.l.length?"Siguiente":"Terminar")+'</button>':"")+'</div><p class="ayuda">Aquí los celulares están ocultos, por eso WhatsApp le pide elegir el contacto. En su sistema se abre directo el chat del socio.</p>')}
function ficha(id){var a=socio(id),pg=S.pagos.filter(function(p){return p.s===id}).slice().reverse(),as=S.asist.filter(function(p){return p.s===id}).slice().reverse();
 abrir('<h2>'+esc(a.n)+'</h2><p class="sub">'+esc(a.doc)+', cel. '+esc(a.tel)+'. Socio desde el '+corta(a.alta)+' '+a.alta.slice(0,4)+'.</p><p style="margin:12px 0">'+etiqueta(a)+'. Plan '+plan(a.plan).nombre.toLowerCase()+', pagado hasta el '+corta(a.vence)+'.</p>'+
 '<div class="caja tabla"><table><thead><tr><th>Pagos</th><th>Medio</th><th class="d">Monto</th></tr></thead><tbody>'+(pg.map(function(p){return'<tr><td>'+corta(p.f)+', '+plan(p.plan).nombre.toLowerCase()+'</td><td>'+p.m+'</td><td class="d">'+soles(p.monto)+'</td></tr>'}).join("")||'<tr><td colspan="3" class="vacio">Sin pagos registrados.</td></tr>')+'</tbody></table></div>'+
 '<p class="ayuda">Asistencias: '+(as.slice(0,8).map(function(x){return corta(x.f)+" a las "+x.h}).join(", ")||"ninguna registrada")+'.</p>'+
 '<div class="pies"><button class="btn p" type="button" data-cobrar="'+a.id+'">Registrar pago</button><button class="btn" type="button" data-aviso="'+a.id+'">Recordar</button><button class="btn" type="button" data-editar="'+a.id+'">Editar datos</button></div>',true)}
function formSocio(a){var n=!a;a=a||{n:"",doc:"",tel:"",plan:"m",vence:hoy()};
 abrir('<h2>'+(n?"Nuevo socio":"Editar datos")+'</h2><form id="fsoc" data-id="'+(a.id||"")+'"><label class="f">Nombre completo<input name="n" required value="'+esc(a.n)+'"></label><label class="f">DNI o código<input name="doc" value="'+esc(a.doc)+'"></label><label class="f">Celular<input name="tel" inputmode="tel" value="'+esc(a.tel)+'"></label><label class="f">Plan<select name="plan">'+S.planes.map(function(p){return'<option value="'+p.id+'"'+(p.id===a.plan?" selected":"")+'>'+p.nombre+', '+soles(p.precio)+'</option>'}).join("")+'</select></label><label class="f">Pagado hasta<input type="date" name="vence" required value="'+a.vence+'"></label><div class="pies"><button class="btn p" type="submit">Guardar socio</button></div></form>')}
function cobrar(id){PG={id:id,plan:socio(id).plan,m:"Yape"};pagoModal()}
function nuevaFecha(a,pl){return masPlan(a.vence>=hoy()?a.vence:hoy(),pl)}
function pagoModal(){var a=socio(PG.id),h=nuevaFecha(a,PG.plan);
 abrir('<h2>Registrar pago</h2><p class="sub">'+esc(a.n)+'</p><p class="f">Plan</p><div class="opc">'+S.planes.map(function(p){return'<button type="button" data-pplan="'+p.id+'" aria-pressed="'+(PG.plan===p.id)+'">'+p.nombre+'<small>'+soles(p.precio)+'</small></button>'}).join("")+'</div><p class="f">Pagó con</p><div class="opc">'+["Yape","Efectivo"].map(function(m){return'<button type="button" data-m="'+m+'" data-pm="1" aria-pressed="'+(PG.m===m)+'">'+m+'</button>'}).join("")+'</div><p style="margin-top:14px">Quedará pagado hasta el <b>'+corta(h)+' '+h.slice(0,4)+'</b>.</p><div class="pies"><button class="btn p g" type="button" data-a="pagar">Registrar '+soles(plan(PG.plan).precio)+'</button></div>')}
function pagar(){var a=socio(PG.id),p=plan(PG.plan);a.vence=nuevaFecha(a,p.id);a.plan=p.id;delete S.avisos[a.id];
 var pago={f:hoy(),h:hora(),s:a.id,plan:p.id,monto:p.precio,m:PG.m,hasta:a.vence};S.pagos.push(pago);guardar();pintar();
 var n="PF-"+("0000"+S.pagos.length).slice(-5),hasta=corta(a.vence)+" "+a.vence.slice(0,4);
 var txt="Personal Fitness Gimnasio\nConstancia "+n+"\nSocio: "+a.n+"\nPlan: "+p.nombre+"\nPagó: "+soles(p.precio)+" ("+pago.m+")\nVigente hasta: "+hasta+"\nGracias.";
 abrir('<h2>Pago registrado</h2><div class="recibo"><b>Personal Fitness Gimnasio</b><br>Jr. Miguelina Ruiz 178, Moyobamba<dl><dt>Constancia</dt><dd>'+n+'</dd><dt>Socio</dt><dd>'+esc(a.n)+'</dd><dt>Plan</dt><dd>'+p.nombre+'</dd><dt>Pagó con</dt><dd>'+pago.m+'</dd><dt>Monto</dt><dd>'+soles(p.precio)+'</dd><dt>Vigente hasta</dt><dd>'+hasta+'</dd></dl></div><div class="pies"><a class="btn p" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt)+'">Enviar por WhatsApp</a>'+(COLA?'<button class="btn" type="button" data-a="siguiente">Seguir cobrando</button>':'<button class="btn" type="button" data-a="cerrar">Cerrar</button>')+'</div><p class="ayuda">Es una constancia interna, no reemplaza la boleta.</p>')}
function importar(){abrir('<h2>Importar desde Excel</h2><p class="sub">Columnas en este orden: Nombre, Celular, Plan, Pagado hasta.</p><label class="f">Pegue aquí sus celdas<textarea id="xls"></textarea></label><div class="pies"><button class="btn p" type="button" data-a="procesar">Importar</button><button class="btn" type="button" data-a="ejemplo">Pegar un ejemplo</button></div><p id="xmsg" role="status" class="ayuda">Fechas como 15/12/2026. Planes: quincena, mes o 3 meses.</p>',true)}
function leerFecha(s){var m=/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/.exec(s.trim());if(m){var y=+m[3];if(y<100)y+=2000;var d=new Date(y,+m[2]-1,+m[1]);return d.getDate()===+m[1]&&d.getMonth()===+m[2]-1?iso(d):""}return/^\d{4}-\d{2}-\d{2}$/.test(s.trim())?s.trim():""}
function procesar(){var n=0,mal=0;$("#xls").value.split(/\r?\n/).forEach(function(l){if(!l.trim())return;var c=l.split(/\t|;|,/).map(function(x){return x.trim()});if(/^nombre$/i.test(c[0]))return;var f=leerFecha(c[3]||"");if(!c[0]||!f){mal++;return}var p=norm(c[2]||"");var pl=p.indexOf("quin")>-1||p==="15 dias"?"q":p.indexOf("3")>-1||p.indexOf("tri")>-1?"t":"m";S.socios.push({id:"s"+Date.now()+"-"+n,n:c[0].slice(0,60),doc:"IMP"+(n+1),tel:(c[1]||"").slice(0,20),plan:pl,vence:f,alta:hoy()});n++});
 if(!n){$("#xmsg").textContent="No encontré filas válidas. Revise que la cuarta columna sea una fecha (día/mes/año).";return}
 guardar();cerrar();ir("socios");toast(n+" socios importados"+(mal?" · "+mal+" filas sin fecha válida":""))}
function descargar(nombre,filas){var t="﻿"+filas.map(function(f){return f.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return'"'+c.replace(/"/g,'""')+'"'}).join(";")}).join("\r\n");var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv;charset=utf-8"}));a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)}

function abrir(h,ancha){var m=$("#modal");if(!m.classList.contains("on"))PREV=document.activeElement;var j=$("#hoja");j.className="hoja"+(ancha?" ancha":"");j.innerHTML='<button class="x" type="button" data-a="cerrar" aria-label="Cerrar">✕</button>'+h;m.classList.add("on");var f=$("#hoja input,#hoja textarea")||$("#hoja .x");if(f)f.focus({preventScroll:true})}
function cerrar(){$("#modal").classList.remove("on");COLA=null;if(PREV&&PREV.isConnected)PREV.focus({preventScroll:true})}
function toast(t){var e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on")},3000)}
function siguiente(){if(!COLA){cerrar();return}COLA.i++;while(COLA.i<COLA.l.length&&estado(socio(COLA.l[COLA.i]))==="ok")COLA.i++;if(COLA.i>=COLA.l.length){cerrar();toast("Terminó la ronda de cobros");return}avisoModal(COLA.l[COLA.i],COLA)}

document.addEventListener("click",function(e){
 var el=e.target.closest("button,a");if(!el){if(e.target.id==="modal")cerrar();return}
 var d=el.dataset;
 if(d.enviado){S.avisos[d.enviado]=hoy();guardar();if(VISTA==="cobros")pintar();return}
 if(d.ir){ir(d.ir);return}
 if(d.fil){FIL=d.fil;pintar();return}
 if(d.cobrar){cobrar(d.cobrar);return}
 if(d.aviso){avisoModal(d.aviso);return}
 if(d.ficha){ficha(d.ficha);return}
 if(d.editar){formSocio(socio(d.editar));return}
 if(d.pplan){PG.plan=d.pplan;pagoModal();return}
 if(d.pm){PG.m=d.m;pagoModal();return}
 if(d.m){METODO=d.m;pintar();return}
 if(d.marcar){marcar(d.marcar);return}
 if(d.prueba){var l=S.socios.filter(function(a){return estado(a)===d.prueba});if(l.length)marcar(l[Math.floor(Math.random()*l.length)].id);else toast("No hay socios en ese estado");return}
 if(d.add){CAR[d.add]=(CAR[d.add]||0)+1;pintar();return}
 if(d.menos){if(--CAR[d.menos]<=0)delete CAR[d.menos];pintar();return}
 if(d.reponer){var p=S.prods.filter(function(x){return x.id===d.reponer})[0];p.s+=12;guardar();pintar();toast("Se agregaron 12 de "+p.n);return}
 var a=d.a;if(!a)return;
 if(a==="reiniciar"){S=semilla();CAR={};SEM=null;guardar();ir("cobros");toast("Datos de ejemplo restaurados");return}
 if(a==="cerrar"){cerrar();return}
 if(a==="pagar"){pagar();return}
 if(a==="cola"){var l=porCobrar().map(function(x){return x.id});if(!l.length){toast("No hay cobros pendientes");return}COLA={l:l,i:0};avisoModal(l[0],COLA);return}
 if(a==="siguiente"){siguiente();return}
 if(a==="nuevo"){formSocio();return}
 if(a==="importar"){importar();return}
 if(a==="ejemplo"){$("#xls").value="Nombre\tCelular\tPlan\tPagado hasta\nPrueba Uno Ejemplo\t9•• ••• 001\tMes\t"+mas(hoy(),20).split("-").reverse().join("/")+"\nPrueba Dos Ejemplo\t9•• ••• 002\tQuincena\t"+mas(hoy(),-2).split("-").reverse().join("/")+"\nPrueba Tres Ejemplo\t9•• ••• 003\t3 meses\t"+mas(hoy(),2).split("-").reverse().join("/");return}
 if(a==="procesar"){procesar();return}
 if(a==="vender"){vender();return}
 if(a==="producto"){abrir('<h2>Nuevo producto</h2><form id="fprod"><label class="f">Nombre<input name="n" required></label><label class="f">Precio (S/)<input type="number" name="p" min="0" step="0.1" required></label><label class="f">Stock<input type="number" name="s" min="0" required></label><div class="pies"><button class="btn p" type="submit">Guardar producto</button></div></form>');return}
 if(a==="csv"){descargar("caja-"+hoy()+".csv",[["Fecha","Hora","Concepto","Medio","Monto"]].concat(pagosDe(hoy()).map(function(p){var s=socio(p.s);return[p.f,p.h,"Mensualidad "+(s?s.n:""),p.m,p.monto]})).concat(ventasDe(hoy()).map(function(v){return[v.f,v.h,v.items.map(function(i){return i.c+" x "+i.n}).join(", "),v.m,v.total]})));return}
 if(a==="csvsocios"){descargar("socios-"+hoy()+".csv",[["Nombre","Celular","Plan","Pagado hasta"]].concat(S.socios.map(function(s){return[s.n,s.tel,plan(s.plan).nombre,s.vence.split("-").reverse().join("/")]})));return}
 if(a==="cierre"){var h=hoy();abrir('<h2>Cierre del día</h2><p class="sub">'+corta(h)+' '+h.slice(0,4)+'</p><div class="recibo"><dl><dt>Mensualidades ('+pagosDe(h).length+')</dt><dd>'+soles(suma(pagosDe(h),function(p){return p.monto}))+'</dd><dt>Ventas ('+ventasDe(h).length+')</dt><dd>'+soles(suma(ventasDe(h),function(p){return p.total}))+'</dd><dt>Recibido por Yape</dt><dd>'+soles(cajaHoy("Yape"))+'</dd><dt>Efectivo que debe haber en caja</dt><dd>'+soles(cajaHoy("Efectivo"))+'</dd><dt><b>Total del día</b></dt><dd><b>'+soles(cajaHoy())+'</b></dd></dl></div>');return}
});
document.addEventListener("input",function(e){if(e.target.id==="qs"){BUS=e.target.value;$("#tsoc").innerHTML=filasSocios()}if(e.target.id==="qa")sugerir(e.target.value)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("#modal").classList.contains("on"))cerrar();if(e.target.id==="qa"&&e.key==="Enter"){var b=$("#sug [data-marcar]");if(b)marcar(b.dataset.marcar)}});
document.addEventListener("submit",function(e){e.preventDefault();var f=e.target;function v(n){return f.elements[n].value.trim()}
 if(f.id==="fsoc"){if(!v("n"))return;var a=f.dataset.id?socio(f.dataset.id):null;if(!a){a={id:"s"+Date.now(),alta:hoy()};S.socios.push(a)}a.n=v("n");a.doc=v("doc")||"—";a.tel=v("tel")||"—";a.plan=v("plan");a.vence=v("vence");guardar();cerrar();pintar();toast("Socio guardado")}
 if(f.id==="fplan"){S.planes.forEach(function(p){p.precio=Math.max(0,+v(p.id)||0)});guardar();pintar();toast("Precios actualizados")}
 if(f.id==="fprod"){S.prods.push({id:"p"+Date.now(),n:v("n"),p:+v("p"),s:+v("s"),min:3,i:"bote"});guardar();cerrar();pintar();toast("Producto agregado")}
});
S=cargar();guardar();pintar();
})();
