module.exports=function(app){
app.get("/l-agent",(q,r)=>r.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portail Agent - Formation Site & Main Courante</title><style>
body{font-family:system-ui,sans-serif;background:#090d16;color:#f1f5f9;margin:0;padding:18px}.w{max-width:1020px;margin:auto}
.nav{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;background:#0f172a;padding:10px;border-radius:12px;border:1px solid #1e293b}
.nav a{padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;background:#1e293b;color:#cbd5e1}.nav a.act{background:#0284c7;color:#fff}
.tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-bottom:16px}
.tab{background:#111827;border:2px solid #1e293b;border-radius:12px;padding:12px;cursor:pointer;text-align:left;color:#f1f5f9}.tab.active{border-color:#ef4444;background:#7f1d1d33}
.hero{display:grid;grid-template-columns:220px 1fr;gap:18px;background:#111827;border:1px solid #1e293b;border-radius:16px;padding:18px;align-items:center;margin-bottom:16px}
@media(max-width:720px){.hero{grid-template-columns:1fr}}
.av-card{background:#090d16;border:2px solid #334155;border-radius:14px;padding:12px;text-align:center}
.btn{border:none;padding:10px 16px;border-radius:9px;font-weight:800;cursor:pointer;font-size:13px}.btn-blue{background:#0284c7;color:#fff}.btn-red{background:#dc2626;color:#fff}.btn-green{background:#10b981;color:#052e16}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-top:16px}
.box{background:#111827;border:1px solid #1e293b;border-radius:14px;padding:18px}
.pill{display:inline-block;padding:3px 9px;border-radius:6px;font-size:12px;font-weight:700;background:#1e293b;color:#38bdf8;margin:2px}
.chk{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #1e293b;font-size:14px;cursor:pointer}
.chk input{width:18px;height:18px;accent-color:#10b981}
.anom{background:#7f1d1d55;border:1.5px solid #ef4444;color:#fca5a5;padding:12px;border-radius:10px;margin-top:12px;font-weight:700;font-size:13px}
.okmsg{background:#064e3b55;border:1.5px solid #10b981;color:#6ee7b7;padding:12px;border-radius:10px;margin-top:12px;font-weight:700;font-size:13px}
canvas{width:100%;height:210px;background:#060a12;border:1.5px solid #1e293b;border-radius:12px;display:block}
</style></head><body><div class="w">
<div class="nav">
  <a href="/">1. Portail Agent (Badgeage)</a>
  <a href="/exploitation">2. Cockpit Exploitation & Comete</a>
  <a href="/portail-client">3. Portail Client (Dossiers)</a>
  <a href="/l-agent" class="act">4. Formation Site & Main Courante</a>
  <a href="/rapport-qualite">5. Rapport Qualite & RGPD</a>
</div>
<h2 style="color:#f87171;margin:0 0 12px">Espace Agent : Consignes Referent Site, Tenues & Main Courante</h2>
<div class="tabs">
  <button class="tab active" id="t-ssiap1" onclick="setJob('ssiap1')"><strong style="color:#f87171">SSIAP 1 - Incendie</strong><br><small>Tenue Rouge Haute Visibilite</small></button>
  <button class="tab" id="t-ssiap2" onclick="setJob('ssiap2')"><strong style="color:#fb923c">SSIAP 2 - Chef Equipe</strong><br><small>Tenue Rouge + Supervision</small></button>
  <button class="tab" id="t-ads" onclick="setJob('ads')"><strong style="color:#38bdf8">ADS - Agent Securite</strong><br><small>Tenue Bleu Marine / Noir</small></button>
  <button class="tab" id="t-cyno" onclick="setJob('cyno')"><strong style="color:#34d399">Cynophile (ASC)</strong><br><small>Tenue Intervention + Chien</small></button>
</div><div class="hero">
  <div class="av-card">
    <svg id="avSvg" viewBox="0 0 160 175" width="160" height="175"></svg>
    <div id="avBadge" style="font-size:11px;font-weight:800;padding:4px 8px;border-radius:12px;background:#dc262633;color:#fca5a5">TENUE SSIAP 1 ROUGE</div>
  </div>
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
      <strong style="color:#38bdf8">INSTRUCTEUR VOCAL & ACCES PC SECURITE</strong>
      <button class="btn btn-blue" id="btnV" onclick="parler()">Ecouter les consignes d'entree</button>
    </div>
    <p id="txtVocal" style="font-size:14px;color:#e2e8f0;line-height:1.45;margin:0 0 10px"></p>
    <canvas id="cv" width="720" height="210"></canvas>
  </div>
</div>
<div class="grid2">
  <div class="box">
    <h3 style="margin:0 0 10px;color:#fbbf24">Livret Referent Site (Accessible toute la vacation)</h3>
    <p style="font-size:13px;color:#94a3b8;margin:0 0 10px">Mise a jour envoyee par le Referent Site - Site Galerie Noyelles-Godault</p>
    <div style="margin-bottom:10px"><strong>1. Codes SSI & Acces Techniques :</strong><br><span class="pill">Centrale SSI Niv.1 : 2480#</span><span class="pill">Desenfumage : 9912*</span><span class="pill">Portail Livraison : 4510A</span></div>
    <div style="margin-bottom:10px"><strong>2. Trousseau Cles PC Securite (4 cles) :</strong><br><span class="pill">Cle #01 Passe General</span><span class="pill">Cle #02 Local Sprinkleurs</span><span class="pill">Cle #03 TGBT Haute Tension</span><span class="pill">Cle #04 Toiture / Exutoires</span></div>
    <div><strong>3. Roulement Quotidien des Rondes :</strong><br><span class="pill">07h30 Ouverture & SSI</span><span class="pill">12h30 Ronde Technique</span><span class="pill">18h30 Fermeture Issues</span><span class="pill">21h30 Ronde Controle</span></div>
  </div>
  <div class="box">
    <h3 style="margin:0 0 10px;color:#34d399">Main Courante : Controle Materiel & Cloture</h3>
    <small style="color:#94a3b8">Validation obligatoire en debut et fin de service (sinon anomalie)</small>
    <div style="margin-top:8px">
      <label class="chk"><input type="checkbox" class="mc"> <strong>Debut :</strong> PTI / DATI + Radio + Lampe testes OK</label>
      <label class="chk"><input type="checkbox" class="mc"> <strong>Debut :</strong> Comptage des 4 cles du trousseau conforme</label>
      <label class="chk"><input type="checkbox" class="mc"> <strong>Vacation :</strong> Rondes quotidiennes & codes SSI verifies</label>
      <label class="chk"><input type="checkbox" class="mc"> <strong>Fin :</strong> Restitution des 4 cles + Mise en charge PTI/Radio</label>
      <label class="chk"><input type="checkbox" class="mc"> <strong>Fin :</strong> Passation consignes ecrite sur Main Courante</label>
    </div>
    <div style="margin-top:12px">
      <button class="btn btn-green" onclick="validerFin()">Valider Fin de Service & Quitter le Poste</button>
    </div>
    <div id="resMC"></div>
  </div>
</div>
</div>
<script>
const DATA={
  ssiap1:{col:"#ef4444",band:"#facc15",tag:"TENUE SSIAP 1 ROUGE",poste:"PC SECURITE INCENDIE",txt:"Agent SSIAP 1 en tenue rouge incendie : presente ta carte CNAPS sur le lecteur NFC a l'entree du PC Securite. Verifie les codes SSI du referent, le trousseau des 4 cles et coche la main courante en debut et fin de service."},
  ssiap2:{col:"#f97316",band:"#ffffff",tag:"TENUE SSIAP 2 CHEF EQUIPE",poste:"PC CENTRAL INCENDIE",txt:"Chef d'Equipe SSIAP 2 : badge au PC Central, controle les essais journaliers SSI et valide la restitution du materiel de ton equipe avant la fin de vacation."},
  ads:{col:"#1d4ed8",band:"#38bdf8",tag:"TENUE BLEU MARINE ADS",poste:"POSTE DE GARDE ACCUEIL",txt:"Agent de Securite ADS : presente ton badge CNAPS au poste de garde, recupere le PTI et les cles du referent site et valide ta main courante avant depart."},
  cyno:{col:"#047857",band:"#34d399",tag:"TENUE CYNOPHILE + CHIEN",poste:"SAS POSTE DE GARDE",txt:"Agent Cynophile : garde ton chien en laisse au pied devant le lecteur NFC du poste de garde, verifie les rondes exterieures et cloture la main courante."}
};
let job="ssiap1",step=0,mouth=false;
function drawAv(){
  const d=DATA[job];
  const dog=job==="cyno"?'<ellipse cx="132" cy="148" rx="18" ry="10" fill="#64748b"/><circle cx="144" cy="134" r="8" fill="#64748b"/><line x1="108" y1="125" x2="138" y2="136" stroke="#34d399" stroke-width="2"/>':'';
  const m=mouth?'<ellipse cx="75" cy="52" rx="5" ry="4" fill="#0f172a"/>':'<line x1="70" y1="52" x2="80" y2="52" stroke="#0f172a" stroke-width="2.5"/>';
  document.getElementById("avSvg").innerHTML='<path d="M48,30 Q75,12 102,30 L108,36 L42,36 Z" fill="#0f172a"/><rect x="40" y="34" width="70" height="5" fill="'+d.col+'"/><circle cx="75" cy="46" r="16" fill="#f1c27d"/><circle cx="69" cy="43" r="2" fill="#0f172a"/><circle cx="81" cy="43" r="2" fill="#0f172a"/>'+m+'<path d="M40,70 Q75,60 110,70 L118,162 L32,162 Z" fill="'+d.col+'"/><rect x="36" y="102" width="78" height="8" fill="'+d.band+'"/><rect x="36" y="118" width="78" height="8" fill="'+d.band+'"/><rect x="82" y="78" width="22" height="10" fill="#0f172a"/><text x="93" y="85" font-size="6" fill="#fff" text-anchor="middle">'+job.toUpperCase()+'</text>'+dog;
}
function setJob(j){
  job=j;step=0;
  document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
  document.getElementById("t-"+j).classList.add("active");
  document.getElementById("avBadge").textContent=DATA[j].tag;
  document.getElementById("txtVocal").textContent=DATA[j].txt;
  drawAv();
}
function parler(){
  if(!("speechSynthesis" in window))return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(DATA[job].txt);
  u.lang="fr-FR";u.rate=0.95;u.pitch=0.82;
  u.onstart=()=>{mouth=true;};u.onend=()=>{mouth=false;drawAv();};
  window.speechSynthesis.speak(u);
}
function validerFin(){
  const checks=[...document.querySelectorAll(".mc")];
  const manquants=checks.filter(c=>!c.checked).length;
  const box=document.getElementById("resMC");
  if(manquants>0){
    box.innerHTML='<div class="anom">ANOMALIE GENEREE : '+manquants+' controle(s) materiel ou consigne non valide(s) sur la Main Courante ! Cloture bloquee et alerte envoyee au Cockpit Exploitation.</div>';
  }else{
    box.innerHTML='<div class="okmsg">FIN DE SERVICE VALIDEE : Materiel, cles et consignes conformes. Prise/Fin de poste transmise a Comete.</div>';
  }
}
const cv=document.getElementById("cv"),ctx=cv.getContext("2d");
function anim(){
  step=(step+1)%260;
  if(mouth&&step%10===0)drawAv();
  ctx.clearRect(0,0,720,210);
  const d=DATA[job],ok=step>130;
  ctx.fillStyle="#0f172a";ctx.fillRect(0,175,720,35);
  ctx.fillStyle="#1e293b";ctx.fillRect(460,30,230,145);
  ctx.strokeStyle="#38bdf8";ctx.strokeRect(460,30,230,145);
  ctx.fillStyle="#38bdf8";ctx.font="bold 12px sans-serif";ctx.fillText(d.poste,478,52);
  ctx.fillStyle=ok?"#064e3b":"#334155";ctx.fillRect(500,72,75,103);
  ctx.fillStyle=ok?"#10b981":"#ef4444";ctx.fillRect(470,105,18,28);
  const x=Math.min(410,60+step*2.8);
  ctx.fillStyle=d.col;ctx.fillRect(x,95,28,52);
  ctx.fillStyle=d.band;ctx.fillRect(x,118,28,6);
  ctx.fillStyle="#f1c27d";ctx.beginPath();ctx.arc(x+14,80,11,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#94a3b8";ctx.fillRect(x+5,147,6,28);ctx.fillRect(x+16,147,6,28);
  if(step>95){ctx.strokeStyle="#f1c27d";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+25,108);ctx.lineTo(468,118);ctx.stroke();ctx.fillStyle="#facc15";ctx.fillRect(460,111,12,15);}
  ctx.fillStyle=ok?"#10b981":"#fbbf24";ctx.font="bold 13px sans-serif";
  ctx.fillText(ok?"BADGE NFC VALIDE -> ACCES PC SECURITE OUVERT":"ARRIVEE AU POSTE : PRESENTATIONS BADGE CNAPS SUR LECTEUR NFC...",20,24);
  requestAnimationFrame(anim);
}
setJob("ssiap1");anim();
</script></body></html>`));
app.get("/rgpd-cgu",(q,r)=>r.send("\u003c!DOCTYPE html\u003e\u003chtml lang=\"fr\"\u003e\u003cmeta charset=\"UTF-8\"\u003e\u003cbody style=\"font-family:sans-serif;background:#0f172a;color:#f8fafc;padding:24px\"\u003e\u003cdiv style=\"max-width:850px;margin:auto;background:#1e293b;padding:26px;border-radius:14px;border:1px solid #334155\"\u003e\u003ch2 style=\"color:#38bdf8;margin-top:0\"\u003e\u0026#128274; Notice RGPD (Art. 13), CSE \u0026amp; CGU (\u003ca href=\"/\" style=\"color:#38bdf8\"\u003eRetour\u003c/a\u003e)\u003c/h2\u003e\u003cp\u003e\u003cb\u003e1. Zero GPS (CNIL) :\u003c/b\u003e Aucun suivi GPS continu. Pointage par Badge Carte Pro CNAPS (NFC) ou Scan QR dynamique 30s.\u003c/p\u003e\u003cp\u003e\u003cb\u003e2. Controle CNAPS \u0026amp; DPAE :\u003c/b\u003e Verification art. L.612-20 et R.612-24 CSI (carte pro + identification chien cyno).\u003c/p\u003e\u003cp\u003e\u003cb\u003e3. Consultation CSE :\u003c/b\u003e Information/consultation CSE (art. L.2312-38 Code du travail). Mobile personnel volontaire uniquement.\u003c/p\u003e\u003cp\u003e\u003cb\u003e4. Hebergement UE \u0026amp; Droits :\u003c/b\u003e Donnees chiffrees hebergees en UE, synchronisation paie Comete, droits RGPD Art. 15-16.\u003c/p\u003e\u003c/div\u003e\u003c/body\u003e\u003c/html\u003e"));
app.get("/portail-client",(q,r)=>r.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portail Client - Dossiers Agents</title><style>body{font-family:system-ui,sans-serif;background:#090d16;color:#f1f5f9;margin:0;padding:20px}.w{max-width:920px;margin:auto}.nav{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}.nav a{padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;background:#1e293b;color:#94a3b8}.nav a.act{background:#0284c7;color:#fff}.card{background:#111827;border:1px solid #1e293b;border-radius:14px;padding:20px;margin-bottom:16px}.badge-new{background:#f59e0b22;color:#fbbf24;border:1px solid #f59e0b;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700}.badge-ok{background:#10b98122;color:#34d399;border:1px solid #10b981;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px}.box{background:#0f172a;padding:12px;border-radius:10px;border:1px solid #1e293b}h1{font-size:22px;margin:0 0 6px}small{color:#94a3b8}</style></head><body><div class="w"><div class="nav"><a href="/">1. Portail Agent</a><a href="/exploitation">2. Cockpit Exploitation & Comete</a><a href="/portail-client" class="act">3. Portail Client (Dossiers)</a><a href="/l-agent">Simulateur Metier</a></div><h1>Portail Client - Site Galerie Marchande Noyelles-Godault</h1><small>Consultation securisee des habilitations avant prise de poste (Conformite CNAPS & RGPD)</small><div class="card" style="margin-top:18px;border-left:4px solid #f59e0b"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><strong style="font-size:18px">Karim BENALI - Agent SSIAP 1 / ADS</strong><br><small>Matricule #AG-8492 - Affectation : Poste PC Securite Nord</small></div><span class="badge-new">1ERE INTERVENTION SUR SITE</span></div><div class="grid"><div class="box"><small>Carte Professionnelle CNAPS</small><br><strong>CAR-062-2029-04-18921</strong><br><span style="color:#34d399;font-size:12px">Valide (Controle API OK)</span></div><div class="box"><small>Diplomes & Recyclages</small><br><strong>SSIAP 1 + SST + H0B0</strong><br><span style="color:#34d399;font-size:12px">A jour jusqu'au 14/11/2028</span></div><div class="box"><small>Statut Planning Comete</small><br><strong>Vacation 07h00 - 19h00</strong><br><span style="color:#34d399;font-size:12px">Autorise a badger</span></div></div></div><div class="card" style="border-left:4px solid #10b981"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><strong style="font-size:18px">Sophie DELCROIX - Chef d'Equipe SSIAP 2</strong><br><small>Matricule #AG-5104 - Affectation : Ronde & Supervision</small></div><span class="badge-ok">AGENT HABITUEL SITE</span></div><div class="grid"><div class="box"><small>Carte Professionnelle CNAPS</small><br><strong>CAR-059-2028-11-77410</strong><br><span style="color:#34d399;font-size:12px">Valide (Controle API OK)</span></div><div class="box"><small>Diplomes & Recyclages</small><br><strong>SSIAP 2 + SST + Palpation</strong><br><span style="color:#34d399;font-size:12px">A jour jusqu'au 22/06/2027</span></div><div class="box"><small>Historique Site</small><br><strong>42 vacations realisees</strong><br><span style="color:#94a3b8;font-size:12px">Aucune anomalie</span></div></div></div></div></body></html>`));
app.get("/exploitation",(q,r)=>r.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cockpit Exploitation & Verrou Comete</title><style>body{font-family:system-ui,sans-serif;background:#090d16;color:#f1f5f9;margin:0;padding:20px}.w{max-width:920px;margin:auto}.nav{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}.nav a{padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;background:#1e293b;color:#94a3b8}.nav a.act{background:#0284c7;color:#fff}.panel{background:#111827;border:1px solid #1e293b;border-radius:14px;padding:22px;margin-bottom:18px}.alert{padding:16px;border-radius:12px;font-weight:700;margin:14px 0}.red{background:#7f1d1d44;border:1.5px solid #ef4444;color:#fca5a5}.green{background:#064e3b44;border:1.5px solid #10b981;color:#6ee7b7}button{padding:12px 18px;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:14px;margin-right:10px;margin-top:8px}.btn-test{background:#dc2626;color:#fff}.btn-comete{background:#f59e0b;color:#000}.btn-ok{background:#10b981;color:#000}button:disabled{opacity:0.4;cursor:not-allowed}</style></head><body><div class="w"><div class="nav"><a href="/">1. Portail Agent</a><a href="/exploitation" class="act">2. Cockpit Exploitation & Comete</a><a href="/portail-client">3. Portail Client (Dossiers)</a><a href="/l-agent">Simulateur Metier</a></div><h1>Cockpit Exploitation - Controle Planning Comete</h1><p style="color:#94a3b8">Demonstration du verrou anti-intrusion / anti-travail non planifie en temps reel</p><div class="panel"><h3>Test Terrain : Agent Renfort Non Planifie (Mehdi TAZI - #AG-9931)</h3><p style="color:#cbd5e1;font-size:14px">Scenario : L'agent se presente sur site et badge sa carte CNAPS, mais son affectation n'a pas encore ete saisie dans Comete.</p><div id="etat" class="alert red">STATUT ACTUEL : NON PLANIFIE DANS COMETE -> ACCES SITE BLOQUE</div><div><button class="btn-test" onclick="tenterBadge()">1. Simuler Badgeage Agent</button><button id="btnReg" class="btn-comete" onclick="activerComete()">2. Regulariser dans Comete (RE)</button><button id="btnRebadge" class="btn-ok" onclick="rebadger()" disabled>3. Re-badger sur Site</button></div><div id="log" style="margin-top:16px;font-family:monospace;font-size:13px;color:#94a3b8;background:#0f172a;padding:12px;border-radius:8px">[09:58] En attente d'action...</div></div></div><script>let planifie=false;function log(m){document.getElementById('log').innerHTML+='<br>'+m}function tenterBadge(){const e=document.getElementById('etat');if(!planifie){e.className='alert red';e.innerHTML='ACCES REFUSE : Agent #AG-9931 absent du planning Comete. Prise de poste bloquee.';log('<span style="color:#f87171">[BLOQUE] Tentative badgeage rejetee -> Alerte envoyee au Responsable Exploitation.</span>')}else{rebadger()}}function activerComete(){planifie=true;const e=document.getElementById('etat');e.className='alert green';e.innerHTML='SYNCHRO COMETE OK : Vacation validee + Dossier pousse vers le Portail Client.';document.getElementById('btnRebadge').disabled=false;log('<span style="color:#fbbf24">[COMETE] Affectation #AG-9931 creee et synchronisee. Verrou leve.</span>')}function rebadger(){const e=document.getElementById('etat');e.className='alert green';e.innerHTML='ACCES AUTORISE : Prise de poste validee pour Mehdi TAZI (#AG-9931).';log('<span style="color:#34d399">[SUCCES] Re-badgeage NFC valide. Debut de vacation horodate.</span>')}</script></body></html>`));
};


