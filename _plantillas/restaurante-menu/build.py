#!/usr/bin/env python3
"""Uso: python3 -I build.py <salida>/index.html"""
import base64,json,os,sys
b=os.path.dirname(os.path.abspath(__file__))
def r(f): return open(os.path.join(b,f),encoding="utf-8").read()
def d(n): return "data:image/webp;base64,"+base64.b64encode(open(os.path.join(b,"img",n+".webp"),"rb").read()).decode()
h=r("src/base.html").replace("/*CSS*/",r("src/estilos.css"))
for n in ("logo","fondo","sombra"): h=h.replace("{{%s}}"%n,d(n))
F={n:d(n) for n in ("cacerola","saltado","frito","ensalada","tallarin")}
h=h.replace("/*JS*/",r("src/app.js").replace("/*FOTOS*/",json.dumps(F)))
os.makedirs(os.path.dirname(os.path.abspath(sys.argv[1])),exist_ok=True)
open(sys.argv[1],"w",encoding="utf-8").write(h); print(len(h)//1024,"KB")
