import base64,os,re,sys
b=os.path.dirname(os.path.abspath(__file__))
def r(f): return open(os.path.join(b,f),encoding="utf-8").read()
h=r("base.html").replace("/*CSS*/",r("estilos.css")).replace("/*JS*/",r("app.js"))
cache={}
def d(m):
    n=m.group(1)
    if n not in cache: cache[n]="data:image/webp;base64,"+base64.b64encode(open(os.path.join(b,"img",n+".webp"),"rb").read()).decode()
    return cache[n]
h=re.sub(r"\{\{(\w+)\}\}",d,h)
os.makedirs(os.path.dirname(sys.argv[1]),exist_ok=True); open(sys.argv[1],"w",encoding="utf-8").write(h); print(len(h)//1024,"KB")
