const express = require('express');
const crypto = require('crypto');
const QRCode = require('qrcode');
const app = express();

app.use(express.json());

const SECRET_SITE = 'CLE_SECRETE_POSTE_7501_2026';
const DUREE_FENETRE_SEC = 30;

const SITE_DEMO = {
  id: 'SITE-7501',
  nom: 'Entrepôt Logistique Nord - Poste de Garde A'
};

let vacations = [
  {
    id: 'VAC-01',
    agent: 'Dupont Jean (Matricule 1042)',
    matricule: '1042',
    horairePrevu: '06:00 - 14:00',
    statut: 'EN ATTENTE',
    heurePointage: null,
    synchroComete: false
  },
  {
    id: 'VAC-02',
    agent: 'Martin Sarah (Matricule 1088)',
    matricule: '1088',
    horairePrevu: '14:00 - 22:00',
    statut: 'EN ATTENTE',
    heurePointage: null,
    synchroComete: false
  }
];

function genererTokenDynamique(offsetTranche = 0) {
  const trancheActuelle = Math.floor(Date.now() / 1000 / DUREE_FENETRE_SEC) + offsetTranche;
  return crypto
    .createHmac('sha256', SECRET_SITE)
    .update(`${SITE_DEMO.id}:${trancheActuelle}`)
    .digest('hex')
    .slice(0, 12)
    .toUpperCase();
}

function verifierToken(tokenRecu) {
  if (!tokenRecu) return false;
  return tokenRecu === genererTokenDynamique(0) || tokenRecu === genererTokenDynamique(-1);
}

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
  <html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POC Innovation - QR Dynamique CNIL & Comète</title>
    <style>
      body { font-family: 'Segoe UI', sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 30px; }
      .container { max-width: 1120px; margin: auto; }
      .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; padding-bottom: 20px; margin-bottom: 30px; }
      .badge { background: #059669; padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: bold; }
      .grid { display: grid; grid-template-columns: 350px 1fr; gap: 25px; }
      .card { background: #1e293b; border-radius: 16px; padding: 24px; border: 1px solid #334155; }
      .qr-box { text-align: center; background: white; padding: 15px; border-radius: 12px; margin: 15px 0; }
      .progress-bar { width: 100%; height: 8px; background: #334155; border-radius: 10px; overflow: hidden; margin-top: 10px; }
      .progress-fill { height: 100%; background: #38bdf8; transition: width 0.5s linear; }
      table { width: 100%; border-collapse: collapse; margin-top: 15px; }
      th, td { text-align: left; padding: 14px; border-bottom: 1px solid #334155; }
      th { color: #94a3b8; font-size: 13px; text-transform: uppercase; }
      .status-ok { background: #065f46; color: #34d399; padding: 5px 10px; border-radius: 8px; font-weight: bold; font-size: 12px; }
      .status-wait { background: #78350f; color: #fbbf24; padding: 5px 10px; border-radius: 8px; font-weight: bold; font-size: 12px; }
      .status-fraud { background: #7f1d1d; color: #fca5a5; padding: 5px 10px; border-radius: 8px; font-weight: bold; font-size: 12px; }
      button, a.btn-sim { display: block; text-align: center; text-decoration: none; background: #3b82f6; color: white; border: none; padding: 11px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; margin-top: 10px; font-size: 14px; }
      .btn-reset { background: #475569; width: 100%; }
      .comete-tag { color: #38bdf8; font-weight: bold; font-size: 13px; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <div>
          <h1 style="margin:0;">Contrôle Prise de Poste (QR Dynamique 30s)</h1>
          <p style="color:#94a3b8; margin:5px 0 0;">100 % Conforme CNIL (Sans GPS) • Synchronisation Temps Réel Comète</p>
        </div>
        <span class="badge">🛡️ PRIVACY BY DESIGN</span>
      </div>

      <div class="grid">
        <div class="card">
          <h3 style="margin-top:0;">Terminal Poste de Garde</h3>
          <p style="font-size:14px; color:#cbd5e1; margin-bottom:4px;"><strong>Site :</strong> ${SITE_DEMO.nom}</p>
          <p style="font-size:13px; color:#38bdf8; margin-top:0;">Jeton actif : <strong id="token-label">...</strong> (<span id="sec-left">30</span>s)</p>
          <div class="progress-bar"><div id="bar" class="progress-fill" style="width:100%;"></div></div>
          <div class="qr-box">
            <img id="qr-img" src="" alt="QR Code Dynamique" style="width:240px; height:240px;" />
          </div>
          <a id="lien-sim" href="#" target="_blank" class="btn-sim">📱 Simuler le scan agent maintenant</a>
          <button class="btn-reset" onclick="reinitialiser()">🔄 Réinitialiser la démo</button>
        </div>

        <div class="card">
          <h3 style="margin-top:0;">Suivi Temps Réel des Vacations (Flux Comète)</h3>
          <table>
            <thead>
              <tr>
                <th>Agent</th>
                <th>Vacation</th>
                <th>Statut Pointage</th>
                <th>Intégration Comète</th>
              </tr>
            </thead>
            <tbody id="tableau-vacations"></tbody>
          </table>
        </div>
      </div>
    </div>

    <script>
      let dernierToken = '';

      async function rafraichirQR() {
        const res = await fetch('/api/qr');
        const data = await res.json();
        document.getElementById('sec-left').innerText = data.secondesRestantes;
        document.getElementById('bar').style.width = ((data.secondesRestantes / 30) * 100) + '%';

        if (data.token !== dernierToken) {
          dernierToken = data.token;
          document.getElementById('token-label').innerText = data.token;
          document.getElementById('qr-img').src = data.qrDataUrl;
          document.getElementById('lien-sim').href = data.urlScan;
        }
      }

      async function chargerVacations() {
        const res = await fetch('/api/vacations');
        const data = await res.json();
        const tbody = document.getElementById('tableau-vacations');
        tbody.innerHTML = data.map(v => {
          let badgeClass = 'status-wait';
          if (v.statut === 'VALIDÉ SUR SITE') badgeClass = 'status-ok';
          if (v.statut.includes('EXPIRÉ')) badgeClass = 'status-fraud';
          return \`<tr>
            <td><strong>\${v.agent}</strong></td>
            <td>\${v.horairePrevu}</td>
            <td><span class="\${badgeClass}">\${v.statut}</span><br><small style="color:#94a3b8;">\${v.heurePointage || ''}</small></td>
            <td>\${v.synchroComete ? '<span class="comete-tag">✅ Enregistré dans Comète</span>' : '<span style="color:#64748b;">En attente</span>'}</td>
          </tr>\`;
        }).join('');
      }

      async function reinitialiser() {
        await fetch('/api/reset', { method: 'POST' });
        chargerVacations();
      }

      setInterval(rafraichirQR, 1000);
      setInterval(chargerVacations, 2000);
      rafraichirQR();
      chargerVacations();
    </script>
  </body>
  </html>`);
});

app.get('/scan', (req, res) => {
  const token = req.query.token || '';
  res.send(`<!DOCTYPE html>
  <html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pointage Prise de Poste</title>
    <style>
      body { font-family: 'Segoe UI', sans-serif; background: #0f172a; color: white; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; padding: 20px; }
      .box { background: #1e293b; padding: 30px; border-radius: 20px; width: 100%; max-width: 400px; text-align: center; border: 1px solid #334155; }
      select, button { width: 100%; padding: 14px; margin-top: 15px; border-radius: 10px; font-size: 16px; border: none; }
      select { background: #0f172a; color: white; border: 1px solid #475569; }
      button { background: #10b981; color: white; font-weight: bold; cursor: pointer; }
      .msg { margin-top: 20px; padding: 15px; border-radius: 10px; font-weight: bold; display: none; }
    </style>
  </head>
  <body>
    <div class="box">
      <h2 style="margin-top:0;">🛡️ Prise de Poste Sécurité</h2>
      <p style="color:#94a3b8; font-size:14px;">${SITE_DEMO.nom}</p>
      <p style="color:#38bdf8; font-size:12px;">Jeton scanné : <strong>${token}</strong> (Zéro GPS utilisé)</p>
      <select id="matricule">
        <option value="1042">Dupont Jean (Matricule 1042)</option>
        <option value="1088">Martin Sarah (Matricule 1088)</option>
      </select>
      <button onclick="envoyerPointage('${token}')">✅ Valider ma prise de poste</button>
      <button onclick="envoyerPointage('CODE_PHOTO_HIER')" style="background:#ef4444; font-size:13px;">🧪 Tester une photo prise hier (Fraude)</button>
      <div id="resultat" class="msg"></div>
    </div>

    <script>
      async function envoyerPointage(tokenUtilise) {
        const matricule = document.getElementById('matricule').value;
        const r = await fetch('/api/pointer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ matricule, token: tokenUtilise })
        });
        const data = await r.json();
        const resDiv = document.getElementById('resultat');
        resDiv.style.display = 'block';
        resDiv.style.background = data.ok ? '#065f46' : '#7f1d1d';
        resDiv.innerText = data.message;
      }
    </script>
  </body>
  </html>`);
});

app.get('/api/qr', async (req, res) => {
  const token = genererTokenDynamique(0);
  const secondesEcoulees = Math.floor(Date.now() / 1000) % DUREE_FENETRE_SEC;
  const secondesRestantes = DUREE_FENETRE_SEC - secondesEcoulees;
  const host = req.headers.host;
  const protocol = req.headers['x-forwarded-proto'] || 'http';
  const urlScan = `${protocol}://${host}/scan?site=${SITE_DEMO.id}&token=${token}`;
  const qrDataUrl = await QRCode.toDataURL(urlScan, { width: 240, margin: 2 });

  res.json({ token, secondesRestantes, qrDataUrl, urlScan });
});

app.get('/api/vacations', (req, res) => res.json(vacations));

app.post('/api/pointer', (req, res) => {
  const { matricule, token } = req.body;
  const vac = vacations.find(v => v.matricule === matricule);
  if (!vac) return res.json({ ok: false, message: 'Vacation introuvable.' });

  const heure = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  vac.heurePointage = heure;

  if (verifierToken(token)) {
    vac.statut = 'VALIDÉ SUR SITE';
    vac.synchroComete = true;
    console.log(`[COMÈTE SYNC] Vacation ${vac.id} (${vac.agent}) validée à ${heure} via QR dynamique.`);
    return res.json({
      ok: true,
      message: `✅ Prise de poste validée à ${heure}. Vacation enregistrée dans Comète !`
    });
  } else {
    vac.statut = 'ALERTE QR EXPIRÉ';
    vac.synchroComete = false;
    console.log(`[ALERTE EXPLOITATION] Tentative de scan avec un QR expiré pour ${vac.agent}.`);
    return res.json({
      ok: false,
      message: `❌ Refusé : ce QR Code a expiré (sécurité anti-photo 30s). Alerte envoyée à l'exploitation.`
    });
  }
});

app.post('/api/reset', (req, res) => {
  vacations.forEach(v => {
    v.statut = 'EN ATTENTE';
    v.heurePointage = null;
    v.synchroComete = false;
  });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`POC QR Dynamique CNIL actif sur http://localhost:${PORT}`);
});
