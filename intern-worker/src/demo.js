// Einfache Testseite, direkt vom Worker ausgeliefert (gleiche Herkunft, kein CORS nötig).
// Enthält keinen vertraulichen Inhalt: alles wird erst nach gültigem Code per API geladen.
export const DEMO_HTML = `<!DOCTYPE html>
<html lang="de-CH"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Interne Lernnuggets · Pflegepedia</title>
<style>
:root{--bg:#fbf8f3;--ink:#16202c;--brand:#14304f;--line:#e7dfd2;--gold:#b48a4c;--bad:#b23b2c}
*{box-sizing:border-box}body{margin:0;font:17px/1.55 system-ui,sans-serif;background:var(--bg);color:var(--ink)}
main{max-width:720px;margin:0 auto;padding:48px 20px}
h1{font-size:1.9rem;color:var(--brand);margin:0 0 .3em}p.lead{margin:0 0 1.6em;color:#4a5563}
form{display:flex;gap:10px;flex-wrap:wrap}input{flex:1 1 220px;font:inherit;padding:12px 14px;border:1.5px solid var(--line);border-radius:12px;letter-spacing:.12em;text-transform:uppercase}
button{font:inherit;font-weight:700;padding:12px 20px;border:0;border-radius:12px;background:var(--brand);color:#fff;cursor:pointer}
button.link{background:none;color:var(--brand);padding:0;text-decoration:underline;font-weight:400}
#msg{min-height:1.5em;color:var(--bad);margin:.6em 0}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px 20px;margin:12px 0}
.card h2{margin:0 0 .2em;font-size:1.15rem;color:var(--brand)}.meta{font-size:.85rem;color:#6b7280}
</style></head><body><main>
<h1>Interne Lernnuggets</h1>
<p class="lead">Für Institutionen: Geben Sie den Code ein, den Sie von Ihrer Bildungsverantwortlichen erhalten haben.</p>
<div id="login"><form id="f"><input id="code" autocomplete="off" placeholder="XXXX-XXXX-XXXX" aria-label="Institutionscode" required><button>Freischalten</button></form><p id="msg" role="alert"></p></div>
<div id="out" hidden><p><strong id="inst"></strong> · <button class="link" id="logout">Abmelden</button></p><div id="list"></div></div>
</main><script>
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
async function show(name){
  const r=await fetch("/api/nuggets",{credentials:"include"});if(!r.ok)return false;
  const list=await r.json();$("#login").hidden=true;$("#out").hidden=false;$("#inst").textContent=name||"Ihre Institution";
  $("#list").innerHTML=list.map(n=>'<div class="card"><h2>'+esc(n.titel)+'</h2><div class="meta">Stand '+esc(n.stand)+'</div><div data-slug="'+esc(n.slug)+'"><button class="link">Öffnen</button></div></div>').join("")||"<p>Noch keine Nuggets.</p>";
  return true;
}
$("#list").addEventListener("click",async e=>{const box=e.target.closest("[data-slug]");if(!box||e.target.tagName!=="BUTTON")return;
  const n=await (await fetch("/api/nuggets?slug="+encodeURIComponent(box.dataset.slug),{credentials:"include"})).json();
  box.innerHTML=n.html+'<p class="meta">Kontakt: '+esc(n.kontakt||"-")+'</p>';});
$("#f").addEventListener("submit",async e=>{e.preventDefault();$("#msg").textContent="";
  const r=await fetch("/api/login",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:$("#code").value})});
  const d=await r.json();if(!r.ok){$("#msg").textContent=d.fehler;return;}show(d.institution);});
$("#logout").addEventListener("click",async()=>{await fetch("/api/logout",{method:"POST",credentials:"include"});location.reload();});
show();
</script></body></html>`;
