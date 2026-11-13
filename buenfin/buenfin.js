/* Decoración del Buen Fin 2026 (13 al 17 de noviembre).
   Se activa SOLA solo entre INICIO y FIN (hora de Cd. Madero, UTC-6). Fuera de esas fechas no hace nada:
   el sitio se ve exactamente igual que sin Buen Fin.
   Pruebas: agrega ?buenfin=1 a la dirección para verlo siempre, ?buenfin=0 para apagarlo. */
(function () {
  var INICIO = Date.parse("2026-11-13T00:00:00-06:00");
  var FIN = Date.parse("2026-11-18T00:00:00-06:00"); // termina el 17 a las 23:59:59
  var WA = "528332848145";

  var q = new URLSearchParams(location.search).get("buenfin");
  var ahora = Date.now();
  var activo = q === "1" || (q !== "0" && ahora >= INICIO && ahora < FIN);
  if (!activo) return;

  var base = (document.currentScript && document.currentScript.src) || "";
  base = base.replace(/[^\/]*$/, "");

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = base + "buenfin.css";
  document.head.appendChild(css);
  document.documentElement.classList.add("buenfin");

  var enInicio = !!document.getElementById("productos") || /(^|\/)(index\.html)?$/.test(location.pathname);
  var wa = "https://wa.me/" + WA + "?text=" + encodeURIComponent("Hola, vi el Buen Fin en su página y quiero cotizar.");
  var stick = document.querySelector(".stick");
  var main = document.querySelector("main");

  // 1) Listón rojo arriba, en todas las páginas
  var cinta = document.createElement("div");
  cinta.className = "bf-cinta";
  cinta.setAttribute("role", "note");
  cinta.innerHTML = '<span>¡YA EMPEZÓ EL BUEN FIN! :)</span><span class="bf-sep">·</span><span>13 AL 17 DE NOVIEMBRE</span><span class="bf-sep">·</span><span>PIDE TU COTIZACIÓN</span>';
  if (stick) stick.parentNode.insertBefore(cinta, stick);
  else document.body.insertBefore(cinta, document.body.firstChild);

  // 2) Banner grande con la imagen, solo en la página principal
  if (!enInicio || !main) return;
  var hero = document.createElement("section");
  hero.className = "bf-hero";
  hero.setAttribute("aria-label", "Buen Fin");
  var conf = "";
  for (var i = 0; i < 18; i++) conf += '<i style="--x:' + (3 + i * 5.4) + '%;--d:' + ((i * 0.7) % 6).toFixed(1) + 's;--t:' + (6 + (i % 5)) + 's"></i>';
  hero.innerHTML =
    '<div class="bf-conf" aria-hidden="true">' + conf + '</div>' +
    '<div class="wrap bf-in">' +
      '<img class="bf-img" src="' + base + 'buenfin.jpg" width="260" height="257" alt="Buen Fin: el fin de semana más barato del año, del 13 al 17 de noviembre">' +
      '<div class="bf-tx">' +
        '<p class="bf-eyebrow">Lam-Com del Norte</p>' +
        '<h2>¡Ya empezó el Buen Fin!</h2>' +
        '<p>Del <strong>13 al 17 de noviembre</strong>. Pide tu cotización con precio especial en puertas, lámina y ventanas.</p>' +
        '<div class="bf-cta"><a class="btn bf-btn" href="' + wa + '" target="_blank" rel="noopener">Cotizar en el Buen Fin</a>' +
        '<a class="btn bf-btn2" href="productos.html">Ver productos</a></div>' +
      '</div>' +
    '</div>';
  main.parentNode.insertBefore(hero, main);
})();
