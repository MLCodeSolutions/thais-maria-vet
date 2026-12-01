/* ==========================================================================
   site-config.js — dados do site da Dra. Thaís
   Alterou aqui? Rode o build para refletir no dist/.
   ========================================================================== */

window.SITE = {
  brand: "Dra. Thaís",
  whatsapp: "557799668224",
  phoneDisplay: "(77) 9966-8224",
  email: '',
  instagram: "https://www.instagram.com/drathais.maria",
  facebook: '',
  coupon: '',
  crmv: "",
  domain: ''
};

/* Modo leve: economia de dados ou 2G (o mobile recebe as animações normalmente). */
(function () {
  try {
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || {};
    var lite = conn.saveData === true ||
      /(^|-)2g$/.test(conn.effectiveType || '') ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-data: reduce)').matches);

    if (lite) document.documentElement.classList.add('is-lite');
  } catch (error) {
    /* sem suporte: segue no modo normal */
  }
}());
