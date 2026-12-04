import base64,os,re,sys
b=os.path.dirname(os.path.abspath(__file__))
h=open(os.path.join(b,"page.html"),encoding="utf-8").read()
def d(m): return "data:image/webp;base64,"+base64.b64encode(open(os.path.join(b,"img",m.group(1)+".webp"),"rb").read()).decode()
h=re.sub(r"\{\{(\w+)\}\}",d,h)
os.makedirs(os.path.dirname(sys.argv[1]),exist_ok=True); open(sys.argv[1],"w",encoding="utf-8").write(h); print(len(h)//1024,"KB")
