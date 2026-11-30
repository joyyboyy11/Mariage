(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ✏️ Personnalisation : date de votre rencontre (AAAA-MM-JJ). Laisse vide pour masquer le compteur.
  var DEPUIS = "";
  var MESSAGE_PARTAGE = "J’ai dit OUI ! 💍❤️";

  // Musique (optionnelle) : place un fichier audio/musique.mp3
  var audio = $("musique"), bSon = $("son");
  audio.addEventListener("loadedmetadata", function () { bSon.hidden = false; });
  bSon.addEventListener("click", function () {
    if (audio.paused) { audio.play(); bSon.classList.add("on"); } else { audio.pause(); bSon.classList.remove("on"); }
  });

  // Intro
  $("ouvrir").addEventListener("click", function () {
    $("intro").classList.add("ferme");
    document.body.classList.remove("verrou");
    if (!bSon.hidden) { audio.play().then(function () { bSon.classList.add("on"); }).catch(function () {}); }
    observer();
  });

  // Apparition + lettre écrite à la main
  var obs = "IntersectionObserver" in window ? new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      if (!i.isIntersecting) return;
      i.target.classList.add("vu"); obs.unobserve(i.target);
      if (i.target.classList.contains("papier")) ecrire();
    });
  }, { threshold: 0.2 }) : null;
  function observer() {
    document.querySelectorAll(".reveal").forEach(function (el) { obs ? obs.observe(el) : el.classList.add("vu"); });
    if (!obs) ecrire();
  }
  var ecrit = false;
  function ecrire() {
    if (ecrit) return; ecrit = true;
    var p = $("texte-lettre"), t = p.dataset.texte, i = 0;
    if (calme) { p.textContent = t; p.classList.add("fini"); return; }
    (function tape() {
      p.textContent = t.slice(0, ++i);
      if (i < t.length) setTimeout(tape, 32); else p.classList.add("fini");
    })();
  }

  // Progression, lueur qui suit la souris, effet 3D sur la photo
  addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
  }, { passive: true });
  var lueur = $("lueur"), tilt = $("tilt");
  addEventListener("mousemove", function (e) {
    lueur.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    if (calme) return;
    var r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    if (Math.abs(x) < 1.2 && Math.abs(y) < 1.2) tilt.style.transform = "perspective(800px) rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg)";
    else tilt.style.transform = "";
  });

  // Cœurs flottants
  if (!calme) for (var k = 0; k < 14; k++) {
    var c = document.createElement("span");
    c.textContent = "♥";
    c.style.left = Math.random() * 100 + "%";
    c.style.fontSize = 10 + Math.random() * 18 + "px";
    c.style.animationDuration = 12 + Math.random() * 14 + "s";
    c.style.animationDelay = -Math.random() * 20 + "s";
    $("coeurs").appendChild(c);
  }

  // Galerie : agrandissement
  var vign = Array.prototype.slice.call(document.querySelectorAll(".vignette")), cur = 0, lb = $("lightbox");
  function voir(i) {
    cur = (i + vign.length) % vign.length;
    var im = vign[cur].querySelector("img");
    $("lb-img").src = im.src; $("lb-img").alt = im.alt;
    $("lb-cap").textContent = vign[cur].querySelector("span").textContent;
  }
  function fermer() { lb.hidden = true; document.body.classList.remove("verrou"); vign[cur].focus(); }
  vign.forEach(function (b, i) { b.addEventListener("click", function () { voir(i); lb.hidden = false; document.body.classList.add("verrou"); $("lb-x").focus(); }); });
  $("lb-x").addEventListener("click", fermer);
  $("lb-prec").addEventListener("click", function () { voir(cur - 1); });
  $("lb-suiv").addEventListener("click", function () { voir(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) fermer(); });
  addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") fermer();
    if (e.key === "ArrowLeft") voir(cur - 1);
    if (e.key === "ArrowRight") voir(cur + 1);
  });

  // Compteur « ensemble depuis »
  if (DEPUIS) {
    var d0 = new Date(DEPUIS + "T00:00:00");
    if (!isNaN(d0)) {
      $("compteur").hidden = false;
      var maj = function () {
        var s = Math.max(0, Math.floor((Date.now() - d0) / 1000));
        var v = [[Math.floor(s / 86400), "jours"], [Math.floor(s % 86400 / 3600), "heures"], [Math.floor(s % 3600 / 60), "minutes"], [s % 60, "secondes"]];
        $("chiffres").innerHTML = v.map(function (x) { return "<div><b>" + x[0] + "</b><small>" + x[1] + "</small></div>"; }).join("");
      };
      maj(); setInterval(maj, 1000);
    }
  }

  // Bouton « Non » qui s’échappe
  var non = $("non"), oui = $("oui"), choix = $("choix"), n = 0;
  var phrases = ["Non", "Tu es sûre ?", "Réfléchis bien…", "Vraiment ?", "Regarde-moi…", "Allez, dis oui !"];
  function fuir(e) {
    if (e.cancelable) e.preventDefault();
    n++;
    non.textContent = phrases[Math.min(n, phrases.length - 1)];
    var r = choix.getBoundingClientRect(), b = non.getBoundingClientRect();
    var mx = Math.max(0, r.width / 2 - b.width / 2 - 8);
    non.style.transform = "translate(" + (Math.random() * 2 - 1) * mx + "px," + (Math.random() * 2 - 1) * 60 + "px) scale(" + Math.max(.6, 1 - n * .06) + ")";
    oui.style.transform = "scale(" + Math.min(1.35, 1 + n * .06) + ")";
  }
  ["mouseenter", "touchstart", "click"].forEach(function (ev) { non.addEventListener(ev, fuir, { passive: false }); });

  // Confettis
  var cv = $("fx"), cx = cv.getContext("2d"), parts = [], anim = null;
  function taille() { cv.width = innerWidth; cv.height = innerHeight; }
  addEventListener("resize", taille); taille();
  function lancer() {
    var cols = ["#f0a9b4", "#e9c98f", "#f6eef4", "#d96a86"];
    for (var i = 0; i < 160; i++) parts.push({ x: innerWidth / 2, y: innerHeight / 2, vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 3, s: Math.random() * 14 + 8, c: cols[i % 4], l: 1 });
    if (!anim) boucle();
  }
  function boucle() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.l > 0 && p.y < innerHeight + 40; });
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += .35; p.l -= .004;
      cx.globalAlpha = Math.max(p.l, 0); cx.fillStyle = p.c; cx.font = p.s + "px serif"; cx.fillText("♥", p.x, p.y);
    });
    anim = parts.length ? requestAnimationFrame(boucle) : null;
  }

  // Réponse
  $("partager").href = "https://wa.me/?text=" + encodeURIComponent(MESSAGE_PARTAGE);
  oui.addEventListener("click", function () {
    $("reponse").hidden = false;
    document.body.classList.add("verrou");
    $("rejouer").focus();
    if (!calme) { lancer(); setTimeout(lancer, 700); setTimeout(lancer, 1500); }
  });
  $("rejouer").addEventListener("click", function () {
    $("reponse").hidden = true;
    document.body.classList.remove("verrou");
    scrollTo(0, 0);
  });
})();
