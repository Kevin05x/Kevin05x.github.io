#!/usr/bin/env python3
"""Arma dordean_datos.json con los textos publicados por el hotel (ES y EN).
Uso: python3 -I datos.py web.json web_en.json salida.json"""
import json,re,sys
es=json.load(open(sys.argv[1],encoding="utf-8")); en=json.load(open(sys.argv[2],encoding="utf-8"))
FIX=[("pernocte.eropuerto de Chachapoyas","pernocte."),("Dordeán","Dordéan"),("la cuidad","la ciudad"),("aproximandamente","aproximadamente"),("INLUIDO","INCLUIDO"),
 ("takes your breath","takes your breath"),("cable war ","cable car "),("kuelap","Kuélap"),("Kuelap","Kuélap"),(" "," ")]
def fx(s):
    for a,b in FIX: s=s.replace(a,b)
    return s.strip()
SENS=re.compile(r"BCP|CCI|cuenta|account|voucher",re.I)
def idx(t,pat,desde=0):
    for i in range(desde,len(t)):
        if re.match(pat,t[i],re.I): return i
    return -1
def destino(t):
    h=idx(t,r"¿?\s*(c[oó]mo llegar|how to get)")
    w=idx(t,r"¿?\s*(cu[aá]ndo|when)",h); r=idx(t,r"(recomendaciones|recommendations|suggestions|tips)",h)
    f=idx(t,r"(destinos tur|tourist dest|turistic dest|touristic dest)",h)
    if f<0: f=len(t)
    intro=[fx(x) for x in t[4:h] if len(x)>40]
    fin_pasos=min(x for x in (w,r,f) if x>h)
    pasos=[];cur=None
    for x in t[h+1:fin_pasos]:
        if re.match(r"(paso|step)\s*\d",x,re.I): cur={"t":"","p":[]};pasos.append(cur)
        elif cur is not None:
            if not cur["t"]: cur["t"]=fx(x)
            else: cur["p"].append(fx(x))
    cuando=None
    if w>0:
        cuando={"t":fx(t[w]),"p":[fx(x) for x in t[w+1:(r if r>w else f)]]}
    rec=[fx(x) for x in t[r+1:f]] if r>0 else []
    return {"lema":fx(t[1]),"nombre":fx(t[3]),"intro":intro,"pasos":pasos,"cuando":cuando,"rec":rec}
DIA=r"(d[ií]a|day)\s*0?\d+\s*$"
def paquete(t):
    inc=idx(t,r"(nuestros servicios incluye|included services|our services include)")
    d1=idx(t,DIA)
    meta=[]
    ini=idx(t,r"(tipo de habitaci|room type|type of room|tipe of room)")
    h=idx(t,r"(hoteles|hotels)\s*$")
    hoteles=[]
    if h>0 and ini>h: 
        for x in t[h+1:ini]:
            s=fx(x)
            if s.startswith("(") and hoteles: hoteles[-1]+=" "+s
            else: hoteles.append(s)
    a=idx(t,r"(actividades|activities)"); actividades=fx(t[a+1]) if a>0 else ""
    dias=[];cur=None
    for x in t[d1:inc]:
        if re.match(DIA,x,re.I): cur={"t":"","l":[]};dias.append(cur);continue
        if cur is None: continue
        s=fx(x)
        if re.match(r"(inicio del paquete|start of( the)? package)\s*:?$",s,re.I): continue
        if re.match(r"(fin del servicio|end of (the )?service)",s,re.I): continue
        if not cur["t"]: cur["t"]=s
        else: cur["l"].append(s)
    nota=idx(t,r"(nota|note)\s*:?$",inc); no=idx(t,r"(no incluye|not included|does not include)",inc)
    fin_inc=nota if nota>0 and nota<no else no
    incluye=[fx(x) for x in t[inc+1:fin_inc] if not SENS.search(x)]
    corte=r"(condiciones|conditions|terms to book|booking|reservation|recomendaciones|general|en caso|in case|if you|las reservas|reservations)"
    fin=idx(t,corte,no+1)
    excl=[];
    for x in t[no+1:fin]:
        if fx(x) not in excl: excl.append(fx(x))
    rc=idx(t,r"(recomendaciones generales|general (recommendations|suggestions))",no)
    reco=[]
    if rc>0:
        for x in t[rc+1:]:
            if re.match(r"(cuide|take care|please take|care for|let.s|chachapoya.s? |protect)",x,re.I) and len(reco)>0: break
            if re.search(r"NUNA ROUTES",x,re.I): break
            reco.append(fx(x))
    return {"actividades":actividades,"hoteles":hoteles,"dias":dias,"incluye":incluye,"excluye":excl,"reco":reco}
PAQ=[("adventure","chachapoyas_adventure_privado","Chachapoya's Adventure",4,3,"priv","q1","cha"),
 ("adventure-todo","chachapoyas_adventure_privado_incluido","Chachapoya's Adventure",4,3,"todo","q2","cha"),
 ("experiences","chachapoyas_experiences_privado","Chachapoyas Experiences",5,4,"priv","q3","cha"),
 ("experiences-todo","chachapoyas_experiences_privado_includo","Chachapoyas Experiences",5,4,"todo","q4","cha"),
 ("magic","chachapoyas_magic_privado","Chachapoya's Magic",6,5,"priv","q5","cha"),
 ("magic-todo","chachapoyas_magic_privado_incluido","Chachapoya's Magic",6,5,"todo","q6","cha"),
 ("incas","misterio_de_los_incas","Misterio de los Incas",8,7,"ruta","q7","Cajamarca · Chachapoyas"),
 ("jungle","jungle_deluxe","Jungle Deluxe",8,7,"ruta","q8","Tarapoto · Chachapoyas"),
 ("north","north_anciente_route","North Ancient Route",14,13,"ruta","q9","Trujillo · Chiclayo · Chachapoyas · Cajamarca")]
DES=[("kuelap","kuelap","kuelap","Kuélap","Kuélap"),("karajia","sacofagos_de_karajia","karajia","Sarcófagos de Karajía","Karajía Sarcophagi"),
 ("gocta","catarata_de_gocta","gocta","Catarata de Gocta","Gocta Waterfall"),("quiocta","cavernas_de_quiocta","quiocta","Cavernas de Quiocta","Quiocta Caverns"),
 ("leymebamba","museo_de_leymebamba","leyme","Museo de Leymebamba","Leymebamba Museum"),("sonche","huancas_canon_del_sonche","sonche","Huancas y Cañón del Sonche","Huancas and Sonche Canyon"),
 ("revash","revash","revash","Mausoleos de Revash","Revash Mausoleums")]
out={"paquetes":[],"destinos":[]}
for i,slug,n,d,nn,tipo,img,ruta in PAQ:
    e=en.get(slug) or es[slug]
    out["paquetes"].append({"id":i,"n":n,"d":d,"nn":nn,"tipo":tipo,"img":img,"ruta":ruta,"es":paquete(es[slug]["text"]),"en":paquete(e["text"])})
for i,slug,img,nes,nen in DES:
    e=en.get(slug) or es[slug]
    a=destino(es[slug]["text"]); b=destino(e["text"]); a["nombre"]=nes; b["nombre"]=nen
    out["destinos"].append({"id":i,"img":"d_"+img,"img2":"d_"+img+"2","es":a,"en":b})
json.dump(out,open(sys.argv[3],"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
for p in out["paquetes"]:
    for l in ("es","en"):
        q=p[l]; print(p["id"],l,"dias",len(q["dias"]),"/",p["d"],"inc",len(q["incluye"]),"exc",len(q["excluye"]),"reco",len(q["reco"]),"hot",len(q["hoteles"]))
for p in out["destinos"]:
    for l in ("es","en"):
        q=p[l]; print(p["id"],l,"intro",len(q["intro"]),"pasos",len(q["pasos"]),"cuando",bool(q["cuando"]),"rec",len(q["rec"]),"|",q["lema"])
