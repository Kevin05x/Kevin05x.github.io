#!/usr/bin/env python3
"""Molde de hotel boutique (estilo del molde de abogados): arma el index.html de una demo.
Uso: python3 build.py clientes/dordean.py ../../demos/<carpeta>/index.html"""
import sys,os,json,base64,importlib.util,shutil
aqui=os.path.dirname(os.path.abspath(__file__))
cli=os.path.abspath(sys.argv[1]); out=os.path.abspath(sys.argv[2])
spec=importlib.util.spec_from_file_location("cliente",cli); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
CFG=dict(m.CFG); cdir=os.path.dirname(cli)
CFG["datos"]=json.load(open(os.path.join(cdir,CFG["datos_json"]),encoding="utf-8"))
IMG={}; imgdir=os.path.join(cdir,CFG["img_dir"])
for f in sorted(os.listdir(imgdir)):
    k,ext=os.path.splitext(f); mime={".webp":"image/webp",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg"}[ext]
    IMG[k]="data:%s;base64,%s"%(mime,base64.b64encode(open(os.path.join(imgdir,f),"rb").read()).decode())
def js(o): return json.dumps(o,ensure_ascii=False,separators=(",",":")).replace("</","<\\/")
leer=lambda f: open(os.path.join(aqui,f),encoding="utf-8").read()
css=leer("estilos.css")+leer("hotel.css")
code="(function(){\n\"use strict\";\n"+leer("app_core.js")+leer("app_pages.js")+leer("app_main.js")+"})();\n"
h=leer("base.html").replace("{{TITULO}}",CFG["titulo"]).replace("{{BANNER}}",CFG["banner"])
h=h.replace("/*__CSS__*/",css).replace("/*__CONFIG__*/",js(CFG)).replace("/*__IMG__*/",js(IMG)).replace("/*__JS__*/",code)
os.makedirs(os.path.dirname(out),exist_ok=True); open(out,"w",encoding="utf-8").write(h)
# videos del cliente: archivos aparte, junto al index.html
if CFG.get("video"):
    shutil.copy(os.path.join(cdir,CFG["video"]),os.path.join(os.path.dirname(out),os.path.basename(CFG["video"])))
    
print(out,round(len(h.encode())/1024),"KB",len(IMG),"imágenes")
