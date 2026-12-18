�const express = require('express');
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
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>POC Innovation - Multi-Sites &amp; Comète</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:22px}.container{max-width:1200px;margin:auto}.header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:14px;margin-bottom:20px}.badge{background:#059669;padding:6px 14px;border-radius:20px;font-size:13px;font-weight:bold}.grid{display:grid;grid-template-columns:340px 1fr;gap:20px}.card{background:#1e293b;border-radius:16px;padding:20px;border:1px solid #334155;margin-bottom:18px}.qr-box{text-align:center;background:white;padding:10px;border-radius:12px;margin:10px 0}.progress-bar{width:100%;height:7px;background:#334155;border-radius:10px;overflow:hidden;margin-top:6px}.progress-fill{height:100%;background:#38bdf8;transition:width 0.5s linear}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{text-align:left;padding:11px;border-bottom:1px solid #334155;font-size:13px}th{color:#94a3b8;font-size:11px;text-transform:uppercase}.status-ok{background:#065f46;color:#34d399;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}.status-done{background:#1e3a8a;color:#93c5fd;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}.status-wait{background:#78350f;color:#fbbf24;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}.status-fraud{background:#7f1d1d;color:#fca5a5;padding:4px 8px;border-radius:7px;font-weight:bold;font-size:11px}select,input,button,a.btn-sim{width:100%;padding:9px 12px;margin-top:8px;border-radius:8px;font-size:13px;box-sizing:border-box}select,input{background:#0f172a;color:white;border:1px solid #475569}button,a.btn-sim{display:block;text-align:center;text-decoration:none;background:#3b82f6;color:white;border:none;cursor:pointer;font-weight:bold}.btn-green{background:#059669}.btn-warn{background:#d97706}.btn-reset{background:#475569}.comete-tag{color:#38bdf8;font-weight:bold;font-size:12px}.flex-row{display:flex;gap:10px}.flex-row input{margin-top:0}.flex-row button{margin-top:0;width:220px}</style></head>
  <body><div class="container"><div class="header"><div><h1 style="margin:0;font-size:21px">Supervision Multi-Sites : Génération Auto QR &amp; Synchro Comète</h1><p style="color:#94a3b8;margin:4px 0 0;font-size:13px">Badge Carte Pro (ou Mobile secours sans GPS ⬢ CNIL) ⬢ Dossier Contrôle CNAPS disponible sur site</p></div><span class="badge">�x:�️ PRIVACY BY DESIGN ⬢ PTI READY</span> <a href="/rapport-qualite" target="_blank" style="background:#dc2626;color:white;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:bold;text-decoration:none;margin-left:8px">�xa� Urgence &amp; Rapport Qualité</a> <a href="/formation-avatar" target="_blank" style="background:#3b82f6;color:white;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:bold;text-decoration:none;margin-left:6px">�x� Avatar Formation</a></div>
  <div class="grid"><div><div class="card"><h3 style="margin-top:0;font-size:16px">�x�️ Terminal PC (<100��) + Main Courante (MCE)</h3><label style="font-size:12px;color:#94a3b8">Sélectionner le site client :</label><select id="select-site" onchange="changerSite()"></select>
  <p style="font-size:12px;color:#38bdf8;margin:8px 0 0">Jeton site actif : <strong id="token-label">...</strong> (<span id="sec-left">30</span>s)</p><div class="progress-bar"><div id="bar" class="progress-fill" style="width:100%"></div></div><div class="qr-box"><img id="qr-img" src="" style="width:200px;height:200px"/></div><a id="lien-sim" href="#" target="_blank" class="btn-sim">�x� �x� Scan Badge / Carte Secours PC / Mobile</a><button class="btn-warn" onclick="simulerRetard()">�a�️ �x� Valider Point Ronde (NFC/QR) + MCE</button><button class="btn-reset" onclick="reinitialiser()">�x Réinitialiser la démo</button></div></div>
  <div><div class="card"><h3 style="margin-top:0;font-size:15px">�~" Générateur Auto depuis Nouveau Contrat Commercial Comète</h3><div class="flex-row"><input id="new-id" placeholder="Code Site (ex: SITE-9045)"/><input id="new-nom" placeholder="Nom client (ex: Carrefour Lens)"/><button class="btn-green" onclick="creerSite()">�a� Générer le QR du site</button></div></div>
  <div class="card"><h3 style="margin-top:0;font-size:16px">Planning Temps Réel &amp; Pointages (Flux Comète)</h3><table><thead><tr><th>Site</th><th>Agent &amp; Mobile</th><th>Vacation / Coupure</th><th>Statut</th><th>Entrée / Sortie</th><th>Comète</th></tr></thead><tbody id="tableau-vacations"></tbody></table></div></div></div></div>
  <script>let d='',siteActuel='SITE-7501';async function chargerSites(){const r=await fetch('/api/sites');const list=await r.json();const sel=document.getElementById('select-site');sel.innerHTML=list.map(s=>'<option value="'+s.id+'" '+(s.id===siteActuel?'selected':'')+'>'+s.id+' � '+s.nom+'</option>').join('')}
  function changerSite(){siteActuel=document.getElementById('select-site').value;d='';rQR()}
  async function creerSite(){const id=document.getElementById('new-id').value.trim().toUpperCase();const nom=document.getElementById('new-nom').value.trim();if(!id||!nom)return alert('Saisissez un code site et un nom.');await fetch('/api/sites',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,nom})});siteActuel=id;document.getElementById('new-id').value='';document.getElementById('new-nom').value='';await chargerSites();changerSite()}
  async function rQR(){const r=await fetch('/api/qr?site='+encodeURIComponent(siteActuel));const d2=await r.json();document.getElementById('sec-left').innerText=d2.secondesRestantes;document.getElementById('bar').style.width=((d2.secondesRestantes/30)*100)+'%';if(d2.token!==d){d=d2.token;document.getElementById('token-label').innerText=d2.token;document.getElementById('qr-img').src=d2.qrDataUrl;document.getElementById('lien-sim').href=d2.urlScan}}
  async function cVac(){const r=await fetch('/api/vacations');const d2=await r.json();document.getElementById('tableau-vacations').innerHTML=d2.map(v=>{let c='status-wait';if(v.statut==='EN POSTE')c='status-ok';if(v.statut==='FIN DE SERVICE')c='status-done';if(v.statut.includes('EXPIR�0')||v.statut.includes('ALERTE'))c='status-fraud';return '<tr><td><strong>'+v.siteId+'</strong></td><td><strong>'+v.agent+'</strong><br><small style="color:#94a3b8">�x� '+v.telephone+'</small></td><td>'+v.horairePrevu+'</td><td><span class="'+c+'">'+v.statut+'</span></td><td><small>In: '+(v.entree||'-')+'<br>Out: '+(v.sortie||'-')+'</small></td><td>'+(v.synchroComete?'<span class="comete-tag">�S& Synchro Comète</span>':'<span style="color:#64748b">En attente</span>')+'</td></tr>'}).join('')}
  async function simulerRetard(){await fetch('/api/alerte-retard',{method:'POST'});cVac()}
  async function reinitialiser(){await fetch('/api/reset',{method:'POST'});cVac()}chargerSites().then(()=>{setInterval(rQR,1000);setInterval(cVac,2000);rQR();cVac()});</script><div style="text-align:center;margin-top:16px;font-size:12px;color:#94a3b8">�x:�️ Solution conforme RGPD / CNIL (Sans GPS) ⬢ <a href="/rgpd-cgu" target="_blank" style="color:#38bdf8">Consulter la Notice RGPD, CSE &amp; CGU Agents</a></div></body></html>`);
});
app.get('/scan', (req, res) => {
  const token = req.query.token || '';
  const siteId = req.query.site || 'SITE-7501';
  const siteObj = sites.find(s => s.id === siteId) || { id: siteId, nom: siteId };
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Pointage ${siteObj.id}</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:white;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;padding:20px}.box{background:#1e293b;padding:30px;border-radius:20px;width:100%;max-width:400px;text-align:center;border:1px solid #334155}input,button{width:100%;padding:14px;margin-top:15px;border-radius:10px;font-size:16px;border:none;box-sizing:border-box}input{background:#0f172a;color:white;border:1px solid #475569;text-align:center}button{background:#10b981;color:white;font-weight:bold;cursor:pointer}.msg{margin-top:20px;padding:15px;border-radius:10px;font-weight:bold;display:none}</style></head>
  <body><div class="box"><h2 style="margin-top:0">�x:�️ Pointage Sécurité</h2><p style="color:#38bdf8;font-weight:bold;margin-bottom:2px">${siteObj.id}</p><p style="color:#94a3b8;font-size:14px;margin-top:0">${siteObj.nom}</p><p id="info" style="color:#cbd5e1;font-size:12px">Mode : �x�� Badge Carte Pro ou �x� Mobile (secours oubli) :</p>
  <input type="tel" id="tel" placeholder="N° Badge Carte Pro ou Mobile (ex: 0612345678)"/><button onclick="go('${token}','${siteObj.id}')">�x� Scanner Entrée / Fin de service</button><button onclick="go('EXPIRE','${siteObj.id}')" style="background:#ef4444;font-size:13px">�x�� Tester photo prise hier (Fraude)</button><div id="res" class="msg"></div></div>
  <script>const m=localStorage.getItem('agent_mobile_comete');if(m){document.getElementById('tel').value=m;document.getElementById('info').innerText='Appareil reconnu ('+m+')'}
  async function go(tk,sId){const tel=document.getElementById('tel').value.replace(/\s+/g,'');const r=await fetch('/api/pointer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({telephone:tel,token:tk,siteId:sId})});const d=await r.json();if(d.ok)localStorage.setItem('agent_mobile_comete',tel);const b=document.getElementById('res');b.style.display='block';b.style.background=d.ok?'#065f46':'#7f1d1d';b.innerText=d.message}</script><div style="text-align:center;margin-top:16px;font-size:12px;color:#94a3b8">�x:�️ Solution conforme RGPD / CNIL (Sans GPS) ⬢ <a href="/rgpd-cgu" target="_blank" style="color:#38bdf8">Consulter la Notice RGPD, CSE &amp; CGU Agents</a></div></body></html>`);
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
  if (!telephone || telephone.length < 10) return res.json({ ok: false, message: '�R Saisissez un numéro à 10 chiffres.' });
  let vac = vacations.find(v => v.telephone === telephone && v.siteId === siteId && v.statut !== 'FIN DE SERVICE');
  if (!vac) {
    vac = { id: 'VAC-LIVE-' + Date.now(), siteId: siteId || 'SITE-7501', agent: (telephone==='0655443322' ? 'Kone Moussa (�xa� RH KO)' : 'Nouvel Agent (�S& CNAPS/Diplôme/DPAE OK)'), matricule: '2026', telephone, horairePrevu: 'Vacation dynamique', statut: 'EN ATTENTE', entree: null, sortie: null, synchroComete: false };
    vacations.push(vac);
  }
  const heure = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (!verifierTokenSite(vac.siteId, token)) {
    vac.statut = 'ALERTE QR EXPIR�0';
    return res.json({ ok: false, message: `�R Refusé : QR Code expiré (anti-photo 30s). Alerte envoyée au PC.` });
  }
  if(telephone==='0655443322'){vac.statut='�xa� BLOQU�0 : SST EXPIR�0 / DPAE MANQUANTE';vac.synchroComete=true;return res.json({ok:false,message:'�xa� Prise de poste bloquée : Recyclage SST expiré et DPAE non validée dans Comète. Alerte envoyée.'});} if (!vac.entree) {
    vac.entree = heure; vac.statut = 'EN POSTE'; vac.synchroComete = true;
    return res.json({ ok: true, message: `�S& �S& �x�� Badge/Mobile reconnu ⬢ Dossier Contrôle CNAPS (Carte Pro, Diplômes, Recyclage, DPAE) mis à disposition chez le client. Prise de poste validée sur ${vac.siteId} à ${heure} dans Comète.` });
  } else {
    vac.sortie = heure; vac.statut = 'FIN DE SERVICE'; vac.synchroComete = true;
    return res.json({ ok: true, message: `�x�� Fin de service validée sur ${vac.siteId} à ${heure}. Heures transmises à Comète !` });
  }
});
app.post('/api/alerte-retard', (req, res) => {
  const vac = vacations.find(v => v.statut === 'EN ATTENTE');
  if (vac) vac.statut = '�xa� �x� Ronde validée (Point sensible + MCE)';
  res.json({ ok: true });
});
app.post('/api/reset', (req, res) => {
  vacations = vacations.filter(v => !v.id.startsWith('VAC-LIVE'));
  vacations.forEach(v => { v.statut = 'EN ATTENTE'; v.entree = null; v.sortie = null; v.synchroComete = false; });
  res.json({ ok: true });
});
app.get('/rapport-qualite', (req, res) => res.send('<html><body style="font-family:sans-serif;background:#0f172a;color:#fff;padding:30px"><h1>�x` Rapport Qualité Quotidien &amp; Urgences Multi-Sites</h1><div style="background:#1e293b;padding:20px;border-radius:12px;border:1px solid #334155"><p>�S& <b>Taux de réalisation des rondes :</b> 98.5 % (Points sensibles contrôlés)</p><p>�x:�️ <b>Conformité CNAPS / DPAE agents :</b> 100 % validée au scan</p><p>�x � <b>Supervision PTI / DATI (Sites Isolés) :</b> Couplage prise de poste �  boîtier PTI actif ⬢ Remontée auto perte de verticalité / SOS vers astreinte</p><p>�xa� <b>Alertes Urgence Multi-Sites :</b> Transmission instantanée par lien sécurisé aux Responsables Exploitation &amp; Astreinte</p><a href="/" style="color:#38bdf8">� � Retour Supervision</a></div><div style="text-align:center;margin-top:16px;font-size:12px;color:#94a3b8">�x:�️ Solution conforme RGPD / CNIL (Sans GPS) ⬢ <a href="/rgpd-cgu" target="_blank" style="color:#38bdf8">Consulter la Notice RGPD, CSE &amp; CGU Agents</a></div></body></html>')); app.get('/formation-avatar', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Simulation & Avatar Formateur</title>
  <style>body{font-family:'Segoe UI',sans-serif;background:#0f172a;color:#fff;margin:0;padding:24px}.wrap{max-width:920px;margin:auto;background:#1e293b;padding:24px;border-radius:16px;border:1px solid #38bdf8}.map{position:relative;height:210px;background:#0f172a;border:2px dashed #334155;border-radius:12px;margin:18px 0;overflow:hidden}.pt{position:absolute;padding:8px 12px;background:#1e293b;border:1px solid #475569;border-radius:8px;font-size:12px;font-weight:bold;text-align:center}.avatar{position:absolute;font-size:38px;transition:all 1.2s ease-in-out;z-index:10;filter:drop-shadow(0 0 8px #38bdf8)}.panel{background:#0f172a;padding:18px;border-radius:12px;border:1px solid #334155}button{background:#3b82f6;color:#fff;border:none;padding:11px 18px;border-radius:8px;font-weight:bold;cursor:pointer;margin:5px 5px 0 0;font-size:13px}.btn-ok{background:#059669}.btn-choice{display:block;width:100%;text-align:left;background:#1e293b;border:1px solid #475569;margin-top:8px}.btn-choice:hover{border-color:#38bdf8;background:#172554}</style></head>
  <body><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">�x� Simulation Terrain &amp; Avatar Coach Sécurité</h2><a href="/" style="color:#38bdf8;font-size:13px">� � Retour Supervision</a></div>
  <p style="color:#94a3b8;font-size:13px;margin:6px 0">L'avatar se déplace sur le plan du site, vocalise les consignes et valide les réflexes de l'agent avant prise de poste.</p>
  <button class="btn-ok" onclick="demarrer()">��️ Lancer la Simulation Complète (4 étapes)</button>
  <button onclick="parler()">�x` Répéter la consigne vocale</button>
  <div class="map">
    <div id="av" class="avatar" style="left:45px;top:65px">�x�⬍�"️</div>
    <div class="pt" style="left:25px;top:125px">�x�️ 1. Poste de Garde<br><small style="color:#34d399">Badge + CNAPS</small></div>
    <div class="pt" style="left:255px;top:25px">�a� 2. Local TGBT<br><small style="color:#38bdf8">Pastille NFC #1</small></div>
    <div class="pt" style="left:510px;top:125px">�xa� 3. Issues Secours<br><small style="color:#38bdf8">Pastille NFC #2</small></div>
    <div class="pt" style="left:735px;top:25px">�x � 4. Zone Isolée<br><small style="color:#f87171">Test PTI / DATI</small></div>
  </div>
  <div class="panel"><div id="etape-titre" style="color:#38bdf8;font-weight:bold;font-size:15px">Prêt à démarrer la simulation</div>
  <p id="etape-texte" style="font-size:14px;line-height:1.5">Cliquez sur « Lancer la Simulation Complète » pour voir l'agent avatar se déplacer sur le site.</p>
  <div id="choix"></div></div></div>
  <script>
  const steps=[
    {x:45,y:65,t:"�0tape 1/4 � Poste de Garde (Prise de poste & Contrôle CNAPS)",txt:"Bonjour. Je scanne mon Badge Carte Pro. Mon dossier CNAPS et ma DPAE sont validés. Quelle est la première action obligatoire avant de quitter le PC ?",opts:[{ok:true,l:"A) Activer mon boîtier PTI / DATI et vérifier les consignes du site"},{ok:false,l:"B) Partir directement en ronde sans PTI"}]},
    {x:275,y:15,t:"�0tape 2/4 � Local Technique TGBT (Point sensible #1)",txt:"Me voici devant le local TGBT. Je valide la pastille NFC. En cas de départ de feu électrique ici, quelle action appliquez-vous ?",opts:[{ok:true,l:"A) Couper l'alimentation générale TGBT, alerter les secours et inscrire l'incident en Main Courante"},{ok:false,l:"B) Utiliser un extincteur à eau pulvérisée"}]},
    {x:530,y:65,t:"�0tape 3/4 � Issues de Secours Galerie (Point sensible #2)",txt:"J'arrive aux issues de secours. Une palette bloque la sortie de secours numéro 3. Que faites-vous immédiatement ?",opts:[{ok:true,l:"A) Dégager immédiatement l'issue et tracer l'anomalie sur la Main Courante �0lectronique"},{ok:false,l:"B) Attendre la relève du matin pour le signaler"}]},
    {x:755,y:15,t:"�0tape 4/4 � Zone Isolée (Test PTI & Validation Finale)",txt:"Je suis en zone isolée. Le PTI déclenche un pré-alerte de perte de verticalité. Comment acquittez-vous le test réglementaire ?",opts:[{ok:true,l:"A) Redresser le boîtier / confirmer ma présence et finaliser l'attestation de formation site"},{ok:false,l:"B) �0teindre le PTI pour arrêter le bip"}]}
  ];
  let idx=-1;
  function parler(){const u=new SpeechSynthesisUtterance(document.getElementById('etape-texte').innerText);u.lang='fr-FR';speechSynthesis.cancel();speechSynthesis.speak(u)}
  function demarrer(){idx=0;afficher()}
  function afficher(){const s=steps[idx];const av=document.getElementById('av');av.style.left=s.x+'px';av.style.top=s.y+'px';document.getElementById('etape-titre').innerText=s.t;document.getElementById('etape-texte').innerText=s.txt;document.getElementById('choix').innerHTML=s.opts.map(o=>'<button class="btn-choice" onclick="repondre('+o.ok+')">'+o.l+'</button>').join('');parler()}
  function repondre(ok){if(!ok)return alert('�R Mauvais réflexe sécurité ! �0coutez la consigne de l�"avatar et réessayez.');if(idx<steps.length-1){idx++;afficher()}else{document.getElementById('etape-titre').innerText='�x�  SIMULATION VALID�0E ì 100 %';document.getElementById('etape-texte').innerText='Félicitations ! L�"attestation de prise de consignes et de simulation terrain est horodatée dans la Main Courante et transmise à Comète.';document.getElementById('choix').innerHTML='';parler()}}
  </script></body></html>`);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`POC Multi-sites actif sur port ${PORT}`));









