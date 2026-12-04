import base64,sys,os
b=os.path.dirname(os.path.abspath(__file__))
def r(f): return open(os.path.join(b,f),encoding="utf-8").read()
def d(f): return "data:image/webp;base64,"+base64.b64encode(open(os.path.join(b,"img",f),"rb").read()).decode()
h=r("app.html").replace("/*__CSS__*/",r("app.css")).replace("/*__JS__*/",r("app.js")).replace("{{LOGO}}",d("logo.webp")).replace("{{PORTADA}}",d("portada.webp"))
os.makedirs(os.path.dirname(sys.argv[1]),exist_ok=True); open(sys.argv[1],"w",encoding="utf-8").write(h); print(len(h)//1024,"KB")
