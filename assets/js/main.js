/* Vitamine C Production — « Le cadre » — scripts communs (sans dépendance) */
(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var calme = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = "IntersectionObserver" in window;

  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* ---------- Mode clair / sombre ----------
     Posé dans <head> avant l'affichage. Le choix est gardé en mémoire (localStorage). Quand la mémoire
     n'est pas partagée entre les pages (fichiers ouverts en double-cliquant), il voyage dans les liens. */
  var meta = $('meta[name="theme-color"]');
  var lu = function () { try { return localStorage.getItem("vc-theme"); } catch (e) { return null; } };
  var choisi = lu() || window.vcTheme || null;
  var partage = location.protocol !== "file:";
  if (partage) { try { localStorage.setItem("vc-test", "1"); localStorage.removeItem("vc-test"); } catch (e) { partage = false; } }

  var porter = function () {
    if (partage || !choisi) return;
    $$("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!/^[\w./-]+\.html(?=$|[?#])/.test(h)) return;
      var ancre = h.indexOf("#") > -1 ? h.slice(h.indexOf("#")) : "";
      a.setAttribute("href", h.replace(/[?#].*$/, "") + "?theme=" + choisi + ancre);
    });
  };
  var poser = function (t) {
    root.setAttribute("data-theme", t);
    $$("[data-mode]").forEach(function (b) {
      var sombre = t === "dark";
      b.setAttribute("aria-pressed", String(sombre));
      b.title = sombre ? "Passer en mode clair" : "Passer en mode sombre";
      var texte = $(".mode-texte", b);
      if (texte) texte.textContent = sombre ? "Mode clair" : "Mode sombre";
    });
    if (meta) meta.setAttribute("content", t === "dark" ? "#0b0a09" : "#ffffff");
  };
  poser(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  porter();
  $$("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      choisi = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      poser(choisi);
      try { localStorage.setItem("vc-theme", choisi); } catch (e) { /* mémoire bloquée : le lien prend le relais */ }
      porter();
    });
  });
  var resync = function () {
    var t = lu();
    if (t === "dark" || t === "light") { choisi = t; poser(t); porter(); }
  };
  window.addEventListener("pageshow", function (e) { if (e.persisted) resync(); });
  window.addEventListener("storage", function (e) { if (e.key === "vc-theme") resync(); });
  if (window.matchMedia) {
    var appareil = window.matchMedia("(prefers-color-scheme: dark)");
    var suivre = function (e) { if (!choisi) poser(e.matches ? "dark" : "light"); };
    if (appareil.addEventListener) appareil.addEventListener("change", suivre); else if (appareil.addListener) appareil.addListener(suivre);
  }

  /* ---------- Sous-menus : clic, survol à la souris, flèche bas, Échap, sortie du clavier ---------- */
  var barre = $(".barre");
  var items = $$(".nav li.a-sous");
  var souris = !!window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var fermerUn = function (li) {
    li.classList.remove("ouvert");
    $("button", li).setAttribute("aria-expanded", "false");
  };
  var fermer = function (sauf) {
    items.forEach(function (li) { if (li !== sauf) fermerUn(li); });
  };
  var ouvrir = function (li) {
    fermer(li);
    li.classList.add("ouvert");
    $("button", li).setAttribute("aria-expanded", "true");
  };
  items.forEach(function (li) {
    var b = $("button", li), minuteur, parSurvol = false;
    b.addEventListener("click", function () {
      // Le survol vient d'ouvrir : le clic ne doit pas refermer aussitôt
      if (li.classList.contains("ouvert") && !parSurvol) fermer(); else ouvrir(li);
      parSurvol = false;
    });
    b.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      ouvrir(li);
      var premier = $(".sous a", li);
      if (premier) setTimeout(function () { premier.focus(); }, 60);
    });
    if (souris) {
      li.addEventListener("mouseenter", function () {
        clearTimeout(minuteur);
        if (!li.classList.contains("ouvert")) { parSurvol = true; ouvrir(li); }
      });
      li.addEventListener("mouseleave", function () {
        // Ne referme que ce menu : si la souris est passée au menu voisin, celui-ci reste ouvert
        minuteur = setTimeout(function () {
          if (!li.contains(document.activeElement) || !document.activeElement.matches(":focus-visible")) fermerUn(li);
          parSurvol = false;
        }, 260);
      });
    }
    li.addEventListener("focusout", function (e) { if (e.relatedTarget && !li.contains(e.relatedTarget)) fermer(); });
    $$(".sous a", li).forEach(function (a) { a.addEventListener("click", function () { fermer(); }); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var o = $(".nav li.ouvert");
    if (o) { fermer(); $("button", o).focus(); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest || !e.target.closest(".nav")) fermer(); });

  /* ---------- Menu plein écran : <dialog> gère le piège du focus et la touche Échap ---------- */
  var menu = $("#menu"), burger = $(".burger");
  if (menu && burger && menu.showModal) {
    burger.addEventListener("click", function () {
      menu.showModal();
      burger.setAttribute("aria-expanded", "true");
      root.style.overflow = "hidden";
    });
    $(".menu__fermer", menu).addEventListener("click", function () { menu.close(); });
    menu.addEventListener("close", function () {
      burger.setAttribute("aria-expanded", "false");
      root.style.overflow = "";
      burger.focus({ preventScroll: true });
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.close(); }); });
    var large = window.matchMedia("(min-width: 64rem)");
    var auLarge = function (e) { if (e.matches && menu.open) menu.close(); };
    if (large.addEventListener) large.addEventListener("change", auLarge); else if (large.addListener) large.addListener(auLarge);
  } else if (burger) {
    burger.hidden = true; // navigateur trop ancien : le plan du site du pied de page reste disponible
  }

  /* ---------- Barre : se retire en descendant, revient en remontant ---------- */
  if (barre) {
    var dernier = Math.max(0, window.scrollY), attente = false;
    var majBarre = function () {
      attente = false;
      var y = Math.max(0, Math.min(window.scrollY, root.scrollHeight - window.innerHeight)), d = y - dernier;
      if (y < 120 || $(".nav li.ouvert") || barre.contains(document.activeElement)) barre.classList.remove("cachee");
      else if (Math.abs(d) < 6) return;
      else barre.classList.toggle("cachee", d > 0);
      dernier = y;
    };
    window.addEventListener("scroll", function () { if (!attente) { attente = true; requestAnimationFrame(majBarre); } }, { passive: true });
    barre.addEventListener("focusin", function () { barre.classList.remove("cachee"); });
  }

  /* ---------- Le viseur : les bandes se referment quand on descend ---------- */
  var viseur = $(".ouverture--accueil");
  if (viseur && !calme) {
    var enCours = false;
    var majViseur = function () {
      enCours = false;
      var p = Math.min(1, Math.max(0, window.scrollY / (viseur.offsetHeight * .55)));
      viseur.style.setProperty("--p", p.toFixed(3));
    };
    window.addEventListener("scroll", function () { if (!enCours) { enCours = true; requestAnimationFrame(majViseur); } }, { passive: true });
    majViseur();
  }

  /* ---------- Vidéo : pause, économie de données, hors écran ---------- */
  var v = $(".ouverture video"), p = $(".pause");
  if (v && p) {
    var arretee = calme || !!(navigator.connection && navigator.connection.saveData);
    var etat = function (pause) {
      p.setAttribute("data-etat", pause ? "pause" : "lecture");
      p.setAttribute("aria-label", pause ? "Lire la vidéo" : "Mettre la vidéo en pause");
    };
    var lire = function () {
      var r = v.play();
      if (r && r.catch) r.catch(function () { etat(true); });
    };
    if (arretee) { v.removeAttribute("autoplay"); v.pause(); } else v.setAttribute("preload", "auto");
    etat(arretee);
    p.addEventListener("click", function () {
      if (v.paused) { arretee = false; etat(false); lire(); } else { arretee = true; v.pause(); etat(true); }
    });
    if (io) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (arretee) return; if (e.isIntersecting) lire(); else v.pause(); });
      }, { threshold: .05 }).observe(v);
    }
  }

  /* ---------- Repères : les quatre coins se posent quand l'image arrive à l'écran ---------- */
  var reperes = $$(".repere");
  if (calme || !io) reperes.forEach(function (el) { el.classList.add("cale"); });
  else {
    var ioRep = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        ioRep.unobserve(e.target);
        var el = e.target;
        setTimeout(function () { el.classList.add("cale"); }, el.closest(".attend") || el.classList.contains("attend") ? 700 : 250);
      });
    }, { threshold: .35 });
    reperes.forEach(function (el) { ioRep.observe(el); });
  }

  /* ---------- Aperçu d'affiche au survol d'un titre ----------
     Pour qu'une affiche s'ouvre au survol, ajouter au lien du film : data-image="assets/img/films/nom-du-film.jpg"
     Sans image, rien n'est créé. */
  $$(".liste-films").forEach(function (liste) {
    var titres = $$("a[data-image]", liste);
    if (!titres.length) return;
    var cadre = document.createElement("figure");
    cadre.className = "apercu";
    cadre.setAttribute("aria-hidden", "true");
    var image = document.createElement("img");
    image.alt = "";
    cadre.appendChild(image);
    liste.appendChild(cadre);
    titres.forEach(function (a) {
      var montrer = function () {
        image.src = a.getAttribute("data-image");
        var ligne = a.closest("li");
        var haut = Math.max(0, Math.min(ligne.offsetTop + ligne.offsetHeight / 2 - cadre.offsetHeight / 2, liste.offsetHeight - cadre.offsetHeight));
        cadre.style.top = haut + "px";
        cadre.classList.add("visible");
      };
      var cacher = function () { cadre.classList.remove("visible"); };
      a.addEventListener("mouseenter", montrer);
      a.addEventListener("focus", montrer);
      a.addEventListener("mouseleave", cacher);
      a.addEventListener("blur", cacher);
    });
  });

  /* ---------- Entrées au défilement ----------
     Lentes (1,2 s), une seule fois. data-entre="g|d|b" : par la gauche, la droite ou le bas.
     data-rangs="g|d" sur une liste : chaque rangée vient d'un côté, la suivante de l'autre. */
  if (!calme && io && Element.prototype.animate) {
    var pas = Math.round(Math.min(110, window.innerWidth * .14));
    var depart = function (sens) { return sens === "g" ? -pas + "px 0" : sens === "d" ? pas + "px 0" : "0 56px"; };
    var ioEntre = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var el = e.target;
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        ioEntre.unobserve(el);
        el.classList.remove("attend");
        if (!e.isIntersecting) return;
        el.animate([{ opacity: 0, translate: el.vcDepart }, { opacity: 1, translate: "0 0" }],
          { duration: 1200, delay: el.vcDelai, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" });
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    var preparer = function (el, sens, delai) {
      if (el.getBoundingClientRect().top < window.innerHeight * .88) return;
      el.vcDepart = depart(sens);
      el.vcDelai = delai || 0;
      el.classList.add("attend");
      ioEntre.observe(el);
    };
    $$("[data-entre]").forEach(function (el) { preparer(el, el.getAttribute("data-entre"), Number(el.getAttribute("data-delai") || 0)); });
    $$("[data-rangs]").forEach(function (liste) {
      var sens = liste.getAttribute("data-rangs"), enfants = Array.prototype.slice.call(liste.children), rang = -1, haut = null, place = 0;
      enfants.forEach(function (el) {
        var t = el.getBoundingClientRect().top;
        if (haut === null || Math.abs(t - haut) > 4) { rang++; haut = t; place = 0; } else place++;
        el.vcRang = rang; el.vcPlace = place;
      });
      enfants.forEach(function (el) {
        var cote = (rang === 0 || el.vcRang % 2 === 0) ? sens : (sens === "g" ? "d" : "g");
        var meme = enfants.filter(function (x) { return x.vcRang === el.vcRang; }).length;
        preparer(el, cote, (cote === "d" ? meme - 1 - el.vcPlace : el.vcPlace) * 160);
      });
    });
    // Un élément atteint au clavier apparaît tout de suite
    document.addEventListener("focusin", function (e) {
      var w = e.target.closest && e.target.closest(".attend");
      if (w) { w.classList.remove("attend"); ioEntre.unobserve(w); }
    });
  }

  /* ---------- Formulaire de contact ---------- */
  var form = $("#contact-form");
  if (!form) return;
  var info = $("#form-etat");
  var DEST = "contact@vitaminec-prod.com";
  var regles = {
    nom: function (x) { return x.trim().length >= 2 ? "" : "Indiquez votre prénom et votre nom."; },
    email: function (x) {
      if (!x.trim()) return "Indiquez votre adresse e-mail.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.trim()) ? "" : "Cette adresse e-mail n’est pas valide. Vérifiez le @ et la fin de l’adresse (.fr, .com…).";
    },
    telephone: function (x) {
      if (!x.trim()) return "";
      return /^[+0-9 ().-]{6,20}$/.test(x.trim()) ? "" : "Ce numéro de téléphone n’est pas valide. Exemple : 0590 00 00 00";
    },
    message: function (x) { return x.trim().length >= 10 ? "" : "Décrivez votre projet en quelques mots (10 caractères minimum)."; }
  };
  var marquer = function (champ, msg) {
    var err = document.getElementById(champ.id + "-erreur");
    if (msg) champ.setAttribute("aria-invalid", "true"); else champ.removeAttribute("aria-invalid");
    if (err) err.textContent = msg;
  };
  Object.keys(regles).forEach(function (n) {
    var champ = form.elements[n];
    if (!champ) return;
    var revoir = function () { if (champ.getAttribute("aria-invalid") === "true") marquer(champ, regles[n](champ.value)); };
    champ.addEventListener("blur", revoir);
    champ.addEventListener("input", revoir);
  });

  var bouton = $('[type="submit"]', form), libelle = bouton.textContent;
  var envoi = function (oui) {
    bouton.disabled = oui;
    bouton.setAttribute("aria-busy", String(oui));
    bouton.textContent = oui ? "Envoi en cours…" : libelle;
  };
  var dire = function (ok, texte, lien) {
    info.className = "etat" + (ok ? "" : " est-erreur");
    info.textContent = texte;
    if (lien) {
      var a = document.createElement("a");
      a.href = lien;
      a.textContent = DEST;
      info.appendChild(document.createTextNode(" "));
      info.appendChild(a);
      info.appendChild(document.createTextNode("."));
    }
    info.setAttribute("tabindex", "-1");
    info.focus();
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    info.className = "etat";
    info.textContent = "";
    var premier = null, n = 0;
    Object.keys(regles).forEach(function (k) {
      var champ = form.elements[k];
      if (!champ) return;
      var msg = regles[k](champ.value);
      marquer(champ, msg);
      if (msg) { n++; if (!premier) premier = champ; }
    });
    if (premier) {
      info.className = "etat est-erreur";
      info.textContent = n > 1 ? "Le formulaire contient " + n + " erreurs. Corrigez les champs signalés." : "Le formulaire contient une erreur. Corrigez le champ signalé.";
      premier.focus();
      return;
    }
    // Piège à robots rempli : on répond normalement, sans rien envoyer
    if (form.elements._gotcha && form.elements._gotcha.value) { form.reset(); dire(true, "Merci, votre message a bien été envoyé."); return; }

    var val = function (k) { return form.elements[k] ? form.elements[k].value.trim() : ""; };
    var sujet = "Demande de contact" + (val("projet") ? " — " + val("projet") : "") + " — " + val("nom");
    form.elements._subject.value = sujet;
    var corps = "Nom : " + val("nom") + "\nE-mail : " + val("email") + "\n" +
      (val("telephone") ? "Téléphone : " + val("telephone") + "\n" : "") +
      (val("projet") ? "Type de projet : " + val("projet") + "\n" : "") + "\n" + val("message") + "\n";
    var courriel = "mailto:" + DEST + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);

    // Solution de secours tant que l'identifiant Formspree n'est pas renseigné : la messagerie du visiteur
    var action = form.getAttribute("action") || "";
    if (action.indexOf("VOTRE_ID") > -1 || !/^https:\/\//.test(action) || !window.fetch || !window.FormData) {
      window.location.href = courriel;
      dire(true, "Votre messagerie s’ouvre avec votre message prérempli. Si elle ne s’ouvre pas, écrivez-nous à", courriel);
      return;
    }
    envoi(true);
    fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        form.reset();
        dire(true, "Merci, votre message a bien été envoyé. Nous revenons vers vous.");
      })
      .catch(function () { dire(false, "Votre message n’a pas pu être envoyé. Réessayez dans un instant, ou envoyez-le par e-mail à", courriel); })
      .then(function () { envoi(false); });
  });
})();
