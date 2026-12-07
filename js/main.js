/* Jul i KRLE – lite skript. Siden fungerer fullt ut uten JavaScript.
   Ingen lagring, ingen nettverkskall, ingen biblioteker. */
(function () {
  "use strict";

  // 1. Marker at JS er aktiv (CSS skjuler da menyen på mobil)
  document.documentElement.classList.add("js");

  // 2. Mobilmeny
  var knapp = document.querySelector(".meny-knapp");
  var meny = document.getElementById("hovedmeny");

  if (knapp && meny) {
    var settApen = function (apen) {
      knapp.setAttribute("aria-expanded", apen ? "true" : "false");
      meny.classList.toggle("meny--aapen", apen);
    };

    knapp.addEventListener("click", function () {
      settApen(knapp.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") &&
          knapp.getAttribute("aria-expanded") === "true") {
        settApen(false);
        knapp.focus();
      }
    });
  }

  // 3. «Skriv ut»-knapper
  var skrivUt = document.querySelectorAll("[data-skriv-ut]");
  for (var i = 0; i < skrivUt.length; i++) {
    skrivUt[i].addEventListener("click", function () { window.print(); });
  }
})();
