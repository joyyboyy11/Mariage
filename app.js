(function(){
"use strict";

/* ============ CARTES ============ */
var DATA = {
  romantic:{label:"Romantique",pre:"r",cats:{
    conf:{n:"Confidences",dk:"#1F2A4D",lt:"#E8ECF8",t:[
      "Quel est ton souvenir préféré de nous deux ?",
      "Quand t’ai-je regardé pour la première fois en te disant « waouh » ?",
      "Quel endroit rêverais-tu de découvrir avec moi, rien que nous deux ?",
      "Quel mot ou quel geste te fait te sentir le plus aimé ?",
      "Quel petit geste de ma part te fait fondre ?",
      "Décris notre soirée parfaite, sans rien oublier.",
      "Quel moment de notre histoire referais-tu à l’identique ?",
      "Qu’aimerais-tu que nous fassions plus souvent ensemble ?"]},
    mots:{n:"Regards & mots doux",dk:"#B83A6B",lt:"#FCE9F0",t:[
      "Regardez-vous dans les yeux pendant 1 minute, sans parler ni rire.",
      "Dis 3 choses que tu adores chez moi, à voix basse.",
      "Murmure-moi ce qui t’a séduit chez moi.",
      "Écris-moi un mot doux et envoie-le-moi par message maintenant.",
      "Raconte-moi un rêve que tu as fait de nous.",
      "Dis-moi ce que tu as pensé de moi le jour de notre rencontre.",
      "Fais-moi un compliment sur un détail que je crois que tu n’as pas remarqué.",
      "Chuchote-moi ce que tu aimerais que nous fassions à nos prochaines retrouvailles."]},
    tend:{n:"Tendresse",dk:"#6B3F7A",lt:"#F1E8F5",t:[
      "Fermez les yeux 1 minute et imaginez un câlin l’un de l’autre.",
      "Décris-moi le câlin que tu rêves de me faire quand on se retrouve.",
      "Mets une chanson douce et écoutez-la ensemble, sans parler.",
      "Envoie-moi une photo de l’endroit où tu es, avec un mot tendre.",
      "Dis-moi comment tu aimes qu’on te caresse les cheveux.",
      "Montre-moi à la caméra ton objet qui te fait penser à nous.",
      "Respirez ensemble au même rythme pendant 1 minute.",
      "Envoie un baiser à la caméra, puis attrape celui de l’autre."]},
    sens:{n:"Sensualité",dk:"#8C1C32",lt:"#FBE6EA",t:[
      "Décris-moi un massage idéal, en détail, à voix basse.",
      "Décris le baiser lent que tu me donnerais en ce moment.",
      "Dis-moi quel parfum ou quelle odeur chez moi te rend nostalgique.",
      "Murmure-moi l’endroit où tu aimerais recevoir un baiser.",
      "Raconte-moi ton plus beau souvenir de nous deux, avec tous les sens.",
      "Dansez chacun de votre côté sur la même chanson, en vous regardant.",
      "Dis-moi quel détail de mon corps tu aimes toucher.",
      "Écris-moi trois mots qui te donnent des frissons."]},
    defi:{n:"Défis du soir",dk:"#B07A12",lt:"#FBF1D9",t:[
      "Dînez chacun de votre côté, en même temps, devant la caméra.",
      "Composez une playlist de 5 chansons « pour nous », chacun en ajoute une à tour de rôle.",
      "Habillez-vous comme pour un grand rendez-vous… et faites-vous un défilé.",
      "Offre à l’autre un moment détente : tu lui lis un texte ou tu lui racontes une histoire.",
      "Écrivez chacun 3 envies pour vos retrouvailles, puis comparez.",
      "Prenez un selfie ensemble en visio et choisissez la légende.",
      "Dansez dans votre salon sur la chanson de votre premier rendez-vous.",
      "Choisissez une date de retrouvailles et planifiez la soirée parfaite."]},
    joker:{n:"Joker",dk:"#2A0F1C",lt:"#F7E6C4",joker:true,t:[
      "Passe ton tour : l’autre t’envoie un message tendre.",
      "Choisis toi-même la famille de ta prochaine carte.",
      "L’autre te fait un compliment sincère.",
      "L’autre te chante deux lignes d’une chanson d’amour.",
      "Pause : un baiser à la caméra, puis on repart."]}
  }},
  nuit:{label:"Édition Nuit",pre:"n",cats:{
    fant:{n:"Fantasmes",dk:"#3B1F5E",lt:"#EDE6F7",t:[
      "Quel est le moment le plus excitant que nous ayons vécu ensemble ?",
      "Qu’est-ce qui t’attire le plus chez moi physiquement ?",
      "Où aimerais-tu que nous fassions l’amour, un jour, en dehors de la chambre ?",
      "Quelle tenue te fait craquer sur moi ?",
      "Quelle chose rêves-tu que j’ose te proposer ?",
      "Quel baiser te fait perdre la tête ?",
      "Qu’est-ce qui te met immédiatement dans l’ambiance ?",
      "Raconte-moi un fantasme que tu n’as jamais osé dire, sans jugement."]},
    prov:{n:"Provocations",dk:"#B83A6B",lt:"#FCE9F0",t:[
      "Chuchote-moi ce que tu as envie de me faire quand on se retrouve.",
      "Décris-moi, sans me toucher, ce que tu ferais dans 10 minutes si j’étais là.",
      "Fixe la caméra en te mordant doucement la lèvre pendant 30 secondes.",
      "Envoie-moi un message très coquin, maintenant.",
      "Dis-moi ce que tu préfères sur mon corps, en détail.",
      "Raconte notre meilleure nuit comme si tu la revivais.",
      "Dis-moi à voix basse trois choses que tu veux que je te fasse.",
      "Dis-moi ce qui te donne le plus de frissons quand je te touche."]},
    prel:{n:"Préliminaires",dk:"#8C1C32",lt:"#FBE6EA",t:[
      "Déshabille-toi lentement devant la caméra, un vêtement à la fois, si l’autre le souhaite.",
      "Décris-moi comment tu m’embrasserais, de la nuque jusqu’au bas du dos.",
      "Raconte-moi comment tu remonterais mon bras avec tes lèvres, du poignet à l’épaule.",
      "Ferme les yeux : l’autre te décrit des caresses, tu imagines.",
      "Décris le massage à l’huile que tu me ferais, du dos jusqu’aux pieds.",
      "Dis-moi où tu m’embrasserais partout sauf sur la bouche.",
      "Murmure ce que tu me ferais si tu étais assis derrière moi, collé à moi.",
      "Raconte comment tu ferais fondre un carré de chocolat sur ma peau."]},
    corps:{n:"Corps à corps",dk:"#5A0F22",lt:"#F7DDE2",t:[
      "Décris notre façon idéale de faire l’amour lentement, les yeux dans les yeux.",
      "Dis à l’autre exactement où et comment tu veux être touché.",
      "Dis-moi comment tu aimerais que je te mène pendant 10 minutes.",
      "Décris la douche idéale à deux, en détail.",
      "Inversez les rôles : décris ce que tu ferais si tu menais la danse.",
      "Décris un massage sensuel de plus en plus proche des zones sensibles.",
      "Raconte où tu aimerais faire l’amour, en dehors de la chambre.",
      "Dis-moi ce que tu voudrais offrir comme plaisir à l’autre, sans rien attendre en retour."]},
    jeux:{n:"Jeux & défis",dk:"#B07A12",lt:"#FBF1D9",t:[
      "Rejouez votre première rencontre, comme si vous ne vous connaissiez pas.",
      "Mets la tenue préférée de l’autre pour lui faire une surprise en visio.",
      "Vous êtes deux inconnus dans un bar : séduisez-vous à distance.",
      "L’autre te donne 3 ordres coquins ; tu obéis dans vos limites.",
      "Chaud-froid : décris une partie de ton corps, l’autre dit « chaud » ou « froid ».",
      "Rappelez-vous votre mot pour tout arrêter, puis improvisez une scène de séduction.",
      "Écrivez chacun un fantasme, lisez-les à voix haute et décidez ensemble de les garder pour plus tard ou non.",
      "Planifiez votre prochaine nuit ensemble : lieu, ambiance, tenue."]},
    joker:{n:"Joker",dk:"#14070E",lt:"#F7E6C4",joker:true,t:[
      "Passe ton tour : l’autre te décrit un massage de 3 minutes.",
      "Choisis la famille de ta prochaine carte.",
      "L’autre te fait un compliment très coquin.",
      "Échange cette situation contre une confidence de ton choix.",
      "Pause : un baiser lent à la caméra, puis on repart."]}
  }}
};

function getCard(id){
  var p = id.split(":");
  var ed = p[0]==="n" ? DATA.nuit : DATA.romantic;
  var cat = ed.cats[p[1]];
  return {text:cat.t[+p[2]], cat:cat};
}

/* ============ OUTILS ============ */
function $(id){return document.getElementById(id)}
var uid=null, db=null, roomRef=null, connRef=null, code=null, seat=-1, room=null;
var shownCard=null, flipTimer=null, lastReact=null, lastScreen="";
var SCREENS=["config","home","lobby","game","end"];

function show(id){SCREENS.forEach(function(s){$(s).classList.toggle("hidden", s!==id)})}
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove("on")},3200)}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function genCode(){var c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",s="";for(var i=0;i<5;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function store(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)||""}catch(e){return ""}}
function myName(){var n=$("name").value.trim();if(n)store("en_name",n);return n}

/* thème */
$("theme").onclick=function(){
  var r=document.documentElement;
  var dark=r.getAttribute("data-theme")==="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);
  r.setAttribute("data-theme",dark?"light":"dark");
};

/* ============ ACCUEIL ============ */
var chosen={};
function selectedEdition(){return document.querySelector("input[name=ed]:checked").value}
function renderChips(){
  var ed=selectedEdition(), cats=DATA[ed].cats, box=$("chips");
  box.innerHTML=""; chosen={};
  Object.keys(cats).forEach(function(k){
    chosen[k]=true;
    var b=document.createElement("button");
    b.type="button";b.className="chip";
    b.style.setProperty("--c",cats[k].joker?"#B07A12":cats[k].dk);
    b.setAttribute("aria-pressed","true");
    b.textContent=cats[k].n+" ("+cats[k].t.length+")";
    b.onclick=function(){chosen[k]=!chosen[k];b.setAttribute("aria-pressed",chosen[k]?"true":"false")};
    box.appendChild(b);
  });
  $("adultBox").classList.toggle("hidden", ed!=="nuit");
}
Array.prototype.forEach.call(document.querySelectorAll("input[name=ed]"),function(r){r.onchange=renderChips});

function createRoom(){
  var name=myName(); if(!name){toast("Entre ton prénom d’abord.");return}
  var ed=selectedEdition();
  var cats=Object.keys(chosen).filter(function(k){return chosen[k]});
  if(!cats.length){toast("Choisis au moins une famille de cartes.");return}
  if(ed==="nuit"&&!$("adult").checked){toast("Coche la confirmation adultes et consentants.");return}
  tryCreate(0,name,ed,cats);
}
function tryCreate(n,name,ed,cats){
  var c=genCode(), ref=db.ref("rooms/"+c);
  ref.transaction(function(cur){
    if(cur!==null) return;
    var p={}; p.p0={uid:uid,name:name,online:true};
    return {edition:ed,cats:cats,players:p,state:{status:"lobby"},createdAt:firebase.database.ServerValue.TIMESTAMP};
  },function(err,ok){
    if(err){toast("Erreur : "+err.message);return}
    if(!ok){if(n<5)tryCreate(n+1,name,ed,cats);return}
    enterRoom(c);
  },false);
}

function joinRoom(){
  var name=myName(); if(!name){toast("Entre ton prénom d’abord.");return}
  var c=($("code").value||"").trim().toUpperCase();
  if(c.length<4){toast("Entre le code de la salle.");return}
  db.ref("rooms/"+c).once("value").then(function(snap){
    var r=snap.val();
    if(!r){toast("Salle introuvable.");return}
    var pl=r.players||{};
    var mine=(pl.p0&&pl.p0.uid===uid)||(pl.p1&&pl.p1.uid===uid);
    if(r.edition==="nuit"&&!mine&&!confirm("Cette salle utilise l’Édition Nuit (18+). Vous êtes adultes et consentants ?")) return;
    db.ref("rooms/"+c+"/players").transaction(function(p){
      p=p||{};
      if(p.p0&&p.p0.uid===uid){p.p0.name=name;return p}
      if(p.p1&&p.p1.uid===uid){p.p1.name=name;return p}
      if(!p.p0){p.p0={uid:uid,name:name,online:true};return p}
      if(!p.p1){p.p1={uid:uid,name:name,online:true};return p}
      return;
    },function(err,ok){
      if(err||!ok){toast("Salle complète ou inaccessible.");return}
      enterRoom(c);
    },false);
  }).catch(function(e){toast("Erreur : "+e.message)});
}

/* ============ SALLE ============ */
function enterRoom(c){
  leaveListeners();
  code=c; store("en_room",c);
  roomRef=db.ref("rooms/"+c);
  history.replaceState(null,"",location.pathname+"?room="+c);
  roomRef.on("value",onRoom,function(e){toast("Connexion perdue : "+e.message)});
}
function leaveListeners(){
  if(roomRef)roomRef.off(); if(connRef)connRef.off();
  roomRef=null;connRef=null;
}
function leave(){
  leaveListeners();
  code=null;seat=-1;room=null;shownCard=null;lastReact=null;
  store("en_room",null);
  history.replaceState(null,"",location.pathname);
  $("card").classList.remove("flipped");
  show("home");
}
function setupPresence(){
  if(connRef)connRef.off();
  connRef=db.ref(".info/connected");
  connRef.on("value",function(s){
    if(s.val()!==true||seat<0||!roomRef)return;
    var r=roomRef.child("players/p"+seat+"/online");
    r.onDisconnect().set(false); r.set(true);
  });
}

function onRoom(snap){
  room=snap.val();
  if(!room){toast("Cette salle n’existe plus.");leave();return}
  var pl=room.players||{}, was=seat;
  seat=(pl.p0&&pl.p0.uid===uid)?0:(pl.p1&&pl.p1.uid===uid)?1:-1;
  if(seat<0){toast("Accès à la salle impossible.");leave();return}
  if(was!==seat)setupPresence();
  render();
}

function partner(){var p=(room.players||{})["p"+(1-seat)];return p||null}
function pname(){var p=partner();return p?p.name:"Ton partenaire"}
function status(){return (room.state&&room.state.status)||"lobby"}

function render(){
  var st=status();
  if(st==="lobby")renderLobby();
  else if(st==="playing")renderGame();
  else renderEnd();
}

function renderLobby(){
  show("lobby");
  $("roomCode").textContent=code;
  $("roomEd").textContent=DATA[room.edition].label+" · "+room.cats.map(function(k){return DATA[room.edition].cats[k].n}).join(", ");
  var url=location.href.split("?")[0]+"?room="+code;
  $("link").value=url;
  var ul=$("players");ul.innerHTML="";
  [0,1].forEach(function(i){
    var p=(room.players||{})["p"+i], li=document.createElement("li");
    var d=document.createElement("span");d.className="dot"+(p&&p.online?" on":"");
    var t=document.createElement("span");
    t.textContent=p?p.name+(i===seat?" (toi)":""):"En attente de ton partenaire…";
    li.appendChild(d);li.appendChild(t);ul.appendChild(li);
  });
  var both=!!partner();
  $("start").classList.toggle("hidden",seat!==0);
  $("start").disabled=!both;
  $("lobbyHint").textContent=seat===0?(both?"Tout le monde est là, tu peux lancer.":"Envoie le lien pour inviter ton partenaire."):"En attente que "+pname()+" lance la partie.";
}

function renderFace(id){
  var c=getCard(id), f=$("front");
  f.style.setProperty("--dk",c.cat.dk);f.style.setProperty("--lt",c.cat.lt);
  f.className="face front"+(c.cat.joker?" joker":"");
  f.innerHTML='<div class="tag"></div><div class="h">♥</div><p></p>';
  f.querySelector(".tag").textContent=c.cat.n;
  f.querySelector("p").textContent=c.text;
}

function renderGame(){
  show("game");
  var s=room.state, p=partner();
  $("partner").textContent=pname()+(p&&p.online?" · en ligne":" · hors ligne");
  $("dot").className="dot"+(p&&p.online?" on":"");
  var total=(s.deck||[]).length, remaining=total-(s.pos||0)+(s.cur?1:0);
  $("count").textContent=remaining+" carte(s) restante(s)";
  $("prog").style.width=(total?(total-remaining)/total*100:0)+"%";
  var mine=s.turn===seat, paused=!!s.paused, cur=s.cur||null;
  $("turn").innerHTML=mine?"À <b>toi</b> de tirer":"<b></b> tire une carte";
  if(!mine)$("turn").querySelector("b").textContent=pname();
  $("hint").textContent=paused?"Partie en pause.":cur?"Jouez cette carte ensemble. Pas envie ? Prenez-en une autre.":(mine?"Touche la carte pour la tirer.":"En attente de "+pname()+"…");
  $("draw").classList.toggle("hidden",!!cur);
  $("draw").disabled=!mine||paused;
  $("done").classList.toggle("hidden",!cur);
  $("skip").classList.toggle("hidden",!cur);
  $("done").disabled=paused; $("skip").disabled=paused||(s.pos||0)>=total;
  $("stack").disabled=!!cur||!mine||paused;

  /* retournement synchronisé */
  var card=$("card");
  if(cur!==shownCard){
    var had=shownCard; shownCard=cur;
    clearTimeout(flipTimer);
    card.classList.remove("flipped");
    if(cur){flipTimer=setTimeout(function(){renderFace(cur);void card.offsetWidth;card.classList.add("flipped")},had?450:60)}
  }

  /* historique */
  var log=s.log||[], ol=$("hist");ol.innerHTML="";
  for(var i=log.length-1;i>=0;i--){
    var li=document.createElement("li");
    var who=(room.players["p"+log[i].s]||{}).name||"?";
    li.textContent=who+" — "+getCard(log[i].c).text;ol.appendChild(li);
  }
  $("histBox").classList.toggle("hidden",!log.length);

  /* pause */
  $("pauseBox").classList.toggle("hidden",!paused);
  if(paused){$("pauseTxt").textContent=(s.paused.by===seat?"Tu as":pname()+" a")+" demandé une pause. Prenez le temps qu’il faut ♥";}

  /* réactions */
  var r=room.react;
  if(r&&r.t!==lastReact){
    if(lastReact!==null&&r.by!==seat)floatEmoji(r.e);
    lastReact=r.t;
  } else if(!r&&lastReact===null){lastReact=0}
}

function renderEnd(){
  show("end");
  $("pauseBox").classList.add("hidden");
  var n=(room.state.played||0);
  $("endTxt").textContent=((room.players.p0||{}).name||"")+" et "+((room.players.p1||{}).name||"")+", vous avez joué "+n+" carte(s). La suite vous appartient.";
  $("again").classList.toggle("hidden",seat!==0);
}

function floatEmoji(e){
  var s=document.createElement("span");
  s.textContent=e;s.style.left=(15+Math.random()*70)+"%";
  $("float").appendChild(s);setTimeout(function(){s.remove()},2300);
}

/* ============ ACTIONS (transactions synchronisées) ============ */
function act(fn){
  if(!roomRef)return;
  roomRef.child("state").transaction(function(s){
    if(!s||s.status!=="playing")return s;
    var r=fn(s); return r===false?undefined:s;
  },null,false);
}
function startGame(){
  if(seat!==0||!partner())return;
  var ed=DATA[room.edition], ids=[];
  room.cats.forEach(function(k){ed.cats[k].t.forEach(function(_,i){ids.push(ed.pre+":"+k+":"+i)})});
  shuffle(ids);
  roomRef.child("state").set({status:"playing",deck:ids,pos:0,turn:Math.random()<0.5?0:1,played:0});
}
function drawCard(){
  act(function(s){
    if(s.cur||s.paused||s.turn!==seat)return false;
    if(s.pos>=s.deck.length){s.status="ended";return true}
    s.cur=s.deck[s.pos];s.pos++;return true;
  });
}
function doneCard(){
  act(function(s){
    if(!s.cur||s.paused)return false;
    s.log=s.log||[];s.log.push({s:s.turn,c:s.cur});
    s.played=(s.played||0)+1;s.cur=null;s.turn=1-s.turn;
    if(s.pos>=s.deck.length)s.status="ended";
    return true;
  });
}
function skipCard(){
  act(function(s){
    if(!s.cur||s.paused||s.pos>=s.deck.length)return false;
    s.deck.push(s.cur);s.cur=s.deck[s.pos];s.pos++;return true;
  });
}
function setPause(on){
  act(function(s){s.paused=on?{by:seat}:null;return true});
}
function sendReact(e){
  if(!roomRef)return;
  roomRef.child("react").set({by:seat,e:e,t:Date.now()});
  floatEmoji(e);
}

/* ============ ÉVÉNEMENTS ============ */
$("create").onclick=createRoom;
$("join").onclick=joinRoom;
$("start").onclick=startGame;
$("again").onclick=startGame;
$("stack").onclick=drawCard;
$("draw").onclick=drawCard;
$("done").onclick=doneCard;
$("skip").onclick=skipCard;
$("pause").onclick=function(){setPause(true)};
$("resume").onclick=function(){setPause(false)};
["leave1","leave2","leave3"].forEach(function(id){$(id).onclick=function(){if(confirm("Quitter la salle ?"))leave()}});
Array.prototype.forEach.call(document.querySelectorAll(".react button"),function(b){b.onclick=function(){sendReact(b.getAttribute("data-e"))}});
$("copy").onclick=function(){
  var v=$("link").value;
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(function(){toast("Lien copié ♥")},function(){$("link").select();toast("Copie le lien manuellement.")})}
  else{$("link").select();try{document.execCommand("copy");toast("Lien copié ♥")}catch(e){toast("Copie le lien manuellement.")}}
};
if(navigator.share){$("share").classList.remove("hidden");$("share").onclick=function(){navigator.share({title:"Entre Nous",text:"Viens jouer avec moi ♥",url:$("link").value}).catch(function(){})}}
$("code").addEventListener("input",function(){this.value=this.value.toUpperCase()});

/* ============ DÉMARRAGE ============ */
function boot(){
  $("name").value=load("en_name");
  renderChips();
  var cfg=window.FIREBASE_CONFIG, why="";
  if(!cfg) why="Le fichier firebase-config.js est introuvable ou vide. Vérifie qu’il est bien déployé à côté de index.html, puis vide le cache (Ctrl+F5).";
  else if(String(cfg.apiKey||"").indexOf("VOTRE")===0||String(cfg.databaseURL||"").indexOf("VOTRE")>=0) why="Les valeurs « VOTRE_… » de firebase-config.js n’ont pas été remplacées, ou l’ancienne version du fichier est encore en ligne (vide le cache).";
  else if(typeof firebase==="undefined") why="Le SDK Firebase n’a pas pu se charger (connexion, bloqueur de publicités ou réseau). Recharge la page.";
  else if(!cfg.databaseURL) why="Il manque databaseURL dans firebase-config.js. Crée d’abord la Realtime Database, puis recopie la config : l’URL s’y ajoute.";
  else { try{firebase.initializeApp(cfg);db=firebase.database()}catch(e){why="Erreur Firebase : "+e.message} }
  if(why){$("cfgWhy").textContent=why;show("config");return}
  firebase.auth().signInAnonymously().then(function(cred){
    uid=cred.user.uid;
    var urlRoom=(new URLSearchParams(location.search).get("room")||"").toUpperCase();
    if(urlRoom){
      $("code").value=urlRoom;
      $("createPanel").classList.add("hidden");
      show("home");
      if($("name").value){/* nom déjà connu : on peut rejoindre directement */}
    } else {
      show("home");
    }
    var saved=load("en_room");
    var target=urlRoom||saved;
    if(target){
      db.ref("rooms/"+target+"/players").once("value").then(function(s){
        var p=s.val()||{};
        if((p.p0&&p.p0.uid===uid)||(p.p1&&p.p1.uid===uid))enterRoom(target);
        else if(saved&&!urlRoom)store("en_room",null);
      }).catch(function(){});
    }
  }).catch(function(e){show("home");toast("Connexion impossible : "+e.message)});
}
boot();
})();
