/* SWECOM — pick French or English from the browser language (runs before paint) */
(function () {
  var html = document.documentElement;
  var lang = html.getAttribute("data-lang") || "fr";
  var alt = html.getAttribute("data-alt");
  var saved = null;
  try { saved = localStorage.getItem("swecom-lang"); } catch (e) {}

  /* A choice made with the language switch always wins */
  if (saved === "fr" || saved === "en") {
    if (saved !== lang && alt) location.replace(alt);
    return;
  }
  if (!alt) return;

  var nav = "";
  try {
    nav = ((navigator.languages && navigator.languages[0]) || navigator.language || "")
      .toLowerCase();
  } catch (e) {}
  if (nav.indexOf("en") === 0 && lang === "fr") location.replace(alt);
  else if (nav.indexOf("fr") === 0 && lang === "en") location.replace(alt);
})();
