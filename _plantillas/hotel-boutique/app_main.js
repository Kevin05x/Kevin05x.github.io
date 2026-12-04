/* ---------- enrutador y eventos ---------- */
var CUR=null;
function parse(){var h=location.hash.replace(/^#\/?/,""),q="";var i=h.indexOf("?");if(i>-1){q=h.slice(i+1);h=h.slice(0,i)}var p=h.split("/").filter(Boolean);return{r:p[0]||"home",a:p[1]||"",q:q,key:h+(q?"?"+q:"")}}
function render(first){
 var x=parse(),r=x.r;if(!P[r])r="nf";
 if(r==="reservar"&&x.q)BK.paso=2;
 $("#app").innerHTML=P[r](r==="reservar"?x.q:x.a);
 activeNav(r);
 var pb=$("#pbar");if(pb)pb.style.width="0";
 if(!first)window.scrollTo(0,0);
 reveal();afterRender(r);
 var h1=$("#app h1");document.title=(r==="home"||!h1)?CFG.titulo:h1.textContent+" · Boceto Dordéan";
 if(!first)$("#app").focus({preventScroll:true});
}
function go(){
 var key=parse().key;if(key===CUR)return;
 var first=CUR===null;CUR=key;
 if(RM||first){render(first);return}
 var c=$("#curtain");c.classList.remove("out");c.classList.add("on");
 clearTimeout(go.t);clearTimeout(go.t2);
 go.t=setTimeout(function(){render(false);c.classList.add("out");c.classList.remove("on");go.t2=setTimeout(function(){c.classList.remove("out")},650)},480);
}
function paint(){header();mnav();footer();document.documentElement.lang=LANG}
function setLang(l){var y=scrollY;LANG=l;paint();render(true);window.scrollTo(0,y);activeNav(parse().r)}
function setView(v){VIEW=v;document.body.setAttribute("data-view",v);$$(".vsel [data-v]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.v===v))});var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=v==="2"?"#f7f2e9":"#0a1424";header();activeNav(parse().r)}
function menuToggle(){var m=$("#mnav"),on=!m.classList.contains("on");m.classList.toggle("on",on);document.body.style.overflow=on?"hidden":""}
function set(sel,html){var e=$(sel);if(e)e.innerHTML=html}
function pressed(attr,val){$$("["+attr+"]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute(attr)===String(val)))})}
function book(){set("#bk",bookHTML());set("#bkres",resumen())}
function bookCheck(){
 if(BK.paso===2){if(!BK.in||!BK.out)return L("Elija la fecha de llegada y la de salida.","Choose arrival and departure dates.");if(noches()<1)return L("La salida debe ser después de la llegada.","Departure must be after arrival.")}
 if(BK.paso===3){if(!BK.n.trim())return L("Escriba su nombre.","Enter your name.");if(BK.t.replace(/\D/g,"").length<7)return L("Escriba un teléfono válido.","Enter a valid phone number.")}
 return""}
function plan(){set("#plops",planOpts());set("#plres",planRes())}

document.addEventListener("click",function(e){
 var z=e.target.closest("[data-zoom]");if(z){lbOpen(z.getAttribute("data-zoom"));return}
 var el=e.target.closest("[data-v],[data-lang],[data-a],[data-lb],[data-reloj],[data-pdias],[data-ptipo],[data-dia],[data-gal],[data-pld],[data-plg],[data-plm],[data-plq],[data-bkh],[data-bkp],a[href^='#/']");
 if(!el)return;var d=el.dataset;
 if(d.v){setView(d.v);return}
 if(d.lang){var menu=$("#mnav").classList.contains("on");setLang(d.lang);if(menu)mnav();return}
 if(d.a){if(d.a==="search"){searchModal();return}if(d.a==="menu"){menuToggle();return}if(d.a==="close"){closeModal();if(el.tagName!=="A")return}}
 if(d.lb){if(d.lb==="x")lbClose();else lbMove(+d.lb);return}
 if(d.reloj!=null){RAUTO=false;relojIr(+d.reloj);return}
 if(d.pdias){FP.dias=d.pdias;pressed("data-pdias",d.pdias);set("#pqgrid",paqGrid());reveal();return}
 if(d.ptipo){FP.tipo=d.ptipo;pressed("data-ptipo",d.ptipo);set("#pqgrid",paqGrid());reveal();return}
 if(d.dia!=null){DIA=+d.dia;pressed("data-dia",DIA);$$(".dnav [data-dia]").forEach(function(b){b.removeAttribute("aria-pressed")});set("#diabox",diaHTML(pq(parse().a)));$$(".dnav [data-dia]").forEach(function(b){b.removeAttribute("aria-pressed")});
  var box=$("#diabox"),r=box.getBoundingClientRect();if(r.top<100||r.top>innerHeight*.7)box.scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});return}
 if(d.gal){FG=d.gal;pressed("data-gal",FG);set("#gal",galGrid());reveal();return}
 if(d.pld){PL.dias=d.pld;plan();verPlan();return}
 if(d.plg){var i=PL.ganas.indexOf(d.plg);if(i>-1)PL.ganas.splice(i,1);else PL.ganas.push(d.plg);plan();return}
 if(d.plm){PL.modo=d.plm;plan();return}
 if(d.plq){PL.quien=+d.plq;plan();return}
 if(d.bkh){BK.hab=d.bkh;book();return}
 if(d.bkp){var step=+d.bkp;if(step>0){var err=bookCheck();if(err){set("#bkerr",err);return}}BK.paso=Math.min(4,Math.max(1,BK.paso+step));book();var s=$("#bk");if(s.getBoundingClientRect().top<90)s.scrollIntoView({block:"start"});return}
 if(el.tagName==="A"){
  if($("#mnav").classList.contains("on"))menuToggle();
  if($("#modal").classList.contains("on"))closeModal();
  if(el.getAttribute("href")===location.hash||(el.getAttribute("href")==="#/"&&!location.hash))window.scrollTo({top:0,behavior:RM?"auto":"smooth"});
 }
});
function verPlan(){if(innerWidth<1020){var r=$("#plres");if(r&&r.getBoundingClientRect().top>innerHeight*.85)toast(L("Listo: su programa está abajo.","Done: your programme is below."))}}

document.addEventListener("input",function(e){
 var t=e.target;
 if(t.id==="sq"){doSearch(t.value);return}
 if(t.dataset.bk){var k=t.dataset.bk;BK[k]=(k==="ad"||k==="ni")?Math.max(k==="ad"?1:0,parseInt(t.value,10)||0):t.value;set("#bkres",resumen());return}
 if(t.dataset.bkx){BK.ex[t.dataset.bkx]=t.checked}
});
document.addEventListener("change",function(e){var t=e.target;if(t.dataset.bk==="in"){var o=$('[data-bk="out"]');if(o){o.min=t.value;if(BK.out&&BK.out<=BK.in){BK.out="";o.value=""}}set("#bkres",resumen())}if(t.dataset.bkx)BK.ex[t.dataset.bkx]=t.checked});
function aiSet(k){$$(".aimg img").forEach(function(i){i.classList.toggle("on",+i.dataset.ai===k)});$$(".arow").forEach(function(r){r.classList.toggle("on",+r.dataset.ai===k)})}
document.addEventListener("mouseover",function(e){var r=e.target.closest(".arow");if(r)aiSet(+r.dataset.ai)});
document.addEventListener("focusin",function(e){var r=e.target.closest(".arow");if(r)aiSet(+r.dataset.ai)});
document.addEventListener("pointermove",function(e){if(!HB)return;var h=e.target.closest(".hhero");if(!h)return;var r=h.getBoundingClientRect();HB.point(e.clientX-r.left,e.clientY-r.top)},{passive:true});
document.addEventListener("pointerdown",function(e){if(!HB)return;var h=e.target.closest(".hhero");if(!h||e.target.closest("a,button"))return;var r=h.getBoundingClientRect();HB.point(e.clientX-r.left,e.clientY-r.top)},{passive:true});
addEventListener("resize",function(){if(HB)HB.size()});
document.addEventListener("keydown",function(e){
 var lb=$("#lb").classList.contains("on");
 if(e.key==="Escape"){if(lb)lbClose();else if($("#modal").classList.contains("on"))closeModal();else if($("#mnav").classList.contains("on"))menuToggle()}
 if(lb&&e.key==="ArrowRight")lbMove(1);
 if(lb&&e.key==="ArrowLeft")lbMove(-1);
 if(e.key==="/"&&!/input|textarea|select/i.test(e.target.tagName||"")&&!$("#modal").classList.contains("on")){e.preventDefault();searchModal()}
});
$("#modal").addEventListener("click",function(e){if(e.target.id==="modal")closeModal()});
$("#lb").addEventListener("click",function(e){if(e.target.id==="lb")lbClose()});

/* formularios: nunca envían nada a un servidor; abren WhatsApp o el correo */
document.addEventListener("submit",function(e){
 var f=e.target;e.preventDefault();
 var via=(e.submitter&&e.submitter.dataset.via)||"wa";
 function v(n){var x=f.elements[n];return x?(x.value||"").trim():""}
 function enviar(asunto,msg){if(via==="mail")location.href=mailto(asunto,msg);else window.open(wa(msg),"_blank","noopener");toast(L("Mensaje armado. Revíselo y envíelo.","Message ready. Check it and send."))}
 if(f.id==="qform"){BK.in=v("in");BK.out=v("out");BK.hab=v("hab");BK.paso=2;location.hash="#/reservar";return}
 if(f.classList.contains("mform")){enviar("Mesa",L("Hola, quisiera reservar una mesa en el ","Hello, I would like to book a table at the ")+(f.dataset.tipo==="bar"?"bar":L("restaurante","restaurant"))+L(" Dordéan.\nFecha: "," Dordéan.\nDate: ")+fecha(v("d"))+L("\nHora: ","\nTime: ")+v("h")+L("\nPersonas: ","\nPeople: ")+v("p")+L("\nNombre: ","\nName: ")+v("n")+(v("m")?"\n"+v("m"):""));return}
 if(f.id==="pform"){var p=pq(f.dataset.p);enviar(p.n,L("Hola, quisiera cotizar el programa ","Hello, I would like a quote for ")+p.n+" "+p.d+"D/"+p.nn+"N ("+ptipo(p)+L(").\nLlegada: ",").\nArrival: ")+fecha(v("d"))+L("\nViajeros: ","\nTravellers: ")+v("p")+L("\nNombre: ","\nName: ")+v("n")+(v("v")?L("\nVuelo: ","\nFlight: ")+v("v"):"")+(v("c")?L("\nViajo desde: ","\nTravelling from: ")+v("c"):""));return}
 if(f.id==="cform"){enviar(L("Consulta web","Website enquiry"),L("Hola, soy ","Hello, I am ")+v("n")+" ("+v("e")+").\n"+v("m"));return}
 if(f.id==="rform"){f.querySelector("[role=status]").textContent=L("Demostración: no se registró ni se envió nada.","Demo: nothing was registered or sent.");return}
});

addEventListener("hashchange",go);
paint();go();setTimeout(rescue,400);
