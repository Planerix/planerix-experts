"""Check the Personal packages, their routing and the worked examples offline."""
import csv
import hashlib
import io
import json
from pathlib import Path
import re
import sys
import zipfile
from decimal import Decimal as D
from math import ceil

ROOT=Path(__file__).resolve().parents[2]
base=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/"downloads/1.5.0"
def sha(b):
    return hashlib.sha256(b).hexdigest()
expected={n:h for h,n in (s.split() for s in (base/"SHA256SUMS").read_text().splitlines())}
assert set(expected)=={"Planerix-"+s+"-Pro-Personal.zip" for s in ("Beauty","REST","LEG")}|{"Planerix-Review.html","Planerix-Offer-Lab.html","Planerix-Pro-Examples-1.5.0.zip"}
for n,h in expected.items():
    assert sha((base/n).read_bytes())==h
ids=set()
for k in ["Beauty","REST","LEG"]:
    with zipfile.ZipFile(base/f"Planerix-{k}-Pro-Personal.zip") as z:
        assert z.testzip() is None
        name="planerix-"+k.lower()+"-"
        meta=json.loads(z.read("plugin.json"))
        assert meta["name"]==name+"pro-personal" and meta["version"]=="1.5.0"
        assert set(meta)=={"name","version","description","author","homepage","keywords","$schema","extensions"}
        assert meta["$schema"]=="https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
        ui=meta["extensions"]["com.openai"]["interface"]
        assert ui["displayName"]=="Planerix "+k+" Pro" and len(set(ui["defaultPrompt"]))==3
        assert ui["logo"]==ui["composerIcon"]=="./assets/icon.png"
        assert z.read("assets/icon.png").startswith(b"\x89PNG\r\n\x1a\n")
        types=["estimate","team-budget","cash-plan" if k=="LEG" else "supplies"]
        keys=types+["company-map","review","outcome"]
        assert set(z.namelist())=={f"skills/{name}{key}/SKILL.md" for key in keys}|{"plugin.json","assets/icon.png"}
        for typ in keys:
            slug=name+typ
            content=z.read(f"skills/{slug}/SKILL.md").decode()
            front,body=content.split("\n---\n",1)
            assert slug not in ids and re.fullmatch(r"[a-z0-9-]{1,64}",slug)
            ids.add(slug)
            assert front.startswith("---\nname: "+slug+"\ndescription: ")
            desc=json.loads(front.split("description: ",1)[1])
            assert 5<len(desc)<1024 and "<" not in desc
            if typ in types:
                assert "Illustration only" in body and "anonymous" in body and "Unknown" in body
            else:
                assert all(name+t in body for t in types)
            assert all(p in body for p in ui["defaultPrompt"])
assert len(ids)==18
with zipfile.ZipFile(base/"Planerix-Pro-Examples-1.5.0.zip") as z:
    assert z.testzip() is None
    assert len([n for n in z.namelist() if n.endswith(".csv")])==11
    for p in ["Planerix-Offer-Lab.html","Planerix-Review.html"]:
        assert z.read(p)==(base/p).read_bytes()
    def data(name):
        return list(csv.DictReader(io.StringIO(z.read(name+".csv").decode())))
    def numbers(row):
        return [D(x) for x in row]
    for x,ref in zip(data("team"),[(11520,4680),(7800,-800)],strict=True):
        n,p,h,w,b,c,eligible,sales,limit=numbers(list(x.values())[2:])
        total=(p*h*w+b+eligible*c/100)*n
        assert (total,n*sales*limit/100-total)==ref
    for x,ref in zip(data("stock"),[(3,90,10),(4,168,3)],strict=True):
        n,u,y,stock,incoming,buffer,pack,cost=numbers(list(x.values())[4:])
        need=n*u*100/y
        count=ceil(max(0,need+buffer-stock-incoming)/pack)
        assert (count,cost*count,stock+incoming+count*pack-need)==ref
    for x,ref in zip(data("openings"),[220,-60],strict=True):
        n,free,p,c,d,offer,base_n,f=numbers(list(x.values())[2:])
        assert max(offer,base_n)<=free and offer*(p*(1-d/100)-c)-f-base_n*(p-c)==ref
    original,delta,spent,order,fulfilled,pending=numbers(list(data("variance")[0].values())[2:])
    assert spent+order-fulfilled+pending-original-delta==200
    for case,ref in (("normal_day",200),("late_day",1960)):
        rows=data("timing")
        cash=low=1500
        breach=None
        for day in sorted({int(x[case]) for x in rows}):
            cash+=sum(int(x["inflow"])-int(x["outflow"]) for x in rows if int(x[case])==day)
            if breach is None and cash<1000:
                breach=day
            low=min(cash,low)
        assert (cash,1000-low,breach)==(2820,ref,2)
    g,p,d,food,people,h,r,other,commission,target,free,advance=numbers(list(data("event")[0].values())[2:])
    costs=g*food+people*h*r+other
    sales=g*p*(1-d/100)
    assert costs==4080 and sales-costs==1320 and sales*advance/100+free-g*food==-200
    assert sales<costs/(1-target/100)==5440 and commission==0
    assert g*p*D(".91")*D(".66")==D("3603.60")
print("OK · 3 manifests, 18 routing and content checks, 11 CSV files, 6 new planning cases and release digests")
