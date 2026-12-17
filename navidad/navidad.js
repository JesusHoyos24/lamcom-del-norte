/* Decoración de Ofertas Navideñas 2026. Se activa SOLA entre INICIO y FIN (hora de Cd. Madero, UTC-6).
   Fuera de esas fechas no hace nada: el sitio queda igual que sin Navidad.
   Pruebas: agrega ?navidad=1 a la dirección para verlo siempre, ?navidad=0 para apagarlo. */
(function () {
  var INICIO = Date.parse("2026-12-17T00:00:00-06:00");
  var FIN = Date.parse("2027-01-07T00:00:00-06:00"); // termina el 6 de enero a las 23:59:59
  var WA = "528332848145";

  var q = new URLSearchParams(location.search).get("navidad");
  var ahora = Date.now();
  var activo = q === "1" || (q !== "0" && ahora >= INICIO && ahora < FIN);
  if (!activo) return;

  var base = (document.currentScript && document.currentScript.src) || "";
  base = base.replace(/[^\/]*$/, "");

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = base + "navidad.css";
  document.head.appendChild(css);
  document.documentElement.classList.add("navidad");

  var enInicio = !!document.getElementById("productos") || /(^|\/)(index\.html)?$/.test(location.pathname);
  var wa = "https://wa.me/" + WA + "?text=" + encodeURIComponent("Hola, vi las Ofertas Navideñas en su página y quiero cotizar.");
  var stick = document.querySelector(".stick");
  var main = document.querySelector("main");

  // 1) Listón arriba, en todas las páginas
  var cinta = document.createElement("div");
  cinta.className = "nv-cinta";
  cinta.setAttribute("role", "note");
  cinta.innerHTML = '<span>YA LLEGARON LAS OFERTAS NAVIDEÑAS</span><span class="nv-sep">·</span><span>HASTA AGOTAR EXISTENCIAS</span><span class="nv-sep">·</span><span>PIDE TU COTIZACIÓN</span>';
  if (stick) stick.parentNode.insertBefore(cinta, stick);
  else document.body.insertBefore(cinta, document.body.firstChild);

  // 2) Banner con las ofertas, solo en la página principal
  if (!enInicio || !main) return;
  var hero = document.createElement("section");
  hero.className = "nv-hero";
  hero.setAttribute("aria-label", "Ofertas Navideñas");
  var nieve = "";
  for (var i = 0; i < 22; i++) nieve += '<i style="--x:' + (2 + i * 4.5) + '%;--d:' + ((i * 0.6) % 6).toFixed(1) + 's;--t:' + (7 + (i % 5)) + 's"></i>';
  function oferta(img, alt) {
    return '<a class="nv-card" href="' + wa + '" target="_blank" rel="noopener"><img src="' + base + img + '" width="420" height="420" loading="lazy" alt="' + alt + '"></a>';
  }
  hero.innerHTML =
    '<div class="nv-nieve" aria-hidden="true">' + nieve + '</div>' +
    '<div class="wrap nv-in">' +
      '<p class="nv-eyebrow">Lam-Com del Norte</p>' +
      '<h2>¡Ya llegaron las Ofertas Navideñas!</h2>' +
      '<p class="nv-sub">Precios navideños en puertas, láminas y cerraduras. <strong>Hasta agotar existencias.</strong></p>' +
      '<div class="nv-grid">' +
        oferta("oferta-puerta.jpg", "Oferta navideña: puerta de acero con marco, $1,795") +
        oferta("oferta-lamina.jpg", "Oferta navideña: lámina Galvateja desde $399") +
        oferta("oferta-cerradura.jpg", "Oferta navideña: combo cerrojo y manija Granito, $279") +
      '</div>' +
      '<div class="nv-cta"><a class="btn nv-btn" href="' + wa + '" target="_blank" rel="noopener">Cotizar mis ofertas</a>' +
      '<a class="btn nv-btn2" href="productos.html">Ver productos</a></div>' +
    '</div>';
  main.parentNode.insertBefore(hero, main);
})();
