#!/usr/bin/env python3
"""Uso: python3 build.py clientes/<negocio>.json <salida>/index.html
Las fotos del cliente van en clientes/<negocio>_img/. Si el valor empieza con http o data:, se usa tal cual."""
import base64,json,os,re,sys
b=os.path.dirname(os.path.abspath(__file__))
def r(f): return open(os.path.join(b,f),encoding="utf-8").read()
cfg_path=os.path.abspath(sys.argv[1]); C=json.load(open(cfg_path,encoding="utf-8"))
img_dir=os.path.join(os.path.dirname(cfg_path),os.path.splitext(os.path.basename(cfg_path))[0]+"_img")
def src(v):
    if v.startswith(("http","data:")): return v
    mime="image/svg+xml" if v.endswith(".svg") else "image/webp"
    return "data:%s;base64,%s"%(mime,base64.b64encode(open(os.path.join(img_dir,v),"rb").read()).decode())
for k,v in C["fotos"].items(): v[0]=src(v[0])
logo=src(C["logo"])
h=r("base.html").replace("/*CSS*/",r("estilos.css"))
col=C.get("colores") or {}
h=h.replace("/*COLORES*/",":root{%s}"%";".join("--%s:%s"%kv for kv in col.items()) if col else "")
h=h.replace("{{logo}}",logo)
for k in ("titulo","nota","nombre","lugar","dir","wa","tel","horario","aviso"): h=h.replace("{{%s}}"%k,C[k])
cfg=json.dumps({k:v for k,v in C.items() if k!="logo"},ensure_ascii=False).replace("</","<\\/")
h=h.replace("/*JS*/",r("app.js").replace("/*CFG*/",cfg))
assert "{{" not in h.split("<script>")[0].split("<style>")[0], "quedan marcadores sin llenar"
os.makedirs(os.path.dirname(os.path.abspath(sys.argv[2])),exist_ok=True)
open(sys.argv[2],"w",encoding="utf-8").write(h); print(len(h)//1024,"KB")
