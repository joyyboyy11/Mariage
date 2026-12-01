(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NBSP = "\u00a0";

  /* ✏️ PERSONNALISATION ------------------------------------------------- */
  var DEPUIS = "";   // Date de votre rencontre (AAAA-MM-JJ), ex. "2023-05-14". Laisse vide pour masquer le compteur.
  var RDV = "Rendez-vous ce soir. Mets ta plus belle tenue, je m’occupe du reste.";
  var MESSAGE_PARTAGE = "J’ai dit OUI ! 💍❤️";
  /* --------------------------------------------------------------------- */

  var main = $("contenu");
  main.inert = true; // la page est inaccessible tant que l’enveloppe n’est pas ouverte

  /* ---------- Musique (optionnelle : audio/musique.mp3) ---------- */
  var audio = $("musique"), bSon = $("son"), VOL = 0.6, fade = null, repriseApresOnglet = false;
  audio.volume = 0;
  function etatSon(on) {
    bSon.classList.toggle("on", on);
    bSon.setAttribute("aria-pressed", on ? "true" : "false");
    bSon.setAttribute("aria-label", on ? "Couper la musique" : "Activer la musique");
  }
  function fondu(cible, fin) {
    clearInterval(fade);
    fade = setInterval(function () {
      var v = audio.volume, pas = cible > v ? 0.04 : -0.04;
      if ((pas > 0 && v + pas >= cible) || (pas < 0 && v + pas <= cible)) {
        audio.volume = cible; clearInterval(fade); if (fin) fin();
      } else { audio.volume = Math.max(0, Math.min(1, v + pas)); }
    }, 60);
  }
  function jouer() {
    var p = audio.play();
    if (p && p.then) p.then(function () { etatSon(true); fondu(VOL); }).catch(function () { etatSon(false); });
  }
  function couper() { etatSon(false); fondu(0, function () { audio.pause(); }); }
  function sonPret() { bSon.hidden = false; }
  if (audio.readyState >= 1) sonPret(); else audio.addEventListener("loadedmetadata", sonPret);
  bSon.addEventListener("click", function () { if (audio.paused) jouer(); else couper(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && !audio.paused) { repriseApresOnglet = true; audio.pause(); }
    else if (!document.hidden && repriseApresOnglet) { repriseApresOnglet = false; audio.play().catch(function () {}); }
  });

  /* ---------- Intro : ouverture de l’enveloppe ---------- */
  $("ouvrir").addEventListener("click", function () {
    var b = this;
    if (b.disabled) return;
    b.disabled = true; b.classList.add("ouvre");
    if (!bSon.hidden) jouer(); // lancé directement dans le geste de l’utilisateur
    setTimeout(function () {
      $("intro").classList.add("ferme");
      document.body.classList.remove("verrou", "intro-on");
      main.inert = false;
      observer();
    }, calme ? 0 : 650);
  });

  /* ---------- Apparition au défilement + lettre écrite à la main ---------- */
  var obs = "IntersectionObserver" in window ? new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      if (!i.isIntersecting) return;
      i.target.classList.add("vu"); obs.unobserve(i.target);
      if (i.target.classList.contains("papier")) ecrire();
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }) : null;
  function observer() {
    document.querySelectorAll(".reveal").forEach(function (el) { if (obs) obs.observe(el); else el.classList.add("vu"); });
    if (!obs) ecrire();
  }

  var lettre = $("texte-lettre"), texteLettre = lettre.textContent.trim(), ecrit = false;
  lettre.innerHTML = '<span class="sr"></span><span class="ec" aria-hidden="true"></span><span class="reste" aria-hidden="true"></span>';
  lettre.querySelector(".sr").textContent = texteLettre;
  lettre.querySelector(".reste").textContent = texteLettre; // réserve la place : pas de saut de mise en page
  function ecrire() {
    if (ecrit) return; ecrit = true;
    var ec = lettre.querySelector(".ec"), re = lettre.querySelector(".reste"), i = 0;
    if (calme) { ec.textContent = texteLettre; re.textContent = ""; lettre.classList.add("fini"); return; }
    (function tape() {
      i++;
      ec.textContent = texteLettre.slice(0, i); re.textContent = texteLettre.slice(i);
      if (i < texteLettre.length) setTimeout(tape, /[.,;:]/.test(texteLettre.charAt(i - 1)) ? 170 : 32);
      else lettre.classList.add("fini");
    })();
  }

  /* ---------- Barre de progression, lueur de la souris, effet 3D ---------- */
  var enCours = false;
  addEventListener("scroll", function () {
    if (enCours) return; enCours = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      $("progress").style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
      enCours = false;
    });
  }, { passive: true });
  var lueur = $("lueur"), tilt = $("tilt");
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    lueur.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    if (calme) return;
    var r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = (Math.abs(x) < 1.2 && Math.abs(y) < 1.2)
      ? "perspective(800px) rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg)" : "";
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () { tilt.style.transform = ""; });

  /* ---------- Cœurs flottants ---------- */
  if (!calme) for (var k = 0; k < 14; k++) {
    var c = document.createElement("span");
    c.textContent = "♥";
    c.style.left = Math.random() * 100 + "%";
    c.style.fontSize = 10 + Math.random() * 18 + "px";
    c.style.animationDuration = 12 + Math.random() * 14 + "s";
    c.style.animationDelay = -Math.random() * 20 + "s";
    $("coeurs").appendChild(c);
  }

  /* ---------- Galerie : agrandissement, clavier et balayage ---------- */
  var vign = Array.prototype.slice.call(document.querySelectorAll(".vignette")), cur = 0, lb = $("lightbox");
  function voir(i) {
    cur = (i + vign.length) % vign.length;
    var im = vign[cur].querySelector("img");
    $("lb-img").src = im.currentSrc || im.src; $("lb-img").alt = im.alt;
    $("lb-cap").textContent = vign[cur].querySelector("span").textContent;
  }
  function ouvrirLb(i) { voir(i); lb.hidden = false; document.body.classList.add("verrou"); $("lb-x").focus(); }
  function fermerLb() { lb.hidden = true; document.body.classList.remove("verrou"); vign[cur].focus(); }
  vign.forEach(function (b, i) { b.addEventListener("click", function () { ouvrirLb(i); }); });
  $("lb-x").addEventListener("click", fermerLb);
  $("lb-prec").addEventListener("click", function () { voir(cur - 1); });
  $("lb-suiv").addEventListener("click", function () { voir(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) fermerLb(); });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) voir(cur + (dx < 0 ? 1 : -1));
  });
  addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") fermerLb();
    else if (e.key === "ArrowLeft") voir(cur - 1);
    else if (e.key === "ArrowRight") voir(cur + 1);
    else if (e.key === "Tab") { // garde le focus dans la fenêtre
      var f = [$("lb-x"), $("lb-prec"), $("lb-suiv")], i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------- 10 raisons : cartes qui se retournent ---------- */
  var cartes = document.querySelectorAll(".carte");
  cartes.forEach(function (b, i) {
    b.addEventListener("click", function () {
      var on = b.classList.toggle("retourne");
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", "Raison " + (i + 1) + (on ? " : " + b.querySelector(".dos").textContent : " : touche pour la découvrir"));
      $("fin-raisons").textContent = document.querySelectorAll(".carte.retourne").length === cartes.length
        ? "Et il y en a mille autres que je te dirai toute ma vie." : "";
    });
  });

  /* ---------- Compteur « ensemble depuis » ---------- */
  if (DEPUIS) {
    var d0 = new Date(DEPUIS + "T00:00:00");
    if (!isNaN(d0)) {
      $("compteur").hidden = false;
      var maj = function () {
        var s = Math.max(0, Math.floor((Date.now() - d0) / 1000));
        var v = [[Math.floor(s / 86400), "jour"], [Math.floor(s % 86400 / 3600), "heure"], [Math.floor(s % 3600 / 60), "minute"], [s % 60, "seconde"]];
        $("chiffres").innerHTML = v.map(function (x) {
          return "<div><b>" + x[0] + "</b><small>" + x[1] + (x[0] > 1 ? "s" : "") + "</small></div>";
        }).join("");
      };
      maj(); setInterval(maj, 1000);
    }
  }

  /* ---------- Bouton « Non » qui s’échappe (reste toujours dans la zone) ---------- */
  var non = $("non"), oui = $("oui"), choix = $("choix"), n = 0, dernier = 0;
  var phrases = ["Non", "Tu es sûre" + NBSP + "?", "Réfléchis bien…", "Vraiment" + NBSP + "?", "Regarde-moi…", "Allez, dis oui" + NBSP + "!"];
  function fuir(e) {
    if (e && e.cancelable) e.preventDefault();
    var t = Date.now(); if (t - dernier < 250) return; dernier = t; // évite les doubles déclenchements
    n++;
    non.textContent = phrases[Math.min(n, phrases.length - 1)];
    var m = 8, s = Math.max(0.6, 1 - n * 0.06);
    var xmin = m - non.offsetLeft, xmax = choix.clientWidth - non.offsetLeft - non.offsetWidth - m;
    var ymax = Math.max(0, (choix.clientHeight - non.offsetHeight) / 2 - m);
    var x = xmin + Math.random() * (xmax - xmin), y = (Math.random() * 2 - 1) * ymax;
    non.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")";
    oui.style.transform = "scale(" + Math.min(1.35, 1 + n * 0.06) + ")";
  }
  non.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") fuir(e); });
  non.addEventListener("pointerdown", fuir);
  non.addEventListener("focus", fuir);
  non.addEventListener("click", fuir);

  /* ---------- Confettis et feux d’artifice ---------- */
  var cv = $("fx"), cx = cv.getContext("2d"), parts = [], anim = null;
  function taille() {
    var d = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * d; cv.height = innerHeight * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener("resize", taille); taille();
  function demarrer() { if (!anim) boucle(); }
  function lancer() {
    var cols = ["#f0a9b4", "#e9c98f", "#f6eef4", "#d96a86"];
    for (var i = 0; i < 140; i++) parts.push({ t: "c", x: innerWidth / 2, y: innerHeight / 2, vx: (Math.random() - 0.5) * 16, vy: Math.random() * -14 - 3, s: Math.random() * 14 + 8, c: cols[i % 4], l: 1 });
    demarrer();
  }
  function feu(x, y) {
    var cols = ["#f0a9b4", "#e9c98f", "#fbe9c6", "#ffffff", "#d96a86"], c = cols[Math.floor(Math.random() * cols.length)];
    for (var i = 0; i < 70; i++) {
      var a = Math.random() * 6.283, v = Math.random() * 6 + 2;
      parts.push({ t: "f", x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: c, l: 1 });
    }
    demarrer();
  }
  function spectacle() {
    lancer();
    for (var i = 0; i < 9; i++) setTimeout(function () { feu(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.12 + Math.random() * 0.4)); }, 500 + i * 450);
  }
  function boucle() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.l > 0 && p.y < innerHeight + 40; });
    parts.forEach(function (p) {
      cx.globalAlpha = Math.max(p.l, 0); cx.fillStyle = p.c;
      if (p.t === "f") {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.06; p.l -= 0.012;
        cx.beginPath(); cx.arc(p.x, p.y, 2.2, 0, 6.283); cx.fill();
      } else {
        p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.l -= 0.004;
        cx.font = p.s + "px serif"; cx.fillText("♥", p.x, p.y);
      }
    });
    cx.globalAlpha = 1;
    anim = parts.length ? requestAnimationFrame(boucle) : null;
    if (!anim) cx.clearRect(0, 0, innerWidth, innerHeight);
  }

  /* ---------- Page « Oui » ---------- */
  $("partager").href = "https://wa.me/?text=" + encodeURIComponent(MESSAGE_PARTAGE);
  $("rdv").textContent = RDV;
  var rep = $("reponse"), chrono = null;
  function fmt(s) {
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60, p = function (v) { return (v < 10 ? "0" : "") + v; };
    return (h ? h + ":" : "") + p(m) + ":" + p(x);
  }
  function fermerReponse() {
    clearInterval(chrono);
    rep.classList.remove("on"); rep.hidden = true;
    main.inert = false;
    document.body.classList.remove("verrou");
    scrollTo(0, 0);
  }
  oui.addEventListener("click", function () {
    $("rep-date").textContent = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    rep.hidden = false; void rep.offsetWidth; rep.classList.add("on");
    main.inert = true;
    document.body.classList.add("verrou");
    $("rejouer").focus({ preventScroll: true });
    var t0 = Date.now();
    clearInterval(chrono);
    $("rep-chrono").textContent = "00:00";
    chrono = setInterval(function () { $("rep-chrono").textContent = fmt(Math.floor((Date.now() - t0) / 1000)); }, 1000);
    if (!calme) spectacle();
  });
  $("encore").addEventListener("click", function () { if (!calme) spectacle(); });
  $("rejouer").addEventListener("click", fermerReponse);
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !rep.hidden && lb.hidden) fermerReponse(); });
})();
