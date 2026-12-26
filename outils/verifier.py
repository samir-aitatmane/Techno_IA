# Ouvre toutes les pages, résout chaque démonstration et chaque quiz, signale les erreurs.
# Usage : pip install playwright && playwright install chromium && python outils/verifier.py
import http.server,threading,os
from playwright.sync_api import sync_playwright
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={'width':390,'height':800},has_touch=True)
    err=[]; pg.on('pageerror',lambda e:err.append((pg.url[-14:],str(e)[:200]))); pg.on('requestfailed',lambda r:err.append(r.url)); pg.on('console',lambda m:m.type=='error' and err.append(m.text))
    pg.goto('http://127.0.0.1:8123/'); pg.wait_for_timeout(500)
    go=lambda h:(pg.evaluate(f"location.hash='{h}'"),pg.wait_for_timeout(250))
    for n in list(range(1,17)):
        for v in (['image','labo','demo','quiz','cours'] if n!=15 else ['cours']):
            go(f'ch{n}-{v}')
            o=pg.evaluate("document.documentElement.scrollWidth"); ke=pg.evaluate("document.querySelectorAll('.katex-error').length")
            if o>390 or ke: print('PB',n,v,o,ke)
            if v=='demo':
                # résout la démonstration en cliquant sur la bonne réponse
                k=pg.evaluate(f"CHAPITRES[{n}].demo.etapes.length")
                for i in range(k):
                    pg.evaluate("""([n,i])=>{const t=CHAPITRES[n].demo.etapes[i].bon;const d=document.createElement('div');const f=s=>s.replace(/\\$([^$]+)\\$/g,(_,l)=>katex.renderToString(l,{throwOnError:false,strict:false}));d.innerHTML=f(t);[...document.querySelectorAll('.reponses button')].find(b=>b.textContent===d.textContent).click()}""",[n,i])
                if not pg.query_selector('.gagne'): print('demo inachevée',n)
                if pg.evaluate("document.querySelectorAll('.katex-error').length"): print('katex demo',n)
            if v=='quiz':
                for i in range(4): pg.evaluate("""([n,i])=>{const q=CHAPITRES[n].quiz[i];const d=document.createElement('div');d.innerHTML=q[1].replace(/\\$([^$]+)\\$/g,(_,l)=>katex.renderToString(l,{strict:false}));[...document.querySelectorAll('fieldset')[i].querySelectorAll('button')].find(b=>b.textContent===d.textContent).click()}""",[n,i])
                if '4 sur 4' not in pg.inner_text('#corps'): print('quiz',n)
    for h in('cours0','cours17','parcours'): go(h)
    print('étapes validées :',pg.inner_text('#compte')); print('erreurs :',err or 'aucune')
    b.close()
