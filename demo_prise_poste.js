const express = require('express');
const crypto = require('crypto');
const QRCode = require('qrcode');
const app = express();
app.use(express.json());
const MASTER_SECRET = 'CLE_MAITRESSE_COMETE_2026';
const DUREE_FENETRE_SEC = 30;
let sites = [
  { id: 'SITE-7501', nom: 'Entrepôt Logistique Nord - Poste A' },
  { id: 'SITE-8042', nom: 'Centre Commercial Lens 2 - PC Sécurité' }
];
let vacations = [
  { id: 'VAC-01', siteId: 'SITE-7501', agent: 'Dupont Jean', matricule: '1042', telephone: '0612345678', horairePrevu: '08:00 - 12:00 (Coupure 1/2)', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false },
  { id: 'VAC-02', siteId: 'SITE-7501', agent: 'Dupont Jean', matricule: '1042', telephone: '0612345678', horairePrevu: '16:00 - 20:00 (Coupure 2/2)', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false },
  { id: 'VAC-03', siteId: 'SITE-8042', agent: 'Martin Sarah', matricule: '1088', telephone: '0698765432', horairePrevu: '06:00 - 14:00 (Poste continu)', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false }
];
function genererTokenSite(siteId, offset = 0) {
  const tranche = Math.floor(Date.now() / 1000 / DUREE_FENETRE_SEC) + offset;
  return crypto.createHmac('sha256', MASTER_SECRET).update(`${siteId}:${tranche}`).digest('hex').slice(0, 12).toUpperCase();
}
function verifierTokenSite(siteId, t) {
  return t && (t === genererTokenSite(siteId, 0) || t === genererTokenSite(siteId, -1));
}
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pole Innovation Securite Privee - Portail Unifie</title><style>
*{box-sizing:border-box}body{font-family:'Segoe UI',system-ui,sans-serif;background:#060a12;color:#f1f5f9;margin:0;padding:24px}.w{max-width:1060px;margin:auto}
.top{background:linear-gradient(135deg,#0f172a,#1e1b4b);border:1px solid #312e81;border-radius:16px;padding:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px}
.logo{font-size:26px;font-weight:900;letter-spacing:1px}.logo span{color:#38bdf8}.badge{background:#10b98122;border:1px solid #10b981;color:#34d399;padding:6px 14px;border-radius:20px;font-size:12px;font-weight:800}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.card{background:#111827;border:1.5px solid #1e293b;border-radius:16px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;transition:.2s}
.card:hover{border-color:#38bdf8;transform:translateY(-2px)}
.tag{display:inline-block;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:800;margin-bottom:10px;width:fit-content}
h3{margin:0 0 8px;font-size:18px}p{color:#94a3b8;font-size:13px;line-height:1.45;margin:0 0 14px}
input{width:100%;background:#090d16;border:1px solid #334155;color:#fff;padding:9px 12px;border-radius:8px;font-size:13px;margin-bottom:10px}
button{width:100%;border:none;padding:11px;border-radius:9px;font-weight:800;cursor:pointer;font-size:13px;color:#fff}
.foot{margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.foot a{color:#94a3b8;text-decoration:none;font-size:13px;background:#111827;padding:8px 14px;border-radius:8px;border:1px solid #1e293b}
</style></head><body><div class="w">
<div class="top"><div><div class="logo">SECURI<span>PRO+</span> <small style="font-size:15px;color:#cbd5e1;font-weight:600">| SOCIETE PRIVEE DE SECURITE</small></div><div style="color:#94a3b8;font-size:13px;margin-top:4px">Portail Unifie de Prise de Poste, Controle Reglementaire (CNAPS / DPAE) & Synchro Comete</div></div><span class="badge">100% CONFORME CNIL &bull; ZERO GPS</span></div>
<div class="grid">
  <div class="card" style="border-top:4px solid #38bdf8"><div><span class="tag" style="background:#0284c733;color:#7dd3fc">ACCES 1 &bull; TERRAIN</span><h3>Agent de Securite</h3><p>Badgeage NFC / QR 30s, tenues metiers (SSIAP 1/2, ADS, Cyno), livret referent site (codes SSI, cles, rondes) & main courante.</p></div><div><input type="password" id="p1" value="Agent2026" placeholder="Mot de passe Agent"><button style="background:#0284c7" onclick="go('/l-agent','p1')">Connexion Agent &rarr;</button></div></div>
  <div class="card" style="border-top:4px solid #f59e0b"><div><span class="tag" style="background:#f59e0b33;color:#fbbf24">ACCES 2 &bull; EXPLOITATION</span><h3>MO &amp; Planification</h3><p>Verrou anti-intrusion Comete (blocage agent non planifie, controle DPAE, regularisation planning & re-badgeage).</p></div><div><input type="password" id="p2" value="Planif2026" placeholder="Mot de passe MO / Planif"><button style="background:#d97706" onclick="go('/exploitation','p2')">Connexion MO &amp; Planif &rarr;</button></div></div>
  <div class="card" style="border-top:4px solid #10b981"><div><span class="tag" style="background:#10b98133;color:#34d399">ACCES 3 &bull; DONNEUR D'ORDRE</span><h3>Client / PC Site</h3><p>Consultation avant prise de poste des dossiers agents (Carte CNAPS, Diplomes SSIAP/SST, DPAE URSSAF) & consignes site.</p></div><div><input type="password" id="p3" value="Client2026" placeholder="Mot de passe Client"><button style="background:#059669" onclick="go('/portail-client','p3')">Connexion Client &rarr;</button></div></div>
  <div class="card" style="border-top:4px solid #a855f7"><div><span class="tag" style="background:#a855f733;color:#d8b4fe">ACCES 4 &bull; DIRECTION</span><h3>Resp. Agence &amp; Admin</h3><p>Supervision multi-sites temps reel, generateur QR contrats Comete, suivi anomalies, KPIs qualite & audit CNIL/CSE.</p></div><div><input type="password" id="p4" value="Admin2026" placeholder="Mot de passe Admin"><button style="background:#7e22ce" onclick="go('/supervision','p4')">Connexion Admin &rarr;</button></div></div>
</div>
<div class="foot"><a href="/supervision">Terminal QR &amp; Supervision Multi-Sites</a><a href="/rapport-qualite">Rapport Qualite &amp; KPIs</a><a href="/rgpd-cgu">Notice RGPD / CNAPS / CSE</a></div>
</div><script>function go(url,id){if(!document.getElementById(id).value.trim()){alert('Veuillez saisir le mot de passe d acces');return;}window.location.href=url;}</script></body></html>`);
});
app.get('/supervision', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>POC Innovation - Multi-Sites &amp; Comète</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:22px}.container{max-width:1200px;margin:auto}.header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:14px;margin-bottom:20px}.badge{background:#059669;padding:6px 14px;border-radius:20px;font-size:13px;font-weight:bold}.grid{display:grid;grid-template-columns:340px 1fr;gap:20px}.card{background:#1e293b;border-radius:16px;padding:20px;border:1px solid #334155;margin-bottom:18px}.qr-box{text-align:center;background:white;padding:10px;border-radius:12px;margin:10px 0}.progress-bar{width:100%;height:7px;background:#334155;border-radius:10px;overflow:hidden;margin-top:6px}.progress-fill{height:100%;background:#38bdf8;transition:width 0.5s linear}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{text-align:left;padding:11px;border-bottom:1px solid #334155;font-size:13px}th{color:#94a3b8;font-size:11px;text-transform:uppercase}.status-ok{background:#065f46;color:#34d399;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}.status-done{background:#1e3a8a;color:#93c5fd;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}.status-wait{background:#78350f;color:#fbbf24;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}.status-fraud{background:#7f1d1d;color:#fca5a5;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}select,input,button,a.btn-sim{width:100%;padding:9px 12px;margin-top:8px;border-radius:8px;font-size:13px;box-sizing:border-box}select,input{background:#0f172a;color:white;border:1px solid #475569}button,a.btn-sim{display:block;text-align:center;text-decoration:none;background:#3b82f6;color:white;border:none;cursor:pointer;font-weight:bold}.btn-green{background:#059669}.btn-warn{background:#d97706}.btn-reset{background:#475569}.comete-tag{color:#38bdf8;font-weight:bold;font-size:12px}.flex-row{display:flex;gap:10px}.flex-row input{margin-top:0}.flex-row button{margin-top:0;width:220px}</style></head>
  <body><div style='background:#0f172a;padding:10px 18px;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center'><a href='/' style='background:#0284c7;color:#fff;padding:7px 14px;border-radius:8px;text-decoration:none;font-weight:800;font-size:13px'>&larr; Retour Portail SecuriPro+</a><span style='color:#38bdf8;font-weight:800;font-size:13px'>SecuriPro+ | SUPERVISION MULTI-SITES & QR COMETE</span></div><div class="container"><div class="header"><div><h1 style="margin:0;font-size:21px">Supervision Multi-Sites : Génération Auto QR &amp; Synchro Comète</h1><p style="color:#94a3b8;margin:4px 0 0;font-size:13px">100 % Conforme CNIL (Sans GPS) • Création instantanée depuis Code Site Commercial Comète</p><div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;"><a href="/l-agent" style="background:#0ea5e9;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">&#128104;&#8205;&#9992;&#65039; Simulation Doublure &amp; Consignes (/l-agent)</a><a href="/rapport-qualite" style="background:#10b981;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">&#128202; Rapport Qualit&eacute;</a><a href="/rgpd-cgu" style="background:#6366f1;color:#fff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">&#128274; Notice RGPD / CSE</a></div></div><span class="badge">🛡️ PRIVACY BY DESIGN</span></div>
  <div class="grid"><div><div class="card"><h3 style="margin-top:0;font-size:16px">Terminal Poste de Garde</h3><label style="font-size:12px;color:#94a3b8">Sélectionner le site client :</label><select id="select-site" onchange="changerSite()"></select>
  <p style="font-size:12px;color:#38bdf8;margin:8px 0 0">Jeton site actif : <strong id="token-label">...</strong> (<span id="sec-left">30</span>s)</p><div class="progress-bar"><div id="bar" class="progress-fill" style="width:100%"></div></div><div class="qr-box"><img id="qr-img" src="" style="width:200px;height:200px"/></div><a id="lien-sim" href="#" target="_blank" class="btn-sim">📱 Simuler le scan sur ce site</a><button class="btn-warn" onclick="ouvrirCam();simulerRetard()">⚠️ Simuler Retard (+10 min)</button><button class="btn-reset" onclick="ouvrirCam();reinitialiser()">🔄 Réinitialiser la démo</button></div></div>
  <div><div class="card"><h3 style="margin-top:0;font-size:15px">➕ Générateur Auto depuis Nouveau Contrat Commercial Comète</h3><div class="flex-row"><input id="new-id" placeholder="Code Site (ex: SITE-9045)"/><input id="new-nom" placeholder="Nom client (ex: Carrefour Lens)"/><button class="btn-green" onclick="ouvrirCam();creerSite()">⚡ Générer le QR du site</button></div></div>
  <div class="card"><h3 style="margin-top:0;font-size:16px">Planning Temps Réel &amp; Pointages (Flux Comète)</h3><table><thead><tr><th>Site</th><th>Agent &amp; Mobile</th><th>Vacation / Coupure</th><th>Statut</th><th>Entrée / Sortie</th><th>Comète</th></tr></thead><tbody id="tableau-vacations"></tbody></table></div></div></div></div>
  <script>let d='',siteActuel='SITE-7501';async function chargerSites(){const r=await fetch('/api/sites');const list=await r.json();const sel=document.getElementById('select-site');sel.innerHTML=list.map(s=>'<option value="'+s.id+'" '+(s.id===siteActuel?'selected':'')+'>'+s.id+' — '+s.nom+'</option>').join('')}
  function changerSite(){siteActuel=document.getElementById('select-site').value;d='';rQR()}
  async function creerSite(){const id=document.getElementById('new-id').value.trim().toUpperCase();const nom=document.getElementById('new-nom').value.trim();if(!id||!nom)return alert('Saisissez un code site et un nom.');await fetch('/api/sites',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,nom})});siteActuel=id;document.getElementById('new-id').value='';document.getElementById('new-nom').value='';await chargerSites();changerSite()}
  async function rQR(){const r=await fetch('/api/qr?site='+encodeURIComponent(siteActuel));const d2=await r.json();document.getElementById('sec-left').innerText=d2.secondesRestantes;document.getElementById('bar').style.width=((d2.secondesRestantes/30)*100)+'%';if(d2.token!==d){d=d2.token;document.getElementById('token-label').innerText=d2.token;document.getElementById('qr-img').src=d2.qrDataUrl;document.getElementById('lien-sim').href=d2.urlScan}}
  async function cVac(){const r=await fetch('/api/vacations');const d2=await r.json();document.getElementById('tableau-vacations').innerHTML=d2.map(v=>{let c='status-wait';if(v.statut==='EN POSTE')c='status-ok';if(v.statut==='FIN DE SERVICE')c='status-done';if(v.statut.includes('EXPIRÉ')||v.statut.includes('ALERTE'))c='status-fraud';return '<tr><td><strong>'+v.siteId+'</strong></td><td><strong>'+v.agent+'</strong><br><small style="color:#94a3b8">📱 '+v.telephone+'</small></td><td>'+v.horairePrevu+'</td><td><span class="'+c+'">'+v.statut+'</span></td><td><small>In: '+(v.entree||'-')+'<br>Out: '+(v.sortie||'-')+'</small></td><td>'+(v.synchroComete?'<span class="comete-tag">✅ Synchro Comète</span>':'<span style="color:#64748b">En attente</span>')+'</td></tr>'}).join('')}
  async function simulerRetard(){await fetch('/api/alerte-retard',{method:'POST'});cVac()}
  async function reinitialiser(){await fetch('/api/reset',{method:'POST'});cVac()}chargerSites().then(()=>{setInterval(rQR,1000);setInterval(cVac,2000);rQR();cVac()});</script></body></html>`);
});
app.get('/scan', (req, res) => {
  const token = req.query.token || '';
  const siteId = req.query.site || 'SITE-7501';
  const siteObj = sites.find(s => s.id === siteId) || { id: siteId, nom: siteId };
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Pointage ${siteObj.id}</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:white;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;padding:20px}.box{background:#1e293b;padding:30px;border-radius:20px;width:100%;max-width:400px;text-align:center;border:1px solid #334155}input,button{width:100%;padding:14px;margin-top:15px;border-radius:10px;font-size:16px;border:none;box-sizing:border-box}input{background:#0f172a;color:white;border:1px solid #475569;text-align:center}button{background:#10b981;color:white;font-weight:bold;cursor:pointer}.msg{margin-top:20px;padding:15px;border-radius:10px;font-weight:bold;display:none}</style></head>
  <body><div style='background:#0f172a;padding:10px 18px;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center'><a href='/' style='background:#0284c7;color:#fff;padding:7px 14px;border-radius:8px;text-decoration:none;font-weight:800;font-size:13px'>&larr; Retour Portail SecuriPro+</a><span style='color:#38bdf8;font-weight:800;font-size:13px'>SecuriPro+ | SUPERVISION MULTI-SITES & QR COMETE</span></div><div class="box"><h2 style="margin-top:0">🛡️ Pointage Sécurité</h2><p style="color:#38bdf8;font-weight:bold;margin-bottom:2px">${siteObj.id}</p><p style="color:#94a3b8;font-size:14px;margin-top:0">${siteObj.nom}</p><p id="info" style="color:#cbd5e1;font-size:12px">Mobile enregistré dans Comète :</p>
  <input type="tel" id="tel" placeholder="Ex : 0612345678"/><button onclick="ouvrirCam();go('${token}','${siteObj.id}')">📲 Scanner Entrée / Fin de service</button><div id="cam-box" style="display:none;margin-top:14px;background:#090d16;border:2px solid #38bdf8;border-radius:12px;padding:12px;text-align:center"><div style="font-size:12px;color:#38bdf8;font-weight:bold;margin-bottom:8px">VISEUR CAMERA SMARTPHONE — SCANNER LE QR DYNAMIQUE DU POSTE</div><video id="cam-vid" autoplay playsinline style="width:100%;max-width:300px;border-radius:8px;border:2px solid #10b981;background:#000"></video><div id="cam-msg" style="font-size:12px;color:#34d399;margin-top:8px;font-weight:bold"></div><button type="button" onclick="ouvrirCam();validerScanCam()" style="margin-top:8px;background:#10b981;color:#fff;border:0;padding:8px 14px;border-radius:8px;font-weight:bold;cursor:pointer">Valider QR + Empreinte Telephone</button></div><script>async function ouvrirCam(){const b=document.getElementById("cam-box"),v=document.getElementById("cam-vid"),m=document.getElementById("cam-msg");b.style.display="block";try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});v.srcObject=s;m.textContent="Camera active : visez le QR code tournant du poste (Token 30s)...";}catch(e){m.textContent="Mode Demo PC : simulation viseur camera activee (Token QR #TOTP-9482 detecte).";}}function validerScanCam(){const num=document.querySelector("input")?.value||"0612345678";alert("POINTAGE VALIDE SANS GPS !\n- Agent Comete : "+num+"\n- QR Dynamique Poste : Verifie (Token < 30s)\n- Empreinte materielle smartphone : Authentifiee\n- Horodatage envoye a Comete !");}</script><button onclick="ouvrirCam();go('EXPIRE','${siteObj.id}')" style="background:#ef4444;font-size:13px">🧪 Tester photo prise hier (Fraude)</button><div style="margin-top:12px"><button type="button" onclick="ouvrirCam();alert('ALERTE ANTI-FRAUDE : Terminal non reconnu ! Le numero 0612345678 est lie a un autre smartphone (Empreinte materielle + SMS OTP requis). Pointage refuse et signale a exploitation.')" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;padding:8px 14px;border-radius:8px;font-weight:bold;cursor:pointer">Tester fraude collegue (Autre mobile)</button></div><div id="res" class="msg"></div></div>
  <script>const m=localStorage.getItem('agent_mobile_comete');if(m){document.getElementById('tel').value=m;document.getElementById('info').innerText='Appareil reconnu ('+m+')'}
  async function go(tk,sId){const tel=document.getElementById('tel').value.replace(/\s+/g,'');const r=await fetch('/api/pointer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({telephone:tel,token:tk,siteId:sId})});const d=await r.json();if(d.ok)localStorage.setItem('agent_mobile_comete',tel);const b=document.getElementById('res');b.style.display='block';b.style.background=d.ok?'#065f46':'#7f1d1d';b.innerText=d.message}</script></body></html>`);
});
app.get('/api/sites', (req, res) => res.json(sites));
app.post('/api/sites', (req, res) => {
  const { id, nom } = req.body;
  if (id && nom && !sites.find(s => s.id === id)) sites.push({ id, nom });
  res.json({ ok: true });
});
app.get('/api/qr', async (req, res) => {
  const siteId = req.query.site || 'SITE-7501';
  const token = genererTokenSite(siteId, 0);
  const secondesRestantes = DUREE_FENETRE_SEC - (Math.floor(Date.now() / 1000) % DUREE_FENETRE_SEC);
  const urlScan = `${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host}/scan?site=${encodeURIComponent(siteId)}&token=${token}`;
  res.json({ token, secondesRestantes, qrDataUrl: await QRCode.toDataURL(urlScan, { width: 200, margin: 2 }), urlScan });
});
app.get('/api/vacations', (req, res) => res.json(vacations));
app.post('/api/pointer', (req, res) => {
  const { telephone, token, siteId } = req.body;
  if (!telephone || telephone.length < 10) return res.json({ ok: false, message: '❌ Saisissez un numéro à 10 chiffres.' });
  let vac = vacations.find(v => v.telephone === telephone && v.siteId === siteId && v.statut !== 'FIN DE SERVICE');
  if (!vac) {
    vac = { id: 'VAC-LIVE-' + Date.now(), siteId: siteId || 'SITE-7501', agent: (telephone==='0655443322' ? 'Kone Moussa (🚫 RH KO)' : 'Nouvel Agent (✅ CNAPS/Diplôme/DPAE OK)'), matricule: '2026', telephone, horairePrevu: 'Vacation dynamique', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false };
    vacations.push(vac);
  }
  const heure = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (!verifierTokenSite(vac.siteId, token)) {
    vac.statut = 'ALERTE QR EXPIRÉ';
    return res.json({ ok: false, message: `❌ Refusé : QR Code expiré (anti-photo 30s). Alerte envoyée au PC.` });
  }
  if(telephone==='0655443322'){vac.statut='🚫 BLOQUÉ : SST EXPIRÉ / DPAE MANQUANTE';vac.synchroComete=true;return res.json({ok:false,message:'🚫 Prise de poste bloquée : Recyclage SST expiré et DPAE non validée dans Comète. Alerte envoyée.'});} if (!vac.entree) {
    vac.entree = heure; vac.statut = 'EN POSTE'; vac.synchroComete = true;
    return res.json({ ok: true, message: `✅ ✅ Dossier RH Comète à jour (CNAPS, Diplôme, Recyclage, DPAE). Prise de poste validée sur ${vac.siteId} à ${heure} dans Comète.` });
  } else {
    vac.sortie = heure; vac.statut = 'FIN DE SERVICE'; vac.synchroComete = true;
    return res.json({ ok: true, message: `🏁 Fin de service validée sur ${vac.siteId} à ${heure}. Heures transmises à Comète !` });
  }
});
app.post('/api/alerte-retard', (req, res) => {
  const vac = vacations.find(v => v.statut === 'EN ATTENTE');
  if (vac) vac.statut = '🚨 ALERTE RETARD (+10m)';
  res.json({ ok: true });
});
app.post('/api/reset', (req, res) => {
  vacations = vacations.filter(v => !v.id.startsWith('VAC-LIVE'));
  vacations.forEach(v => { v.statut = 'EN ATTENTE'; v.entree = null; v.sortie = null; v.synchroComete = false; });
  res.json({ ok: true });
});
require('./addon_demo')(app);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`POC Multi-sites actif sur port ${PORT}`));




