(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var CLAVE="pfit-demo-v1",DIA=864e5;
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
 /* meses anteriores, solo para el gráfico */
 s.meta.hist=[[5650,820],[6120,910],[5980,1040],[6540,980],[6890,1210]];
 return s;
}
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch(e){}}
function cargar(){try{var x=JSON.parse(localStorage.getItem(CLAVE));if(x&&x.v===1&&x.dia===hoy())return x}catch(e){}return semilla()}

function plan(id){return S.planes.filter(function(p){return p.id===id})[0]||S.planes[1]}
function socio(id){return S.socios.filter(function(a){return a.id===id})[0]}
function resta(a){return Math.round((fch(a.vence)-fch(hoy()))/DIA)}
function estado(a){var d=resta(a);return d<0?"mal":d<=3?"av2":"ok"}
function etiqueta(a){var d=resta(a),e=estado(a);var t=d<0?"Vencido hace "+(-d)+(d===-1?" día":" días"):d===0?"Vence hoy":d<=3?"Vence en "+d+(d===1?" día":" días"):"Al día";return'<span class="est '+e+'">'+t+'</span>'}
function inicial(n){var p=n.split(" ");return(p[0][0]+(p[1]?p[1][0]:"")).toUpperCase()}
function cuenta(e){return S.socios.filter(function(a){return estado(a)===e}).length}
function porCobrar(){return S.socios.filter(function(a){return estado(a)!=="ok"}).sort(function(a,b){return resta(a)-resta(b)})}
function suma(l,f){return l.reduce(function(t,x){return t+f(x)},0)}
function pagosDe(f){return S.pagos.filter(function(p){return p.f===f})}
function ventasDe(f){return S.ventas.filter(function(p){return p.f===f})}
function cajaHoy(m){var h=hoy();return suma(pagosDe(h).filter(function(p){return!m||p.m===m}),function(p){return p.monto})+suma(ventasDe(h).filter(function(p){return!m||p.m===m}),function(p){return p.total})}
function mesActual(){var m=hoy().slice(0,7);return{mem:suma(S.pagos.filter(function(p){return p.f.slice(0,7)===m}),function(p){return p.monto}),tie:suma(S.ventas.filter(function(p){return p.f.slice(0,7)===m}),function(p){return p.total})}}

/* ---------- navegación ---------- */
function sv(p){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var IC={inicio:sv('<path d="M3 11 12 4l9 7M5 10v10h14V10"/>'),cobros:sv('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>'),socios:sv('<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.500 2.700-6 6-6s6 2.500 6 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14c2 .8 3 3 3 6"/>'),asist:sv('<path d="M4 12.500 9 17l11-11"/>'),tienda:sv('<path d="M5 8h14l-1.200 12H6.200zM9 8V6a3 3 0 0 1 6 0v2"/>'),caja:sv('<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'),ajustes:sv('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>'),
 agua:sv('<path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3zM7 13h10"/>'),bote:sv('<path d="M7 4h10v3H7zM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zM6 12h12M6 17h12"/>'),rayo:sv('<path d="M13 3 5 14h6l-1 7 9-12h-6z"/>'),barra:sv('<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 8v8M13 8v8"/>')};
var SEC=[["inicio","Panel del día"],["cobros","Cobros"],["socios","Socios"],["asist","Asistencia"],["tienda","Tienda"],["caja","Caja y reportes"],["ajustes","Planes y datos"]];
var VISTA="inicio",FIL="todos",BUS="",CAR={},METODO="Yape",ULT=null;
function nav(){var n=porCobrar().length;$("#nav").innerHTML=SEC.map(function(s){return'<button type="button" data-ir="'+s[0]+'"'+(VISTA===s[0]?' aria-current="page"':"")+'>'+IC[s[0]]+'<span>'+s[1]+'</span>'+(s[0]==="cobros"&&n?'<span class="n">'+n+'</span>':"")+'</button>'}).join("")}
function ir(v,f){VISTA=v;if(f!=null){FIL=f;BUS=""}pintar();window.scrollTo(0,0);var b=$('nav [aria-current]');if(b&&innerWidth<760)b.scrollIntoView({inline:"center",block:"nearest"})}
function pintar(){nav();$("#main").innerHTML=V[VISTA]();if(VISTA==="inicio")setTimeout(animar,60);if(VISTA==="asist"){var i=$("#qa");if(i&&innerWidth>760)i.focus({preventScroll:true})}}
function cab(t,p,a){return'<header class="cab"><div><h2>'+t+'</h2><p>'+p+'</p></div><div class="acc">'+(a||"")+'</div></header>'}
function persona(a,extra){return'<div class="q"><b>'+esc(a.n)+'</b><small>'+extra+'</small></div>'}
function av(a){return'<span class="av" aria-hidden="true">'+esc(inicial(a.n))+'</span>'}

function animar(){
 $$("[data-num]").forEach(function(e){var fin=+e.dataset.num,pre=e.dataset.pre||"",t0=null;if(matchMedia("(prefers-reduced-motion:reduce)").matches){e.textContent=pre+fin.toLocaleString("es-PE");return}
  function paso(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/900);e.textContent=pre+Math.round(fin*(1-Math.pow(1-k,3))).toLocaleString("es-PE");if(k<1&&e.isConnected)requestAnimationFrame(paso);else e.textContent=pre+fin.toLocaleString("es-PE")}requestAnimationFrame(paso)});
 $$(".dona circle[data-d]").forEach(function(c){c.style.strokeDasharray=c.dataset.d});
}
function dona(){var tot=S.socios.length,C=2*Math.PI*70,ac=0,col={ok:"#2fd27a",av2:"#ffb020",mal:"#ff5a5f"};
 var arcs=["ok","av2","mal"].map(function(e){var n=cuenta(e),l=tot?n/tot*C:0,o=-ac;ac+=l;return'<circle cx="90" cy="90" r="70" stroke="'+col[e]+'" stroke-dasharray="0 '+C+'" data-d="'+Math.max(0,l-2)+' '+C+'" stroke-dashoffset="'+o+'" transform="rotate(-90 90 90)"/>'}).join("");
 return'<svg class="dona" viewBox="0 0 180 180" role="img" aria-label="Estado de los socios">'+arcs+'<text x="90" y="96">'+tot+'</text><text x="90" y="116">SOCIOS</text></svg>'}
function barras(){var m=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],d=new Date(),a=mesActual(),l=S.meta.hist.concat([[a.mem,a.tie]]);var max=Math.max.apply(null,l.map(function(x){return x[0]+x[1]}))||1;
 return'<div class="barras">'+l.map(function(x,i){var mm=new Date(d.getFullYear(),d.getMonth()-(5-i),1).getMonth(),t=x[0]+x[1];return'<div><em>'+(t>=1000?(t/1000).toFixed(1)+"k":Math.round(t))+'</em><div class="b"><i style="height:'+(x[0]/max*100)+'%"></i><i style="height:'+(x[1]/max*100)+'%"></i></div><small>'+m[mm]+(i===5?" (va)":"")+'</small></div>'}).join("")+'</div><div class="leyline"><span><i style="background:#f5b82e"></i>Mensualidades</span><span><i style="background:#2f86ff"></i>Agua y suplementos</span></div>'}

var V={};
V.inicio=function(){
 var pc=porCobrar(),deuda=suma(pc,function(a){return plan(a.plan).precio}),asis=S.asist.filter(function(x){return x.f===hoy()});
 var bajos=S.prods.filter(function(p){return p.s<=p.min});
 return cab("Panel del día",new Date().toLocaleDateString("es-PE",{weekday:"long",day:"numeric",month:"long"})+" · datos de ejemplo",'<button class="btn oro" type="button" data-a="cola">Cobrar pendientes</button><button class="btn" type="button" data-ir="asist">Marcar asistencia</button>')+
 '<div class="kpis">'+
 '<button class="kpi" type="button" style="--i:0;--c:#ff5a5f" data-ir="cobros"><span>Por cobrar</span><b data-num="'+deuda+'" data-pre="S/ ">S/ 0</b><small>'+pc.length+' socios vencidos o por vencer</small></button>'+
 '<button class="kpi" type="button" style="--i:1;--c:#f5b82e" data-ir="caja"><span>Cobrado hoy</span><b data-num="'+Math.round(cajaHoy())+'" data-pre="S/ ">S/ 0</b><small>Yape '+soles(cajaHoy("Yape"))+' · Efectivo '+soles(cajaHoy("Efectivo"))+'</small></button>'+
 '<button class="kpi" type="button" style="--i:2;--c:#2f86ff" data-ir="asist"><span>Asistieron hoy</span><b data-num="'+asis.length+'">0</b><small>Último ingreso: '+(asis.length?asis[asis.length-1].h:"—")+'</small></button>'+
 '<button class="kpi" type="button" style="--i:3;--c:#2fd27a" data-ir="socios" data-f="ok"><span>Socios al día</span><b data-num="'+cuenta("ok")+'">0</b><small>de '+S.socios.length+' socios registrados</small></button></div>'+
 '<div class="g2"><section class="card"><h3>Cobrar primero <small>los más urgentes</small></h3>'+(pc.slice(0,6).map(function(a){return'<div class="fila">'+av(a)+persona(a,plan(a.plan).nombre+" · "+soles(plan(a.plan).precio)+" · vence "+corta(a.vence))+etiqueta(a)+'<button class="btn sm wa" type="button" data-aviso="'+a.id+'">Avisar</button><button class="btn sm oro" type="button" data-cobrar="'+a.id+'">Cobrar</button></div>'}).join("")||'<p class="vacio">Todos están al día.</p>')+'<p style="margin-top:12px"><button class="enlace" type="button" data-ir="cobros">Ver los '+pc.length+' →</button></p></section>'+
 '<section class="card"><h3>Estado de sus socios</h3><div class="pulso">'+dona()+'<div class="ley">'+[["ok","Al día","#2fd27a"],["av2","Por vencer","#ffb020"],["mal","Vencidos","#ff5a5f"]].map(function(x){return'<button type="button" data-ir="socios" data-f="'+x[0]+'"><i style="background:'+x[2]+'"></i>'+x[1]+'<b>'+cuenta(x[0])+'</b></button>'}).join("")+'</div></div></section></div>'+
 '<div class="g2"><section class="card"><h3>Ingresos de 6 meses <small>ejemplo</small></h3>'+barras()+'</section><section class="card"><h3>Por reponer</h3>'+(bajos.map(function(p){return'<div class="fila">'+IC[p.i].replace("<svg",'<svg width="30" height="30"')+'<div class="q"><b>'+p.n+'</b><small>Quedan '+p.s+'</small></div><button class="btn sm" type="button" data-reponer="'+p.id+'">Reponer</button></div>'}).join("")||'<p class="vacio">Stock suficiente.</p>')+'</section></div>';
};

function mensaje(a){var d=resta(a),p=plan(a.plan),pri=a.n.split(" ")[0];
 var que=d<0?"venció el "+corta(a.vence):d===0?"vence hoy":"vence el "+corta(a.vence);
 return"Hola "+pri+", le saluda Personal Fitness Gimnasio 💪\nSu plan "+p.nombre.toLowerCase()+" "+que+". El monto para renovar es "+soles(p.precio)+".\nPuede pagar por Yape o en efectivo en el gimnasio. Si ya pagó, envíenos la captura. ¡Le esperamos!"}
function avisoModal(id,cola){var a=socio(id),m=mensaje(a);
 abrir('<h3>Aviso de cobro</h3><p style="color:var(--mut)">'+esc(a.n)+' · '+a.tel+(cola?' · '+(cola.i+1)+' de '+cola.l.length:"")+'</p><div class="burbuja">'+esc(m)+'</div><div class="pies"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(m)+'" data-enviado="'+a.id+'">Abrir en WhatsApp</a><button class="btn oro" type="button" data-cobrar="'+a.id+'">Registrar pago</button>'+(cola?'<button class="btn" type="button" data-a="siguiente">'+(cola.i+1<cola.l.length?"Siguiente →":"Terminar")+'</button>':"")+'</div><p class="aviso">En la demo los teléfonos están ocultos y WhatsApp le deja elegir el contacto. En su sistema, el chat del socio se abre directo.</p>')}
var COLA=null;
V.cobros=function(){
 var pc=porCobrar(),l=pc.filter(function(a){return FIL!=="mal"&&FIL!=="av2"?true:estado(a)===FIL});
 return cab("Cobros",pc.length+" socios por cobrar · "+soles(suma(pc,function(a){return plan(a.plan).precio})),'<button class="btn wa" type="button" data-a="cola">Avisar uno por uno</button>')+
 '<div class="filtros">'+[["todos","Todos "+pc.length],["mal","Vencidos "+cuenta("mal")],["av2","Por vencer "+cuenta("av2")]].map(function(x){return'<button class="chip" type="button" data-fil="'+x[0]+'" aria-pressed="'+((FIL==="mal"||FIL==="av2"?FIL:"todos")===x[0])+'">'+x[1]+'</button>'}).join("")+'</div>'+
 '<div class="tabla"><table><thead><tr><th>Socio</th><th>Plan</th><th>Vence</th><th>Estado</th><th></th></tr></thead><tbody>'+(l.map(function(a){return'<tr><td><div class="q">'+av(a)+'<div><b>'+esc(a.n)+'</b>'+(S.avisos[a.id]?'<br><small style="color:var(--mut)">Avisado '+corta(S.avisos[a.id])+'</small>':"")+'</div></div></td><td>'+plan(a.plan).nombre+' · '+soles(plan(a.plan).precio)+'</td><td>'+corta(a.vence)+'</td><td>'+etiqueta(a)+'</td><td class="d"><button class="btn sm wa" type="button" data-aviso="'+a.id+'">Avisar</button> <button class="btn sm oro" type="button" data-cobrar="'+a.id+'">Cobrar</button></td></tr>'}).join("")||'<tr><td colspan="5" class="vacio">No hay pendientes aquí.</td></tr>')+'</tbody></table></div>'+
 '<p class="aviso">El sistema arma la lista cada día según la fecha de pago de cada socio. El aviso sale con un clic; el envío automático por la API de WhatsApp se puede añadir como una segunda etapa.</p>';
};

function listaSocios(){var q=norm(BUS);return S.socios.filter(function(a){return(FIL==="todos"||estado(a)===FIL)&&(!q||norm(a.n+" "+a.doc+" "+a.tel).indexOf(q)>-1)}).sort(function(a,b){return a.n.localeCompare(b.n)})}
function filasSocios(){var l=listaSocios();return(l.map(function(a){return'<tr><td><div class="q">'+av(a)+'<div><b>'+esc(a.n)+'</b><br><small style="color:var(--mut)">'+esc(a.doc)+' · '+esc(a.tel)+'</small></div></div></td><td>'+plan(a.plan).nombre+'</td><td>'+corta(a.vence)+'</td><td>'+etiqueta(a)+'</td><td class="d"><button class="btn sm" type="button" data-ficha="'+a.id+'">Ficha</button> <button class="btn sm oro" type="button" data-cobrar="'+a.id+'">Cobrar</button></td></tr>'}).join("")||'<tr><td colspan="5" class="vacio">Sin resultados.</td></tr>')}
V.socios=function(){return cab("Socios",S.socios.length+" socios registrados (ejemplo)",'<button class="btn" type="button" data-a="importar">Traer mi Excel</button><button class="btn oro" type="button" data-a="nuevo">+ Nuevo socio</button>')+
 '<div class="filtros">'+[["todos","Todos"],["ok","Al día"],["av2","Por vencer"],["mal","Vencidos"]].map(function(x){return'<button class="chip" type="button" data-fil="'+x[0]+'" aria-pressed="'+(FIL===x[0])+'">'+x[1]+'</button>'}).join("")+'<input type="search" id="qs" placeholder="Buscar por nombre o código" aria-label="Buscar socio" value="'+esc(BUS)+'"></div>'+
 '<div class="tabla"><table><thead><tr><th>Socio</th><th>Plan</th><th>Vence</th><th>Estado</th><th></th></tr></thead><tbody id="tsoc">'+filasSocios()+'</tbody></table></div>'};

function ficha(id){var a=socio(id),pg=S.pagos.filter(function(p){return p.s===id}).slice().reverse(),as=S.asist.filter(function(p){return p.s===id}).slice().reverse();
 abrir('<h3>'+esc(a.n)+'</h3><p style="color:var(--mut)">'+esc(a.doc)+' · '+esc(a.tel)+' · socio desde '+corta(a.alta)+' '+a.alta.slice(0,4)+'</p><p style="margin-top:10px">'+etiqueta(a)+' &nbsp;Plan '+plan(a.plan).nombre+' · vence '+corta(a.vence)+'</p>'+
 '<h3 style="font-size:1.2rem;margin-top:18px">Pagos</h3>'+(pg.map(function(p){return'<div class="fila"><div class="q"><b>'+soles(p.monto)+' · '+plan(p.plan).nombre+'</b><small>'+corta(p.f)+' '+p.h+' · '+p.m+'</small></div><span style="color:var(--mut)">hasta '+corta(p.hasta)+'</span></div>'}).join("")||'<p class="vacio">Sin pagos registrados.</p>')+
 '<h3 style="font-size:1.2rem;margin-top:14px">Asistencias</h3><p style="color:var(--mut)">'+(as.slice(0,8).map(function(x){return corta(x.f)+" "+x.h}).join(" · ")||"Sin ingresos registrados.")+'</p>'+
 '<div class="pies"><button class="btn oro" type="button" data-cobrar="'+a.id+'">Cobrar</button><button class="btn wa" type="button" data-aviso="'+a.id+'">Avisar</button><button class="btn" type="button" data-editar="'+a.id+'">Editar</button></div>',true)}
function formSocio(a){var n=!a;a=a||{n:"",doc:"",tel:"",plan:"m",vence:hoy()};
 abrir('<h3>'+(n?"Nuevo socio":"Editar socio")+'</h3><form id="fsoc" data-id="'+(a.id||"")+'"><label class="f">Nombre completo<input name="n" required value="'+esc(a.n)+'"></label><div class="dos"><label class="f">DNI o código<input name="doc" value="'+esc(a.doc)+'"></label><label class="f">Celular<input name="tel" inputmode="tel" value="'+esc(a.tel)+'"></label></div><div class="dos"><label class="f">Plan<select name="plan">'+S.planes.map(function(p){return'<option value="'+p.id+'"'+(p.id===a.plan?" selected":"")+'>'+p.nombre+' · '+soles(p.precio)+'</option>'}).join("")+'</select></label><label class="f">Pagado hasta<input type="date" name="vence" required value="'+a.vence+'"></label></div><div class="pies"><button class="btn oro" type="submit">Guardar</button></div></form>')}

var PG={};
function cobrar(id){var a=socio(id);PG={id:id,plan:a.plan,m:"Yape"};pagoModal()}
function pagoModal(){var a=socio(PG.id),base=a.vence>=hoy()?a.vence:hoy(),hasta=masPlan(base,PG.plan);
 abrir('<h3>Registrar pago</h3><p style="color:var(--mut)">'+esc(a.n)+' · '+etiqueta(a)+'</p><div class="planes">'+S.planes.map(function(p){return'<button type="button" data-pplan="'+p.id+'" aria-pressed="'+(PG.plan===p.id)+'">'+p.nombre+'<b>'+soles(p.precio)+'</b></button>'}).join("")+'</div><div class="metodos" style="margin-top:10px">'+["Yape","Efectivo"].map(function(m){return'<button type="button" data-m="'+m+'" data-pm="1" aria-pressed="'+(PG.m===m)+'">'+m+'</button>'}).join("")+'</div><p style="margin-top:14px">Quedará pagado hasta el <b style="color:var(--oro2)">'+corta(hasta)+' '+hasta.slice(0,4)+'</b></p><div class="pies"><button class="btn oro xl" type="button" data-a="pagar">Cobrar '+soles(plan(PG.plan).precio)+'</button></div>')}
function pagar(){var a=socio(PG.id),p=plan(PG.plan),base=a.vence>=hoy()?a.vence:hoy();
 a.vence=masPlan(base,p.id);a.plan=p.id;delete S.avisos[a.id];
 var pago={f:hoy(),h:hora(),s:a.id,plan:p.id,monto:p.precio,m:PG.m,hasta:a.vence};S.pagos.push(pago);guardar();pintar();
 var n="PF-"+("0000"+S.pagos.length).slice(-5);
 var txt="Personal Fitness Gimnasio\nConstancia "+n+"\nSocio: "+a.n+"\nPlan: "+p.nombre+"\nPagó: "+soles(p.precio)+" ("+pago.m+")\nVigente hasta: "+corta(a.vence)+" "+a.vence.slice(0,4)+"\n¡Gracias! 💪";
 abrir('<h3>¡Pago registrado!</h3><div class="recibo"><img src="'+$(".marca img").src+'" alt=""><h4>Personal Fitness</h4><div>Jr. Miguelina Ruiz 178, Moyobamba</div><dl><dt>Constancia</dt><dd>'+n+'</dd><dt>Socio</dt><dd>'+esc(a.n)+'</dd><dt>Plan</dt><dd>'+p.nombre+'</dd><dt>Medio</dt><dd>'+pago.m+'</dd><dt>Monto</dt><dd>'+soles(p.precio)+'</dd><dt>Vigente hasta</dt><dd>'+corta(a.vence)+' '+a.vence.slice(0,4)+'</dd></dl><div style="height:38px"></div><span class="sello">PAGADO</span></div><div class="pies"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt)+'">Enviar constancia</a>'+(COLA?'<button class="btn" type="button" data-a="siguiente">Seguir cobrando →</button>':'<button class="btn" type="button" data-a="cerrar">Listo</button>')+'</div><p class="aviso">Constancia interna; no reemplaza una boleta electrónica.</p>');
 fiesta()}

/* asistencia */
var SEM=null;
V.asist=function(){var h=hoy(),l=S.asist.filter(function(x){return x.f===h}).slice().reverse();
 var por={};l.forEach(function(x){var k=+x.h.slice(0,2);por[k]=(por[k]||0)+1});var horas=[6,7,8,9,10,15,16,17,18,19,20],max=Math.max.apply(null,horas.map(function(k){return por[k]||0}).concat([1]));
 return cab("Asistencia","Escriba el nombre o código del socio y el sistema le dice si puede pasar.")+
 '<div class="recep"><section class="card puesto"><div class="buscar"><input id="qa" placeholder="Nombre o código…" autocomplete="off" aria-label="Buscar socio que ingresa"><div class="sug" id="sug" hidden></div></div>'+semaforo()+'<div class="acc"><button class="btn sm" type="button" data-prueba="ok">Probar: al día</button><button class="btn sm" type="button" data-prueba="av2">Probar: por vencer</button><button class="btn sm" type="button" data-prueba="mal">Probar: vencido</button></div></section>'+
 '<section class="card"><h3>Hoy <small>'+l.length+' ingresos</small></h3><div class="barras" style="height:110px;padding-top:0">'+horas.map(function(k){return'<div><div class="b"><i style="height:'+((por[k]||0)/max*100)+'%"></i></div><small>'+k+'</small></div>'}).join("")+'</div><div style="max-height:300px;overflow:auto;margin-top:12px">'+(l.map(function(x){var a=socio(x.s);return a?'<div class="fila">'+av(a)+persona(a,"Ingresó "+x.h)+etiqueta(a)+'</div>':""}).join("")||'<p class="vacio">Aún no hay ingresos hoy.</p>')+'</div></section></div>';
};
function semaforo(){
 if(!SEM)return'<div class="semaforo" aria-live="polite"><h3>Listo para recibir</h3><p>Verde: pase. Ámbar: recuérdele su pago. Rojo: toca cobrar.</p></div>';
 var a=socio(SEM.id),e=estado(a),d=resta(a);
 return'<div class="semaforo '+e+'" aria-live="assertive"><div class="luz">'+(e==="ok"?"✓":e==="av2"?"!":"✕")+'</div><h3>'+esc(a.n.split(" ").slice(0,2).join(" "))+'</h3><p><b>'+(e==="ok"?"Bienvenido. Plan al día.":e==="av2"?(d===0?"Su plan vence hoy.":"Su plan vence en "+d+(d===1?" día.":" días.")):"Plan vencido hace "+(-d)+(d===-1?" día.":" días."))+'</b></p><p>'+plan(a.plan).nombre+' · hasta '+corta(a.vence)+(SEM.rep?" · ya había marcado hoy":"")+'</p>'+(e!=="ok"?'<div class="acc"><button class="btn oro" type="button" data-cobrar="'+a.id+'">Cobrar '+soles(plan(a.plan).precio)+'</button></div>':"")+'</div>'}
function marcar(id){var h=hoy(),rep=S.asist.some(function(x){return x.f===h&&x.s===id}),a=socio(id);
 if(!rep&&estado(a)!=="mal"){S.asist.push({f:h,h:hora(),s:id});guardar()}
 SEM={id:id,rep:rep};pintar();pitido(estado(a))}
function pitido(e){try{var C=window.AudioContext||window.webkitAudioContext;ULT=ULT||new C();var o=ULT.createOscillator(),g=ULT.createGain();o.connect(g);g.connect(ULT.destination);o.frequency.value=e==="ok"?880:e==="av2"?560:220;g.gain.setValueAtTime(.07,ULT.currentTime);g.gain.exponentialRampToValueAtTime(.001,ULT.currentTime+(e==="mal"?.5:.22));o.start();o.stop(ULT.currentTime+.55)}catch(x){}}
function sugerir(q){var s=$("#sug");q=norm(q.trim());if(!q){s.hidden=true;return}
 var l=S.socios.filter(function(a){return norm(a.n+" "+a.doc).indexOf(q)>-1}).slice(0,6);
 s.innerHTML=l.map(function(a,i){return'<button type="button" data-marcar="'+a.id+'" class="'+(i===0?"s":"")+'"><span>'+esc(a.n)+'</span>'+etiqueta(a)+'</button>'}).join("")||'<button type="button" disabled>No está registrado</button>';s.hidden=false}

/* tienda */
function carTotal(){return Object.keys(CAR).reduce(function(t,k){var p=S.prods.filter(function(x){return x.id===k})[0];return t+p.p*CAR[k]},0)}
V.tienda=function(){
 var items=Object.keys(CAR);
 return cab("Tienda","Agua y suplementos: venta rápida y stock que se descuenta solo.",'<button class="btn" type="button" data-a="producto">+ Producto</button>')+
 '<div class="tienda"><div class="prods">'+S.prods.map(function(p){var q=p.s-(CAR[p.id]||0);return'<button class="prod" type="button" data-add="'+p.id+'"'+(q<=0?" disabled":"")+'>'+IC[p.i]+'<b>'+esc(p.n)+'</b><span class="p">'+soles(p.p)+'</span><small class="'+(q<=p.min?"poco":"")+'">'+(q<=0?"Agotado":"Quedan "+q)+'</small></button>'}).join("")+'</div>'+
 '<section class="card carro"><h3>Venta actual</h3>'+(items.length?items.map(function(k){var p=S.prods.filter(function(x){return x.id===k})[0];return'<div class="fila"><div class="q"><b>'+esc(p.n)+'</b><small>'+soles(p.p*CAR[k])+'</small></div><div class="cant"><button type="button" data-menos="'+k+'" aria-label="Quitar uno">−</button><b>'+CAR[k]+'</b><button type="button" data-add="'+k+'" aria-label="Añadir uno"'+(CAR[k]>=p.s?" disabled":"")+'>+</button></div></div>'}).join(""):'<p class="vacio">Toque un producto para agregarlo.</p>')+
 '<div class="total"><span>Total</span><b>'+soles(carTotal())+'</b></div><div class="metodos">'+["Yape","Efectivo"].map(function(m){return'<button type="button" data-m="'+m+'" aria-pressed="'+(METODO===m)+'">'+m+'</button>'}).join("")+'</div><button class="btn oro" style="width:100%;margin-top:10px" type="button" data-a="vender"'+(items.length?"":" disabled")+'>Registrar venta</button><p class="aviso">Precios y stock de ejemplo.</p></section></div>';
};
function vender(){var it=Object.keys(CAR).map(function(k){var p=S.prods.filter(function(x){return x.id===k})[0];p.s-=CAR[k];return{id:k,n:p.n,c:CAR[k],p:p.p}});var t=suma(it,function(x){return x.c*x.p});S.ventas.push({f:hoy(),h:hora(),items:it,total:t,m:METODO});CAR={};guardar();pintar();toast("Venta de "+soles(t)+" registrada ("+METODO+")")}

V.caja=function(){var h=hoy(),m=mesActual(),mov=pagosDe(h).map(function(p){var a=socio(p.s);return{h:p.h,t:"Mensualidad · "+(a?a.n:""),m:p.m,v:p.monto}}).concat(ventasDe(h).map(function(v){return{h:v.h,t:"Tienda · "+v.items.map(function(i){return i.c+" × "+i.n}).join(", "),m:v.m,v:v.total}})).sort(function(a,b){return a.h<b.h?1:-1});
 return cab("Caja y reportes","Cuánto entró hoy y cómo va el mes.",'<button class="btn" type="button" data-a="csv">Descargar para Excel</button><button class="btn" type="button" data-a="cierre">Cierre de caja</button>')+
 '<div class="kpis"><div class="kpi" style="--i:0;--c:#c061ff"><span>Yape hoy</span><b>'+soles(cajaHoy("Yape"))+'</b></div><div class="kpi" style="--i:1;--c:#2fd27a"><span>Efectivo hoy</span><b>'+soles(cajaHoy("Efectivo"))+'</b></div><div class="kpi" style="--i:2;--c:#f5b82e"><span>Mensualidades del mes</span><b>'+soles(m.mem)+'</b></div><div class="kpi" style="--i:3;--c:#2f86ff"><span>Tienda del mes</span><b>'+soles(m.tie)+'</b></div></div>'+
 '<div class="g2"><section class="card"><h3>Movimientos de hoy <small>'+mov.length+'</small></h3>'+(mov.map(function(x){return'<div class="fila"><span style="color:var(--mut)">'+x.h+'</span><div class="q"><b>'+esc(x.t)+'</b><small>'+x.m+'</small></div><b>'+soles(x.v)+'</b></div>'}).join("")||'<p class="vacio">Aún no hay cobros hoy.</p>')+'</section><section class="card"><h3>Seis meses <small>ejemplo</small></h3>'+barras()+'</section></div>';
};
V.ajustes=function(){return cab("Planes y datos","Cambie sus precios y traiga su lista actual.")+
 '<div class="g2 i" style="margin-top:0"><form class="card" id="fplan"><h3>Precios de los planes <small>de ejemplo: ponga los suyos</small></h3>'+S.planes.map(function(p){return'<label class="f">'+p.nombre+' (S/)<input type="number" min="0" step="1" name="'+p.id+'" value="'+p.precio+'" required></label>'}).join("")+'<div class="pies"><button class="btn oro" type="submit">Guardar precios</button></div></form>'+
 '<section class="card"><h3>Pase su Excel al sistema</h3><p style="color:var(--mut)">Copie sus celdas en Excel y péguelas: no tiene que escribir socio por socio.</p><div class="pies"><button class="btn oro" type="button" data-a="importar">Traer mi Excel</button></div><h3 style="margin-top:26px">Copia de seguridad</h3><p style="color:var(--mut)">Descargue la lista completa cuando quiera.</p><div class="pies"><button class="btn" type="button" data-a="csvsocios">Descargar socios</button></div><p class="aviso">En la demo todo queda guardado solo en este navegador. En su sistema, los datos quedan en una base de datos con respaldo y acceso con usuario.</p></section></div>'};

function importar(){abrir('<h3>Traer mi Excel</h3><p style="color:var(--mut)">Columnas en este orden: <b>Nombre, Celular, Plan, Pagado hasta</b>. Copie en Excel y pegue aquí.</p><label class="f">Celdas pegadas<textarea id="xls" placeholder="Nombre    Celular    Plan    Pagado hasta"></textarea></label><div class="pies"><button class="btn" type="button" data-a="ejemplo">Pegar un ejemplo</button><button class="btn oro" type="button" data-a="procesar">Importar</button></div><p id="xmsg" role="status" class="aviso">Acepta fechas como 15/12/2026 y planes: quincena, mes o 3 meses.</p>',true)}
function leerFecha(s){var m=/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/.exec(s.trim());if(m){var y=+m[3];if(y<100)y+=2000;var d=new Date(y,+m[2]-1,+m[1]);return d.getDate()===+m[1]&&d.getMonth()===+m[2]-1?iso(d):""}return/^\d{4}-\d{2}-\d{2}$/.test(s.trim())?s.trim():""}
function procesar(){var n=0,mal=0;$("#xls").value.split(/\r?\n/).forEach(function(l){if(!l.trim())return;var c=l.split(/\t|;|,/).map(function(x){return x.trim()});if(/^nombre$/i.test(c[0]))return;var f=leerFecha(c[3]||"");if(!c[0]||!f){mal++;return}var p=norm(c[2]||"");var pl=p.indexOf("quin")>-1||p==="15 dias"?"q":p.indexOf("3")>-1||p.indexOf("tri")>-1?"t":"m";S.socios.push({id:"s"+Date.now()+"-"+n,n:c[0].slice(0,60),doc:"IMP"+(n+1),tel:(c[1]||"").slice(0,20),plan:pl,vence:f,alta:hoy()});n++});
 if(!n){$("#xmsg").textContent="No encontré filas válidas. Revise que la cuarta columna sea una fecha (día/mes/año).";return}
 guardar();cerrar();FIL="todos";BUS="";ir("socios");toast(n+" socios importados"+(mal?" · "+mal+" filas sin fecha válida":""))}
function descargar(nombre,filas){var t="﻿"+filas.map(function(f){return f.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return'"'+c.replace(/"/g,'""')+'"'}).join(";")}).join("\r\n");var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv;charset=utf-8"}));a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)}

/* ventanas y efectos */
var PREV=null;
function abrir(h,ancha){var m=$("#modal");if(!m.classList.contains("on"))PREV=document.activeElement;var j=$("#hoja");j.className="hoja"+(ancha?" ancha":"");j.innerHTML='<button class="x" type="button" data-a="cerrar" aria-label="Cerrar">✕</button>'+h;m.classList.add("on");var f=$("#hoja input,#hoja textarea")||$("#hoja .x");if(f)f.focus({preventScroll:true})}
function cerrar(){$("#modal").classList.remove("on");COLA=null;if(PREV&&PREV.isConnected)PREV.focus({preventScroll:true})}
function toast(t){var e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on")},3000)}
function fiesta(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var c=$("#fiesta"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;var col=["#ffd873","#f5b82e","#2f86ff","#fff"],l=[];for(var i=0;i<110;i++)l.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*17,vy:-Math.random()*15-2,c:col[i%4],r:Math.random()*6+3,a:Math.random()*6});var n=0;cancelAnimationFrame(fiesta.r);(function f(){x.clearRect(0,0,c.width,c.height);l.forEach(function(p){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++n<90)fiesta.r=requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})()}
function siguiente(){if(!COLA){cerrar();return}COLA.i++;while(COLA.i<COLA.l.length&&estado(socio(COLA.l[COLA.i]))==="ok")COLA.i++;if(COLA.i>=COLA.l.length){cerrar();toast("Terminó la ronda de cobros");return}avisoModal(COLA.l[COLA.i],COLA)}

document.addEventListener("click",function(e){
 var el=e.target.closest("button,a");if(!el){if(e.target.id==="modal")cerrar();return}
 var d=el.dataset;
 if(d.enviado){S.avisos[d.enviado]=hoy();guardar();if(VISTA==="cobros")pintar();return}
 if(d.ir){if($("#modal").classList.contains("on"))cerrar();ir(d.ir,d.f||"todos");return}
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
 if(d.reponer){var p=S.prods.filter(function(x){return x.id===d.reponer})[0];p.s+=12;guardar();pintar();toast("+12 de "+p.n);return}
 var a=d.a;if(!a)return;
 if(a==="entrar"){$("#puerta").hidden=true;$("#app").hidden=false;ir("inicio");return}
 if(a==="salir"){$("#app").hidden=true;$("#puerta").hidden=false;window.scrollTo(0,0);return}
 if(a==="reiniciar"){S=semilla();CAR={};SEM=null;guardar();ir("inicio","todos");toast("Datos de ejemplo reiniciados");return}
 if(a==="cerrar"){cerrar();return}
 if(a==="pagar"){pagar();return}
 if(a==="cola"){var l=porCobrar().map(function(x){return x.id});if(!l.length){toast("No hay pendientes");return}COLA={l:l,i:0};avisoModal(l[0],COLA);return}
 if(a==="siguiente"){siguiente();return}
 if(a==="nuevo"){formSocio();return}
 if(a==="importar"){importar();return}
 if(a==="ejemplo"){$("#xls").value="Nombre\tCelular\tPlan\tPagado hasta\nPrueba Uno Ejemplo\t9•• ••• 001\tMes\t"+mas(hoy(),20).split("-").reverse().join("/")+"\nPrueba Dos Ejemplo\t9•• ••• 002\tQuincena\t"+mas(hoy(),-2).split("-").reverse().join("/")+"\nPrueba Tres Ejemplo\t9•• ••• 003\t3 meses\t"+mas(hoy(),2).split("-").reverse().join("/");return}
 if(a==="procesar"){procesar();return}
 if(a==="vender"){vender();return}
 if(a==="producto"){abrir('<h3>Nuevo producto</h3><form id="fprod"><label class="f">Nombre<input name="n" required></label><div class="dos"><label class="f">Precio (S/)<input type="number" name="p" min="0" step="0.1" required></label><label class="f">Stock<input type="number" name="s" min="0" required></label></div><div class="pies"><button class="btn oro" type="submit">Guardar</button></div></form>');return}
 if(a==="csv"){descargar("caja-"+hoy()+".csv",[["Fecha","Hora","Concepto","Medio","Monto"]].concat(pagosDe(hoy()).map(function(p){var s=socio(p.s);return[p.f,p.h,"Mensualidad "+(s?s.n:""),p.m,p.monto]})).concat(ventasDe(hoy()).map(function(v){return[v.f,v.h,v.items.map(function(i){return i.c+" x "+i.n}).join(", "),v.m,v.total]})));return}
 if(a==="csvsocios"){descargar("socios-"+hoy()+".csv",[["Nombre","Celular","Plan","Pagado hasta"]].concat(S.socios.map(function(s){return[s.n,s.tel,plan(s.plan).nombre,s.vence.split("-").reverse().join("/")]})));return}
 if(a==="cierre"){var h=hoy();abrir('<h3>Cierre de caja</h3><p style="color:var(--mut)">'+corta(h)+' '+h.slice(0,4)+'</p><div class="fila"><div class="q"><b>Mensualidades</b><small>'+pagosDe(h).length+' pagos</small></div><b>'+soles(suma(pagosDe(h),function(p){return p.monto}))+'</b></div><div class="fila"><div class="q"><b>Tienda</b><small>'+ventasDe(h).length+' ventas</small></div><b>'+soles(suma(ventasDe(h),function(p){return p.total}))+'</b></div><div class="fila"><div class="q"><b>Yape</b></div><b>'+soles(cajaHoy("Yape"))+'</b></div><div class="fila"><div class="q"><b>Efectivo en cajón</b></div><b>'+soles(cajaHoy("Efectivo"))+'</b></div><div class="total"><span>Total del día</span><b>'+soles(cajaHoy())+'</b></div>');return}
});
document.addEventListener("input",function(e){if(e.target.id==="qs"){BUS=e.target.value;$("#tsoc").innerHTML=filasSocios()}if(e.target.id==="qa")sugerir(e.target.value)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("#modal").classList.contains("on"))cerrar();if(e.target.id==="qa"&&e.key==="Enter"){var b=$("#sug [data-marcar]");if(b)marcar(b.dataset.marcar)}});
document.addEventListener("submit",function(e){e.preventDefault();var f=e.target;function v(n){return f.elements[n].value.trim()}
 if(f.id==="fsoc"){if(!v("n"))return;var a=f.dataset.id?socio(f.dataset.id):null;if(!a){a={id:"s"+Date.now(),alta:hoy()};S.socios.push(a)}a.n=v("n");a.doc=v("doc")||"—";a.tel=v("tel")||"—";a.plan=v("plan");a.vence=v("vence");guardar();cerrar();pintar();toast("Socio guardado")}
 if(f.id==="fplan"){S.planes.forEach(function(p){p.precio=Math.max(0,+v(p.id)||0)});guardar();pintar();toast("Precios actualizados")}
 if(f.id==="fprod"){S.prods.push({id:"p"+Date.now(),n:v("n"),p:+v("p"),s:+v("s"),min:3,i:"bote"});guardar();cerrar();pintar();toast("Producto agregado")}
});
S=cargar();guardar();
})();
