module.exports = function(app) {
  app.get('/l-agent', (req, res) => {
    res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Simulation Doublure Terrain & Consignes</title>
    <style>
      body{font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:20px}
      .wrap{max-width:780px;margin:auto;background:#1e293b;padding:24px;border-radius:14px;border:1px solid #334155}
      h1{font-size:20px;margin-top:0;color:#38bdf8}
      .step{background:#0f172a;border:1px solid #334155;border-radius:10px;padding:16px;margin-bottom:14px}
      .step.done{border-color:#10b981;background:#064e3b33}
      .btn{background:#0ea5e9;color:#fff;border:none;padding:10px 16px;border-radius:8px;font-weight:bold;cursor:pointer;margin-top:8px}
      .btn:disabled{background:#475569;cursor:not-allowed}
      .badge{display:inline-block;padding:3px 8px;border-radius:6px;font-size:12px;font-weight:bold;background:#334155}
      .ok{background:#10b981;color:#fff}
    </style></head><body><div class="wrap">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h1>&#128104;&#8205;&#9992;&#65039; Simulation Doublure Terrain &amp; Consignes Poste</h1>
        <a href="/" style="color:#38bdf8;text-decoration:none;font-weight:bold">&larr; Supervision</a>
      </div>
      <p style="color:#94a3b8;font-size:14px">Parcours d'int&eacute;gration rapide (site Entrep&ocirc;t Logistique Nord - Noyelles-Godault) sans g&eacute;olocalisation.</p>

      <div class="step" id="s1">
        <div style="display:flex;justify-content:space-between"><strong>1. Contr&ocirc;le Carte Pro CNAPS &amp; DPAE</strong><span class="badge" id="b1">En attente</span></div>
        <p style="font-size:13px;color:#cbd5e1">V&eacute;rification automatique de la validit&eacute; CNAPS (CAR-062-2029-XXXX) et d&eacute;claration pr&eacute;alable &agrave; l'embauche.</p>
        <button class="btn" onclick="valider(1,'b1','s2')">Valider l'habilitation agent</button>
      </div>

      <div class="step" id="s2">
        <div style="display:flex;justify-content:space-between"><strong>2. Lecture &amp; Signature des Consignes Particuli&egrave;res</strong><span class="badge" id="b2">Verrouill&eacute;</span></div>
        <ul style="font-size:13px;color:#cbd5e1;padding-left:18px">
          <li>Contr&ocirc;le d'acc&egrave;s poids lourds quai 1 &agrave; 12 + v&eacute;rification scell&eacute;s.</li>
          <li>Ronde de fermeture obligatoire &agrave; 22h00 (points NFC Chaufferie, TGBT, Issue Secours).</li>
          <li>Activation PTI (Protection Travailleur Isol&eacute;) d&egrave;s 20h00.</li>
        </ul>
        <button class="btn" id="btn2" disabled onclick="valider(2,'b2','s3')">J'ai lu et j'accepte les consignes</button>
      </div>

      <div class="step" id="s3">
        <div style="display:flex;justify-content:space-between"><strong>3. Test Simulation Ronde NFC &amp; Main Courante (MCE)</strong><span class="badge" id="b3">Verrouill&eacute;</span></div>
        <p style="font-size:13px;color:#cbd5e1">Simulez le scan du badge NFC Zone TGBT et la remont&eacute;e d'une anomalie dans la MCE.</p>
        <button class="btn" id="btn3" disabled onclick="valider(3,'b3',null)">Simuler Scan Ronde + Anomalie MCE</button>
      </div>

      <div id="fin" style="display:none;background:#10b98122;border:1px solid #10b981;padding:16px;border-radius:10px;text-align:center">
        <strong style="color:#34d399;font-size:16px">&#9989; Doublure termin&eacute;e ! Agent apte &agrave; la prise de poste autonome.</strong>
        <p style="font-size:13px;color:#cbd5e1;margin:6px 0 0">Horodatage enregistr&eacute; dans le dossier qualit&eacute; client (100 % conforme CNIL).</p>
      </div>
    </div>
    <script>
      function valider(n, bId, nextId) {
        document.getElementById('s'+n).classList.add('done');
        const b = document.getElementById(bId); b.textContent = 'Valid\u00e9'; b.classList.add('ok');
        if (n === 1) { document.getElementById('btn2').disabled = false; document.getElementById('b2').textContent = 'En cours'; }
        if (n === 2) { document.getElementById('btn3').disabled = false; document.getElementById('b3').textContent = 'En cours'; }
        if (n === 3) { document.getElementById('fin').style.display = 'block'; }
      }
    </script></body></html>`);
  });

  app.get('/rapport-qualite', (q, r) => r.send('<!DOCTYPE html><html lang="fr"><meta charset="UTF-8"><body style="font-family:sans-serif;background:#0f172a;color:#fff;padding:30px"><div style="max-width:850px;margin:auto;background:#1e293b;padding:24px;border-radius:14px"><h2>&#128202; Rapport Qualit&eacute; &amp; SLA Client</h2><p>Taux de ponctualit&eacute; : <b>99,4 %</b> &bull; Rondes NFC r&eacute;alis&eacute;es : <b>100 %</b> &bull; Incidents MCE trait&eacute;s sous 15 min.</p><a href="/" style="color:#38bdf8">&larr; Retour Supervision</a></div></body></html>'));

  app.get('/rgpd-cgu', (q, r) => r.send('<!DOCTYPE html><html lang="fr"><meta charset="UTF-8"><body style="font-family:sans-serif;background:#0f172a;color:#fff;padding:30px"><div style="max-width:850px;margin:auto;background:#1e293b;padding:24px;border-radius:14px"><h2>Notice RGPD (Art. 13), CSE &amp; CGU</h2><p><b>1. Z&eacute;ro GPS :</b> Pointage par Badge Carte Pro ou Carte Secours PC. Mobile personnel volontaire uniquement.</p><p><b>2. CNAPS &amp; CSE :</b> Contr&ocirc;le art. L.612-20 CSI, consultation CSE art. L.2312-38, h&eacute;bergement UE.</p><a href="/" style="color:#38bdf8">&larr; Retour Supervision</a></div></body></html>'));
};
  app.get("/rapport-qualite", (q, r) => r.send("<!DOCTYPE html><html lang=\"fr\"><meta charset=\"UTF-8\"><body style=\"font-family:sans-serif;background:#0f172a;color:#fff;padding:30px\"><div style=\"max-width:850px;margin:auto;background:#1e293b;padding:24px;border-radius:14px\"><h2>&#128202; Rapport Qualit&eacute; &amp; SLA Client</h2><p>Ponctualit&eacute; : <b>99,4 %</b> &bull; Rondes NFC : <b>100 %</b> &bull; Habilitations SSIAP/ADS &agrave; jour : <b>100 %</b>.</p><a href=\"/\" style=\"color:#38bdf8\">&larr; Retour Supervision</a></div></body></html>"));
  app.get("/rgpd-cgu", (q, r) => r.send("<!DOCTYPE html><html lang=\"fr\"><meta charset=\"UTF-8\"><body style=\"font-family:sans-serif;background:#0f172a;color:#fff;padding:30px\"><div style=\"max-width:850px;margin:auto;background:#1e293b;padding:24px;border-radius:14px\"><h2>Notice RGPD (Art. 13), CSE &amp; CGU</h2><p><b>1. Z&eacute;ro GPS :</b> Pointage par Badge Carte Pro ou Carte Secours PC.</p><p><b>2. CNAPS &amp; CSE :</b> Contr&ocirc;le art. L.612-20 CSI, consultation CSE art. L.2312-38.</p><a href=\"/\" style=\"color:#38bdf8\">&larr; Retour Supervision</a></div></body></html>"));
};
