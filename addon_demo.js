module.exports=function(app){
app.get("/l-agent",(q,r)=>r.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Simulateur Prise de Poste & Tenues Metiers</title><style>
body{font-family:system-ui,sans-serif;background:#090d16;color:#f1f5f9;margin:0;padding:18px}.w{max-width:980px;margin:auto}
.nav{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;background:#0f172a;padding:10px;border-radius:12px;border:1px solid #1e293b}
.nav a{padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;background:#1e293b;color:#cbd5e1;transition:.2s}
.nav a:hover{background:#334155;color:#fff}.nav a.act{background:#0284c7;color:#fff}
.tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-bottom:16px}
.tab{background:#111827;border:2px solid #1e293b;border-radius:12px;padding:12px;cursor:pointer;text-align:left;color:#f1f5f9;transition:.2s}
.tab.active{border-color:#38bdf8;background:#0c4a6e44}
.hero{display:grid;grid-template-columns:230px 1fr;gap:18px;background:#111827;border:1px solid #1e293b;border-radius:16px;padding:18px;align-items:center;margin-bottom:16px}
@media(max-width:700px){.hero{grid-template-columns:1fr;text-align:center}}
.avatar-box{background:radial-gradient(circle at 50% 40%,#1e293b,#090d16);border:2px solid #334155;border-radius:14px;padding:10px;display:flex;flex-direction:column;align-items:center}
.speaking{animation:pulseSpeak .6s infinite alternate}
@keyframes pulseSpeak{from{transform:scale(1)}to{transform:scale(1.03)}}
.btn-voice{background:#0284c7;color:#fff;border:none;padding:11px 18px;border-radius:10px;font-weight:800;cursor:pointer;font-size:14px}
.btn-voice.stop{background:#dc2626}
.sim-btns{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.sbtn{background:#1e293b;color:#e2e8f0;border:1px solid #334155;padding:9px 14px;border-radius:9px;font-weight:700;cursor:pointer;font-size:13px}
.sbtn.act{background:#38bdf8;color:#090d16;border-color:#38bdf8}
canvas{width:100%;height:260px;background:#060a12;border:1.5px solid #1e293b;border-radius:14px;display:block}
.info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}
.card{background:#111827;border:1px solid #1e293b;border-radius:12px;padding:16px}
</style></head><body><div class="w">
<div class="nav">
  <a href="/">1. Portail Agent (Pointage)</a>
  <a href="/exploitation">2. Cockpit Exploitation & Comete</a>
  <a href="/portail-client">3. Portail Client (Dossiers)</a>
  <a href="/l-agent" class="act">4. Simulateur Metier & Tenues</a>
  <a href="/rapport-qualite">5. Rapport Qualite & RGPD</a>
</div>
<h2 style="color:#38bdf8;margin:0 0 14px">Simulateur Prise de Poste, Tenues Metiers & Acces PC Securite</h2>
<div class="tabs">
  <button class="tab active" id="t-ssiap1" onclick="selectJob('ssiap1')"><strong style="color:#f87171">SSIAP 1 - Incendie</strong><br><small style="color:#94a3b8">Tenue Rouge Haute Visibilite</small></button>
  <button class="tab" id="t-ssiap2" onclick="selectJob('ssiap2')"><strong style="color:#fb923c">SSIAP 2 - Chef Equipe</strong><br><small style="color:#94a3b8">Tenue Rouge + Galons PC</small></button>
  <button class="tab" id="t-ads" onclick="selectJob('ads')"><strong style="color:#38bdf8">ADS - Agent Securite</strong><br><small style="color:#94a3b8">Tenue Bleu Marine / Noir</small></button>
  <button class="tab" id="t-cyno" onclick="selectJob('cyno')"><strong style="color:#34d399">Cynophile (ASC)</strong><br><small style="color:#94a3b8">Tenue Intervention + Chien</small></button>
</div><div class="hero">
  <div class="avatar-box" id="avWrap">
    <div id="avatarSvg" style="width:180px;height:190px"></div>
    <span id="tenueTag" style="font-size:11px;font-weight:800;padding:4px 10px;border-radius:20px;background:#dc262633;color:#fca5a5;margin-top:4px">TENUE SSIAP INCENDIE</span>
  </div>
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
      <strong style="color:#38bdf8;font-size:15px">INSTRUCTEUR TERRAIN - CONSIGNES D'ENTREE AU POSTE</strong>
      <button class="btn-voice" id="btnSpeak" onclick="toggleVoice()">Ecouter les consignes vocales</button>
    </div>
    <p id="speechText" style="color:#e2e8f0;font-size:15px;line-height:1.5;margin:0 0 12px"></p>
    <div class="sim-btns">
      <button class="sbtn act" id="m-pc" onclick="setMode('pc')">1. Entree PC Securite & Badgeage NFC</button>
      <button class="sbtn" id="m-qr" onclick="setMode('qr')">2. Oubli Badge (Scan QR 30s au Poste)</button>
      <button class="sbtn" id="m-ronde" onclick="setMode('ronde')">3. Ronde & Points de Controle</button>
    </div>
  </div>
</div>
<canvas id="cv" width="940" height="260"></canvas>
<div class="info-grid">
  <div class="card"><strong style="color:#38bdf8">1. Controle Reglementaire & Habilitations</strong><p id="infoHab" style="color:#cbd5e1;font-size:14px;margin:8px 0 0"></p></div>
  <div class="card"><strong style="color:#38bdf8">2. Procedure d'Entree au Poste / PC Securite</strong><p id="infoProc" style="color:#cbd5e1;font-size:14px;margin:8px 0 0"></p></div>
</div>
</div>
<script>
const JOBS={
  ssiap1:{
    tag:"TENUE ROUGE SSIAP 1",tagBg:"#dc262633",tagCol:"#fca5a5",color:"#ef4444",stripe:"#facc15",poste:"PC SECURITE INCENDIE",
    hab:"Carte Pro CNAPS + Diplome SSIAP 1 + SST + H0B0 a jour.",
    proc:"1. Presenter la carte CNAPS sur le lecteur NFC a l'entree du PC Securite. 2. Attendre le voyant vert et le deverrouillage de la porte. 3. Verifier la centrale SSI et signer la main courante.",
    vocal:"Bonjour agent SSIAP 1. En tenue rouge haute visibilite, dirige-toi vers l'entree du PC Securite. Presente ta carte professionnelle CNAPS sur le lecteur mural NFC. Des que le voyant passe au vert, la porte du PC se deverrouille et ta prise de poste est horodatee sans GPS."
  },
  ssiap2:{
    tag:"TENUE ROUGE CHEF D'EQUIPE SSIAP 2",tagBg:"#ea580c33",tagCol:"#fdba74",color:"#f97316",stripe:"#ffffff",poste:"PC CENTRAL & SUPERVISION",
    hab:"Carte Pro CNAPS + Diplome SSIAP 2 + SST + Recyclage valide.",
    proc:"1. Badging NFC au PC Central. 2. Controle de la presence des agents SSIAP 1 sur le cockpit. 3. Verification des registres de securite et des essais journaliers.",
    vocal:"Bonjour Chef d'Equipe SSIAP 2. A ton arrivee au PC Central, badge ta carte CNAPS sur la borne d'entree pour ouvrir l'acces superviseur et valider la prise de service de ton equipe incendie."
  },
  ads:{
    tag:"TENUE BLEU MARINE / NOIR ADS",tagBg:"#0284c733",tagCol:"#7dd3fc",color:"#1e3a8a",stripe:"#38bdf8",poste:"POSTE DE GARDE / ACCUEIL",
    hab:"Carte Pro CNAPS Surveillance Humaine + CQP APS + SST.",
    proc:"1. Se presenter au poste de garde en tenue reglementaire. 2. Badging NFC sur le terminal d'acces (ou scan QR 30s en cas d'oubli). 3. Controler les acces visiteurs et vehicules.",
    vocal:"Bonjour Agent de Prevention et de Securite. En tenue bleu marine avec ecusson CNAPS apparent, presente-toi au poste de garde et passe ton badge sur le lecteur NFC a l'entree. Une fois le voyant vert allume, tu peux acceder au poste et debuter le filtrage."
  },
  cyno:{
    tag:"TENUE INTERVENTION CYNOPHILE + CHIEN",tagBg:"#05966933",tagCol:"#6ee7b7",color:"#065f46",stripe:"#34d399",poste:"POSTE DE GARDE & RONDE EXTERIEURE",
    hab:"Carte Pro CNAPS Cynophile + Numero d'identification du chien + Vaccination a jour.",
    proc:"1. Garder le chien en laisse courte et museliere devant le lecteur du poste de garde. 2. Badging NFC sans contact. 3. Acceder au sas securise et lancer la ronde peripherique.",
    vocal:"Bonjour Agent Cynophile. Garde ton chien en laisse courte au pied devant le poste de garde, puis presente ta carte CNAPS sur le lecteur NFC mural. Des l'ouverture du sas, ta prise de poste et celle de ton chien sont enregistrees."
  }
};
let curJob="ssiap1",mode="pc",t=0,speaking=false;
function renderAvatar(j,mouthOpen){
  const d=JOBS[j];
  const dog=j==="cyno"?'<g transform="translate(122,125)"><ellipse cx="24" cy="30" rx="20" ry="12" fill="#475569"/><circle cx="38" cy="14" r="10" fill="#475569"/><polygon points="33,6 36,-4 40,6" fill="#334155"/><polygon points="41,6 45,-4 47,7" fill="#334155"/><rect x="8" y="38" width="6" height="18" fill="#334155"/><rect x="32" y="38" width="6" height="18" fill="#334155"/><line x1="0" y1="15" x2="32" y2="18" stroke="#34d399" stroke-width="2.5"/></g>':"";
  const mouth=mouthOpen?'<ellipse cx="80" cy="54" rx="5" ry="4" fill="#0f172a"/>':'<line x1="75" y1="54" x2="85" y2="54" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
  document.getElementById("avatarSvg").innerHTML='<svg viewBox="0 0 180 190" width="180" height="190">
    <path d="M52,32 Q80,12 108,32 L114,38 L46,38 Z" fill="#0f172a"/>
    <rect x="44" y="36" width="76" height="6" rx="3" fill="'+d.color+'"/>
    <circle cx="80" cy="48" r="18" fill="#f1c27d"/>
    <circle cx="74" cy="45" r="2.2" fill="#0f172a"/><circle cx="86" cy="45" r="2.2" fill="#0f172a"/>
    '+mouth+'
    <path d="M44,76 Q80,66 116,76 L124,165 L36,165 Z" fill="'+d.color+'"/>
    <rect x="40" y="108" width="80" height="9" fill="'+d.stripe+'" opacity="0.9"/>
    <rect x="40" y="124" width="80" height="9" fill="'+d.stripe+'" opacity="0.9"/>
    <rect x="88" y="84" width="22" height="10" rx="2" fill="#0f172a"/><text x="99" y="91" font-size="6" fill="#fff" text-anchor="middle" font-weight="bold">'+j.toUpperCase()+'</text>
    '+dog+'
  </svg>';
}
function selectJob(j){
  curJob=j;
  document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
  document.getElementById("t-"+j).classList.add("active");
  const d=JOBS[j];
  const tg=document.getElementById("tenueTag");
  tg.textContent=d.tag;tg.style.background=d.tagBg;tg.style.color=d.tagCol;
  document.getElementById("speechText").textContent=d.vocal;
  document.getElementById("infoHab").textContent=d.hab;
  document.getElementById("infoProc").textContent=d.proc;
  renderAvatar(j,false);
  t=0;
  if(speaking){window.speechSynthesis.cancel();speaking=false;speakNow();}
}
function setMode(m){
  mode=m;t=0;
  document.querySelectorAll(".sbtn").forEach(b=>b.classList.remove("act"));
  document.getElementById("m-"+m).classList.add("act");
}
function speakNow(){
  if(!("speechSynthesis" in window))return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(JOBS[curJob].vocal);
  u.lang="fr-FR";u.rate=0.95;u.pitch=0.82;
  const vs=window.speechSynthesis.getVoices();
  const fr=vs.find(v=>v.lang.startsWith("fr")&&(v.name.includes("Henri")||v.name.includes("Paul")||v.name.includes("Male")))||vs.find(v=>v.lang.startsWith("fr"));
  if(fr)u.voice=fr;
  u.onstart=()=>{speaking=true;document.getElementById("btnSpeak").textContent="Arreter la voix";document.getElementById("btnSpeak").classList.add("stop");document.getElementById("avWrap").classList.add("speaking");};
  u.onend=()=>{speaking=false;document.getElementById("btnSpeak").textContent="Ecouter les consignes vocales";document.getElementById("btnSpeak").classList.remove("stop");document.getElementById("avWrap").classList.remove("speaking");renderAvatar(curJob,false);};
  window.speechSynthesis.speak(u);
}
function toggleVoice(){
  if(speaking){window.speechSynthesis.cancel();speaking=false;document.getElementById("btnSpeak").textContent="Ecouter les consignes vocales";document.getElementById("btnSpeak").classList.remove("stop");document.getElementById("avWrap").classList.remove("speaking");renderAvatar(curJob,false);}
  else{speakNow();}
}
const cv=document.getElementById("cv"),ctx=cv.getContext("2d");
function loop(){
  t=(t+1)%300;
  if(speaking)renderAvatar(curJob,Math.floor(t/8)%2===0);
  ctx.clearRect(0,0,940,260);
  const d=JOBS[curJob];
  // Sol
  ctx.fillStyle="#0f172a";ctx.fillRect(0,215,940,45);
  // Batiment PC Securite / Poste de Garde a droite
  ctx.fillStyle="#1e293b";ctx.fillRect(610,35,280,180);
  ctx.strokeStyle="#38bdf8";ctx.lineWidth=2;ctx.strokeRect(610,35,280,180);
  ctx.fillStyle="#38bdf8";ctx.font="bold 14px system-ui";ctx.fillText(d.poste,635,62);
  // Porte + Lecteur NFC
  const unlocked=t>140;
  ctx.fillStyle=unlocked?"#064e3b":"#334155";ctx.fillRect(650,85,95,130);
  ctx.fillStyle=unlocked?"#10b981":"#ef4444";ctx.fillRect(618,125,22,34);
  ctx.fillStyle="#fff";ctx.font="bold 10px monospace";ctx.fillText(mode==="qr"?"QR":"NFC",620,145);
  // Agent en mouvement vers le lecteur
  const ax=Math.min(545,110+t*3.3);
  ctx.fillStyle=d.color;ctx.fillRect(ax,115,34,65);
  ctx.fillStyle=d.stripe;ctx.fillRect(ax,145,34,7);
  ctx.fillStyle="#f1c27d";ctx.beginPath();ctx.arc(ax+17,98,14,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#0f172a";ctx.fillRect(ax+2,82,30,6);
  ctx.fillStyle="#94a3b8";ctx.fillRect(ax+7,180,8,35);ctx.fillRect(ax+19,180,8,35);
  // Bras tendant le badge CNAPS ou smartphone
  if(t>100){
    ctx.strokeStyle="#f1c27d";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(ax+30,130);ctx.lineTo(612,140);ctx.stroke();
    ctx.fillStyle=mode==="qr"?"#38bdf8":"#facc15";ctx.fillRect(602,132,14,18);
  }
  // Chien si cynophile
  if(curJob==="cyno"){
    ctx.fillStyle="#64748b";ctx.fillRect(ax-48,175,38,22);ctx.beginPath();ctx.arc(ax-10,168,10,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#34d399";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax+5,148);ctx.lineTo(ax-12,168);ctx.stroke();
  }
  // Bandeau statut
  ctx.fillStyle=unlocked?"#10b981":"#fbbf24";ctx.font="bold 15px system-ui";

  ctx.fillText(unlocked?"BADGEAGE VALIDE -> PORTE PC SECURITE DEVERROUILLEE (PRISE DE POSTE OK)":"ETAPE 1 : L'AGENT S'APPROCHE DU LECTEUR NFC A L'ENTREE DU POSTE...",30,32);
  requestAnimationFrame(loop);
}
selectJob("ssiap1");loop();
</script></body></html>`));
app.get("/rgpd-cgu",(q,r)=>r.send("\u003c!DOCTYPE html\u003e\u003chtml lang=\"fr\"\u003e\u003cmeta charset=\"UTF-8\"\u003e\u003cbody style=\"font-family:sans-serif;background:#0f172a;color:#f8fafc;padding:24px\"\u003e\u003cdiv style=\"max-width:850px;margin:auto;background:#1e293b;padding:26px;border-radius:14px;border:1px solid #334155\"\u003e\u003ch2 style=\"color:#38bdf8;margin-top:0\"\u003e\u0026#128274; Notice RGPD (Art. 13), CSE \u0026amp; CGU (\u003ca href=\"/\" style=\"color:#38bdf8\"\u003eRetour\u003c/a\u003e)\u003c/h2\u003e\u003cp\u003e\u003cb\u003e1. Zero GPS (CNIL) :\u003c/b\u003e Aucun suivi GPS continu. Pointage par Badge Carte Pro CNAPS (NFC) ou Scan QR dynamique 30s.\u003c/p\u003e\u003cp\u003e\u003cb\u003e2. Controle CNAPS \u0026amp; DPAE :\u003c/b\u003e Verification art. L.612-20 et R.612-24 CSI (carte pro + identification chien cyno).\u003c/p\u003e\u003cp\u003e\u003cb\u003e3. Consultation CSE :\u003c/b\u003e Information/consultation CSE (art. L.2312-38 Code du travail). Mobile personnel volontaire uniquement.\u003c/p\u003e\u003cp\u003e\u003cb\u003e4. Hebergement UE \u0026amp; Droits :\u003c/b\u003e Donnees chiffrees hebergees en UE, synchronisation paie Comete, droits RGPD Art. 15-16.\u003c/p\u003e\u003c/div\u003e\u003c/body\u003e\u003c/html\u003e"));
app.get("/portail-client",(q,r)=>r.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portail Client - Dossiers Agents</title><style>body{font-family:system-ui,sans-serif;background:#090d16;color:#f1f5f9;margin:0;padding:20px}.w{max-width:920px;margin:auto}.nav{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}.nav a{padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;background:#1e293b;color:#94a3b8}.nav a.act{background:#0284c7;color:#fff}.card{background:#111827;border:1px solid #1e293b;border-radius:14px;padding:20px;margin-bottom:16px}.badge-new{background:#f59e0b22;color:#fbbf24;border:1px solid #f59e0b;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700}.badge-ok{background:#10b98122;color:#34d399;border:1px solid #10b981;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px}.box{background:#0f172a;padding:12px;border-radius:10px;border:1px solid #1e293b}h1{font-size:22px;margin:0 0 6px}small{color:#94a3b8}</style></head><body><div class="w"><div class="nav"><a href="/">1. Portail Agent</a><a href="/exploitation">2. Cockpit Exploitation & Comete</a><a href="/portail-client" class="act">3. Portail Client (Dossiers)</a><a href="/l-agent">Simulateur Metier</a></div><h1>Portail Client - Site Galerie Marchande Noyelles-Godault</h1><small>Consultation securisee des habilitations avant prise de poste (Conformite CNAPS & RGPD)</small><div class="card" style="margin-top:18px;border-left:4px solid #f59e0b"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><strong style="font-size:18px">Karim BENALI - Agent SSIAP 1 / ADS</strong><br><small>Matricule #AG-8492 - Affectation : Poste PC Securite Nord</small></div><span class="badge-new">1ERE INTERVENTION SUR SITE</span></div><div class="grid"><div class="box"><small>Carte Professionnelle CNAPS</small><br><strong>CAR-062-2029-04-18921</strong><br><span style="color:#34d399;font-size:12px">Valide (Controle API OK)</span></div><div class="box"><small>Diplomes & Recyclages</small><br><strong>SSIAP 1 + SST + H0B0</strong><br><span style="color:#34d399;font-size:12px">A jour jusqu'au 14/11/2028</span></div><div class="box"><small>Statut Planning Comete</small><br><strong>Vacation 07h00 - 19h00</strong><br><span style="color:#34d399;font-size:12px">Autorise a badger</span></div></div></div><div class="card" style="border-left:4px solid #10b981"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><strong style="font-size:18px">Sophie DELCROIX - Chef d'Equipe SSIAP 2</strong><br><small>Matricule #AG-5104 - Affectation : Ronde & Supervision</small></div><span class="badge-ok">AGENT HABITUEL SITE</span></div><div class="grid"><div class="box"><small>Carte Professionnelle CNAPS</small><br><strong>CAR-059-2028-11-77410</strong><br><span style="color:#34d399;font-size:12px">Valide (Controle API OK)</span></div><div class="box"><small>Diplomes & Recyclages</small><br><strong>SSIAP 2 + SST + Palpation</strong><br><span style="color:#34d399;font-size:12px">A jour jusqu'au 22/06/2027</span></div><div class="box"><small>Historique Site</small><br><strong>42 vacations realisees</strong><br><span style="color:#94a3b8;font-size:12px">Aucune anomalie</span></div></div></div></div></body></html>`));
app.get("/exploitation",(q,r)=>r.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cockpit Exploitation & Verrou Comete</title><style>body{font-family:system-ui,sans-serif;background:#090d16;color:#f1f5f9;margin:0;padding:20px}.w{max-width:920px;margin:auto}.nav{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}.nav a{padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;background:#1e293b;color:#94a3b8}.nav a.act{background:#0284c7;color:#fff}.panel{background:#111827;border:1px solid #1e293b;border-radius:14px;padding:22px;margin-bottom:18px}.alert{padding:16px;border-radius:12px;font-weight:700;margin:14px 0}.red{background:#7f1d1d44;border:1.5px solid #ef4444;color:#fca5a5}.green{background:#064e3b44;border:1.5px solid #10b981;color:#6ee7b7}button{padding:12px 18px;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:14px;margin-right:10px;margin-top:8px}.btn-test{background:#dc2626;color:#fff}.btn-comete{background:#f59e0b;color:#000}.btn-ok{background:#10b981;color:#000}button:disabled{opacity:0.4;cursor:not-allowed}</style></head><body><div class="w"><div class="nav"><a href="/">1. Portail Agent</a><a href="/exploitation" class="act">2. Cockpit Exploitation & Comete</a><a href="/portail-client">3. Portail Client (Dossiers)</a><a href="/l-agent">Simulateur Metier</a></div><h1>Cockpit Exploitation - Controle Planning Comete</h1><p style="color:#94a3b8">Demonstration du verrou anti-intrusion / anti-travail non planifie en temps reel</p><div class="panel"><h3>Test Terrain : Agent Renfort Non Planifie (Mehdi TAZI - #AG-9931)</h3><p style="color:#cbd5e1;font-size:14px">Scenario : L'agent se presente sur site et badge sa carte CNAPS, mais son affectation n'a pas encore ete saisie dans Comete.</p><div id="etat" class="alert red">STATUT ACTUEL : NON PLANIFIE DANS COMETE -> ACCES SITE BLOQUE</div><div><button class="btn-test" onclick="tenterBadge()">1. Simuler Badgeage Agent</button><button id="btnReg" class="btn-comete" onclick="activerComete()">2. Regulariser dans Comete (RE)</button><button id="btnRebadge" class="btn-ok" onclick="rebadger()" disabled>3. Re-badger sur Site</button></div><div id="log" style="margin-top:16px;font-family:monospace;font-size:13px;color:#94a3b8;background:#0f172a;padding:12px;border-radius:8px">[09:58] En attente d'action...</div></div></div><script>let planifie=false;function log(m){document.getElementById('log').innerHTML+='<br>'+m}function tenterBadge(){const e=document.getElementById('etat');if(!planifie){e.className='alert red';e.innerHTML='ACCES REFUSE : Agent #AG-9931 absent du planning Comete. Prise de poste bloquee.';log('<span style="color:#f87171">[BLOQUE] Tentative badgeage rejetee -> Alerte envoyee au Responsable Exploitation.</span>')}else{rebadger()}}function activerComete(){planifie=true;const e=document.getElementById('etat');e.className='alert green';e.innerHTML='SYNCHRO COMETE OK : Vacation validee + Dossier pousse vers le Portail Client.';document.getElementById('btnRebadge').disabled=false;log('<span style="color:#fbbf24">[COMETE] Affectation #AG-9931 creee et synchronisee. Verrou leve.</span>')}function rebadger(){const e=document.getElementById('etat');e.className='alert green';e.innerHTML='ACCES AUTORISE : Prise de poste validee pour Mehdi TAZI (#AG-9931).';log('<span style="color:#34d399">[SUCCES] Re-badgeage NFC valide. Debut de vacation horodate.</span>')}</script></body></html>`));
};

