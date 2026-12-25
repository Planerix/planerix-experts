"""Build Personal 1.5.0 with Python 3, using the published 1.4.0 assets as a pinned base."""
import csv
import hashlib
import io
import json
from pathlib import Path
import re
import sys
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = Path(sys.argv[1]) if len(sys.argv)>1 else ROOT / "downloads/1.4.0"
OUT = Path(sys.argv[2]) if len(sys.argv)>2 else ROOT / "downloads/1.5.0"
OUT.mkdir(exist_ok=True, parents=True)
PIN = "46c71c2986a529d2b7d3376c71af6d1c02bf1e0170af245c7e68a16b4513b030"
def digest(data):
    return hashlib.sha256(data).hexdigest()

sums=(BASE/"SHA256SUMS").read_bytes()
assert digest(sums)==PIN
expected={n:h for h,n in (s.split() for s in sums.decode().splitlines())}
def prior(filename):
    data=(BASE/filename).read_bytes()
    assert digest(data)==expected[filename]
    return data

def unpack(source):
    with zipfile.ZipFile(io.BytesIO(prior(source))) as z:
        assert z.testzip() is None
        return {k:z.read(k) for k in z.namelist()}

assets={}
def emit(name,data):
    assets[name]=digest(data)
    (OUT/name).write_bytes(data)

def bundle(name,files):
    buf=io.BytesIO()
    # Stored entries make builds independent of the platform zlib release.
    with zipfile.ZipFile(buf,"w") as archive:
        for path,content in sorted(files.items()):
            assert re.fullmatch(r"[a-zA-Z0-9._/-]+", path) and not path.startswith("/") and ".." not in path
            item=zipfile.ZipInfo(path,(2026,12,25,0,0,0))
            item.create_system=3
            item.external_attr=0o100644<<16
            archive.writestr(item,content)
    with zipfile.ZipFile(buf) as z:
        assert z.testzip() is None and len(z.infolist())==len(files)
        assert all(z.read(path)==data for path,data in files.items())
    emit(name,buf.getvalue())

def read(name):
    return (HERE/name).read_text(encoding="utf-8").strip()

products=json.loads(read("products.json"))
assert set(products)=={"beauty","rest","leg"}
for key,info in products.items():
    label=info["name"]
    base="planerix-"+key+"-"
    package=f"Planerix-{label}-Pro-Personal.zip"
    files=unpack(package)
    manifest=json.loads(files["plugin.json"])
    assert manifest["version"]=="1.4.0" and manifest["name"]==base+"pro-personal"
    manifest.update(version="1.5.0",description=info["desc"])
    ui=manifest["extensions"]["com.openai"]["interface"]
    ui["longDescription"]=info["desc"]+" Ask for the threshold, an alternative or a customer draft. Use anonymous figures. Team costs are planning estimates only. "+ui["longDescription"]
    ui.update(shortDescription=info["short"],defaultPrompt=info["prompts"],capabilities=info["roles"]+ui["capabilities"])
    assert len(ui["defaultPrompt"])==3 and all(len(p)<=128 for p in ui["defaultPrompt"])
    assert len(ui["shortDescription"])<=30 and len(ui["longDescription"])<=4000
    manifest["keywords"]=["planerix",key,"estimate","team budget","cash planning","discount" if key!="leg" else "cost variance"]
    files["plugin.json"]=(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n").encode()
    routing=["## Planning shortcuts", "", "For a new plan use the relevant included workflow. For an existing report use the review workflow. For a combined request carry over the same assumptions and verify each expense is counted once. If asked what you can do, show three short questions in the person's language.",""]
    for typ,(desc,vertical) in info["topics"].items():
        name=base+typ
        primary={"estimate":"estimate.md","team-budget":"team.md","cash-plan":"cash.md","supplies":"stock.md"}[typ]
        body=["---",f"name: {name}","description: "+json.dumps(desc,ensure_ascii=False),"---","","# Planerix "+label+" Pro · "+typ.replace("-"," ").title(),"",read("guidance.md"),"",vertical,"",read(primary),"","## Try a question",""]
        body.extend("- "+p for p in info["prompts"])
        files[f"skills/{name}/SKILL.md"]=("\n".join(body)+"\n").encode()
        routing.append(f"- `{name}` — {desc}")
    routing.extend([""]+["- "+p for p in info["prompts"]])
    for typ in ("review","company-map","outcome"):
        path=f"skills/{base}{typ}/SKILL.md"
        text=files[path].decode()
        head,body=text.split("\n---\n",1)
        title,rest=body.strip().split("\n",1)
        files[path]=(head+"\n---\n\n"+title+"\n\n"+"\n".join(routing)+"\n"+rest).encode()
    assert len(files)==8
    for p,s in files.items():
        if p in ("plugin.json","assets/icon.png"):
            continue
        assert p.startswith("skills/") and p.endswith("/SKILL.md")
        name=p.split("/")[1]
        assert s.decode().startswith("---\nname: "+name+"\ndescription: ")
        assert not re.search(r"TODO|FIXME|localhost|/Users/|LEAK_CANARY",s.decode())
    bundle(package,files)
    print(label, "6 skills verified")

examples=unpack("Planerix-Pro-Examples-1.4.0.zip")
journal=prior("Planerix-Review.html").decode().replace("PERSONAL 1.4","PERSONAL 1.5").replace("Use the 1.4 template","Use the monthly template")
examples["Planerix-Review.html"]=journal.encode()
examples["Planerix-Offer-Lab.html"]=(ROOT/"examples/Planerix-Offer-Lab.html").read_bytes()
for n in ("Planerix-Review.html","Planerix-Offer-Lab.html"):
    emit(n,examples[n])
for path in sorted((HERE/"cases").glob("*.csv")):
    data=path.read_bytes()
    rows=list(csv.reader(io.StringIO(data.decode())))
    assert len(rows)>=2 and len(set(rows[0]))==len(rows[0]) and all(len(r)==len(rows[0]) for r in rows)
    assert all(not c.lstrip().startswith(("=","+","-","@")) for row in rows for c in row)
    assert path.name not in examples
    examples[path.name]=data
assert sum(p.endswith(".csv") for p in examples)==11
examples["START-HERE.md"]=(read("start.md")+"\n\n"+examples["START-HERE.md"].decode().replace("# Planerix Pro 1.4 ·","## More examples ·").replace("the 1.4 monthly","the monthly")).encode()
bundle("Planerix-Pro-Examples-1.5.0.zip",examples)
(OUT/"SHA256SUMS").write_text("".join(f"{h}  {n}\n" for n,h in sorted(assets.items())))
print(len(assets),"assets packaged and checked")
