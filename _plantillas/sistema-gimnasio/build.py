#!/usr/bin/env python3
"""Uso: python3 build.py clientes/<negocio>.json <salida>/index.html
Logo del cliente en clientes/<negocio>_img/ (o un valor data:)."""
import base64,json,os,sys
b=os.path.dirname(os.path.abspath(__file__))
def r(f): return open(os.path.join(b,f),encoding="utf-8").read()
p=os.path.abspath(sys.argv[1]); C=json.load(open(p,encoding="utf-8"))
logo=C.pop("logo")
if not logo.startswith("data:"):
    logo="data:image/webp;base64,"+base64.b64encode(open(os.path.join(os.path.splitext(p)[0]+"_img",logo),"rb").read()).decode()
h=r("app.html").replace("/*__CSS__*/",r("app.css")).replace("{{LOGO}}",logo)
for k in ("titulo","nota","nombre","ciudad"): h=h.replace("{{%s}}"%k,C[k])
neg={k:C[k] for k in ("largo","direccion","prefijo","clave")}
h=h.replace("/*__JS__*/",r("app.js").replace("/*NEG*/",json.dumps(neg,ensure_ascii=False)))
os.makedirs(os.path.dirname(os.path.abspath(sys.argv[2])),exist_ok=True)
open(sys.argv[2],"w",encoding="utf-8").write(h); print(len(h)//1024,"KB")
