const express = require('express');
const crypto = require('crypto');
const QRCode = require('qrcode');
const app = express();
app.use(express.json());
const SECRET_SITE = 'CLE_SECRETE_POSTE_7501_2026';
const DUREE_FENETRE_SEC = 30;
const SITE_DEMO = { id: 'SITE-7501', nom: 'Entrepôt Logistique Nord - Poste de Garde A' };
let vacations = [
  { id: 'VAC-01', agent: 'Dupont Jean', matricule: '1042', telephone: '0612345678', horairePrevu: '08:00 - 12:00 (Coupure 1/2)', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false },
  { id: 'VAC-02', agent: 'Dupont Jean', matricule: '1042', telephone: '0612345678', horairePrevu: '16:00 - 20:00 (Coupure 2/2)', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false },
  { id: 'VAC-03', agent: 'Martin Sarah', matricule: '1088', telephone: '0698765432', horairePrevu: '06:00 - 14:00 (Poste continu)', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false }
];
function genererTokenDynamique(offset = 0) {
  const tranche = Math.floor(Date.now() / 1000 / DUREE_FENETRE_SEC) + offset;
  return crypto.createHmac('sha256', SECRET_SITE).update(`${SITE_DEMO.id}:${tranche}`).digest('hex').slice(0, 12).toUpperCase();
}
function verifierToken(t) { return t && (t === genererTokenDynamique(0) || t === genererTokenDynamique(-1)); }
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>POC Innovation - Cycle Complet Comète</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:25px}.container{max-width:1180px;margin:auto}.header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:15px;margin-bottom:25px}.badge{background:#059669;padding:6px 14px;border-radius:20px;font-size:13px;font-weight:bold}.grid{display:grid;grid-template-columns:330px 1fr;gap:22px}.card{background:#1e293b;border-radius:16px;padding:22px;border:1px solid #334155}.qr-box{text-align:center;background:white;padding:12px;border-radius:12px;margin:12px 0}.progress-bar{width:100%;height:8px;background:#334155;border-radius:10px;overflow:hidden;margin-top:8px}.progress-fill{height:100%;background:#38bdf8;transition:width 0.5s linear}table{width:100%;border-collapse:collapse;margin-top:10px}th,td{text-align:left;padding:12px;border-bottom:1px solid #334155;font-size:14px}th{color:#94a3b8;font-size:12px;text-transform:uppercase}.status-ok{background:#065f46;color:#34d399;padding:4px 9px;border-radius:8px;font-weight:bold;font-size:11px}.status-done{background:#1e3a8a;color:#93c5fd;padding:4px 9px;border-radius:8px;font-weight:bold;font-size:11px}.status-wait{background:#78350f;color:#fbbf24;padding:4px 9px;border-radius:8px;font-weight:bold;font-size:11px}.status-fraud{background:#7f1d1d;color:#fca5a5;padding:4px 9px;border-radius:8px;font-weight:bold;font-size:11px}button,a.btn-sim{display:block;text-align:center;text-decoration:none;background:#3b82f6;color:white;border:none;padding:10px 14px;border-radius:8px;cursor:pointer;font-weight:bold;margin-top:8px;font-size:13px}.btn-warn{background:#d97706;width:100%}.btn-reset{background:#475569;width:100%}.comete-tag{color:#38bdf8;font-weight:bold;font-size:12px}</style></head>
  <body><div class="container"><div class="header"><div><h1 style="margin:0;font-size:22px">Supervision Exploitation : Entrée, Sortie, Coupures &amp; Alertes Retard</h1><p style="color:#94a3b8;margin:4px 0 0;font-size:14px">100 % Conforme CNIL (Sans GPS) • QR Dynamique 30s • Synchro Temps Réel Comète</p></div><span class="badge">🛡️ PRIVACY BY DESIGN</span></div>
  <div class="grid"><div class="card"><h3 style="margin-top:0">Terminal Poste de Garde</h3><p style="font-size:13px;color:#cbd5e1;margin-bottom:4px"><strong>Site :</strong> ${SITE_DEMO.nom}</p><p style="font-size:13px;color:#38bdf8;margin-top:0">Jeton actif : <strong id="token-label">...</strong> (<span id="sec-left">30</span>s)</p><div class="progress-bar"><div id="bar" class="progress-fill" style="width:100%"></div></div><div class="qr-box"><img id="qr-img" src="" style="width:220px;height:220px"/></div><a id="lien-sim" href="#" target="_blank" class="btn-sim">📱 Simuler le scan agent</a><button class="btn-warn" onclick="simulerRetard()">⚠️ Simuler Retard / Absence (+10 min)</button><button class="btn-reset" onclick="reinitialiser()">🔄 Réinitialiser la démo</button></div>
  <div class="card"><h3 style="margin-top:0">Planning Temps Réel &amp; Pointages (Flux Comète)</h3><table><thead><tr><th>Agent &amp; Mobile</th><th>Vacation / Coupure</th><th>Statut</th><th>Entrée / Sortie</th><th>Comète</th></tr></thead><tbody id="tableau-vacations"></tbody></table></div></div></div>
  <script>let d='';async function rQR(){const r=await fetch('/api/qr');const d2=await r.json();document.getElementById('sec-left').innerText=d2.secondesRestantes;document.getElementById('bar').style.width=((d2.secondesRestantes/30)*100)+'%';if(d2.token!==d){d=d2.token;document.getElementById('token-label').innerText=d2.token;document.getElementById('qr-img').src=d2.qrDataUrl;document.getElementById('lien-sim').href=d2.urlScan}}
  async function cVac(){const r=await fetch('/api/vacations');const d2=await r.json();document.getElementById('tableau-vacations').innerHTML=d2.map(v=>{let c='status-wait';if(v.statut==='EN POSTE')c='status-ok';if(v.statut==='FIN DE SERVICE')c='status-done';if(v.statut.includes('EXPIRÉ')||v.statut.includes('ALERTE'))c='status-fraud';return '<tr><td><strong>'+v.agent+'</strong><br><small style="color:#94a3b8">📱 '+v.telephone+'</small></td><td>'+v.horairePrevu+'</td><td><span class="'+c+'">'+v.statut+'</span></td><td><small>In: '+(v.entree||'-')+'<br>Out: '+(v.sortie||'-')+'</small></td><td>'+(v.synchroComete?'<span class="comete-tag">✅ Synchro Comète</span>':'<span style="color:#64748b">En attente</span>')+'</td></tr>'}).join('')}
  async function simulerRetard(){await fetch('/api/alerte-retard',{method:'POST'});cVac()}
  async function reinitialiser(){await fetch('/api/reset',{method:'POST'});cVac()}setInterval(rQR,1000);setInterval(cVac,2000);rQR();cVac();</script></body></html>`);
});
app.get('/scan', (req, res) => {
  const token = req.query.token || '';
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Pointage Prise / Fin de Poste</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:white;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;padding:20px}.box{background:#1e293b;padding:30px;border-radius:20px;width:100%;max-width:400px;text-align:center;border:1px solid #334155}input,button{width:100%;padding:14px;margin-top:15px;border-radius:10px;font-size:16px;border:none;box-sizing:border-box}input{background:#0f172a;color:white;border:1px solid #475569;text-align:center}button{background:#10b981;color:white;font-weight:bold;cursor:pointer}.msg{margin-top:20px;padding:15px;border-radius:10px;font-weight:bold;display:none}</style></head>
  <body><div class="box"><h2 style="margin-top:0">🛡️ Pointage Sécurité</h2><p style="color:#94a3b8;font-size:14px">${SITE_DEMO.nom}</p><p id="info" style="color:#38bdf8;font-size:12px">Mobile enregistré dans Comète :</p>
  <input type="tel" id="tel" placeholder="Ex : 0612345678"/><button onclick="go('${token}')">📲 Scanner Entrée / Fin de service</button><button onclick="go('EXPIRE')" style="background:#ef4444;font-size:13px">🧪 Tester photo prise hier (Fraude)</button><div id="res" class="msg"></div></div>
  <script>const m=localStorage.getItem('agent_mobile_comete');if(m){document.getElementById('tel').value=m;document.getElementById('info').innerText='Appareil reconnu ('+m+')'}
  async function go(tk){const tel=document.getElementById('tel').value.replace(/\s+/g,'');const r=await fetch('/api/pointer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({telephone:tel,token:tk})});const d=await r.json();if(d.ok)localStorage.setItem('agent_mobile_comete',tel);const b=document.getElementById('res');b.style.display='block';b.style.background=d.ok?'#065f46':'#7f1d1d';b.innerText=d.message}</script></body></html>`);
});
app.get('/api/qr', async (req, res) => {
  const token = genererTokenDynamique(0);
  const secondesRestantes = DUREE_FENETRE_SEC - (Math.floor(Date.now() / 1000) % DUREE_FENETRE_SEC);
  const urlScan = `${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host}/scan?site=${SITE_DEMO.id}&token=${token}`;
  res.json({ token, secondesRestantes, qrDataUrl: await QRCode.toDataURL(urlScan, { width: 240, margin: 2 }), urlScan });
});
app.get('/api/vacations', (req, res) => res.json(vacations));
app.post('/api/pointer', (req, res) => {
  const { telephone, token } = req.body;
  if (!telephone || telephone.length < 10) return res.json({ ok: false, message: '❌ Saisissez un numéro à 10 chiffres.' });
  let vac = vacations.find(v => v.telephone === telephone && v.statut !== 'FIN DE SERVICE');
  if (!vac) {
    vac = { id: 'VAC-LIVE', agent: 'Agent Démo Live', matricule: '2026', telephone, horairePrevu: 'Vacation en cours', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false };
    vacations.push(vac);
  }
  const heure = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (!verifierToken(token)) {
    vac.statut = 'ALERTE QR EXPIRÉ';
    return res.json({ ok: false, message: `❌ Refusé : QR Code expiré (anti-photo 30s). Alerte envoyée au PC.` });
  }
  if (!vac.entree) {
    vac.entree = heure; vac.statut = 'EN POSTE'; vac.synchroComete = true;
    return res.json({ ok: true, message: `✅ Prise de poste validée à ${heure} (${vac.horairePrevu}) dans Comète.` });
  } else {
    vac.sortie = heure; vac.statut = 'FIN DE SERVICE'; vac.synchroComete = true;
    return res.json({ ok: true, message: `🏁 Fin de service validée à ${heure} (${vac.horairePrevu}). Heures transmises à Comète !` });
  }
});
app.post('/api/alerte-retard', (req, res) => {
  const vac = vacations.find(v => v.statut === 'EN ATTENTE');
  if (vac) vac.statut = '🚨 ALERTE RETARD (+10m)';
  res.json({ ok: true });
});
app.post('/api/reset', (req, res) => {
  vacations = vacations.filter(v => v.id !== 'VAC-LIVE');
  vacations.forEach(v => { v.statut = 'EN ATTENTE'; v.entree = null; v.sortie = null; v.synchroComete = false; });
  res.json({ ok: true });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`POC complet actif sur port ${PORT}`));
