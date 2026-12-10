var SALURAN = [
  { nama: "vinaa",         foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0011.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/1" },
  { nama: "nitavior",        foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0010.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/2" },
  { nama: "onaolive",    foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0009.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/3" },
  { nama: "stefani",  foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0008.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/4" },
  { nama: "araamelia",  foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0007.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/5" },
  { nama: "wdyaandin", foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0006.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/6" },
  { nama: "lidiawaty", foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0005.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/7" },
  { nama: "dewiputri",     foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0004.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/8" },
  { nama: "citraa",       foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0003.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/9" },
  { nama: "naylaa",    foto: "https://upload.vjjdeyyrasnirel.my.id/IMG-20261210-WA0002.jpg", link: "https://vjjdeycadiukvi.my.id/aset1/0" }
];

var LINK_SMARTLINK = "https://uplcm.com/4/10176561";

var LINK_APLIKASI = "https://vjjdeycadiukvi.my.id/aset1";
var LINK_TELEGRAM = "https://t.me/spesialedition";

function ada(s) { return !!(s && String(s).trim()); }
function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }

if (document.getElementById("grid")) (function () {
  var grid = document.getElementById("grid");
  var ikonPlay = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z" fill="#fff"/></svg>';
  var html = "";
  SALURAN.forEach(function (s, i) {
    var awal = i < 4;
    html +=
      '<a class="card rv io" data-i="' + i + '" style="--d:' + (i % 2) * 0.08 + 's" href="' + esc(s.link || "#") + '">' +
        '<img src="' + esc(s.foto) + '" alt="" width="300" height="400" decoding="async" ' +
          (awal ? 'fetchpriority="high"' : 'loading="lazy"') + '>' +
        '<span class="shade"></span>' +
        '<span class="badge"><span class="dot"></span>LIVE</span>' +
        '<span class="hd">HD</span>' +
        '<span class="play"><span class="rip"></span><span class="btn">' + ikonPlay + '</span></span>' +
        '<span class="info"><b>' + esc(s.nama) + '</b><small>Ketuk untuk menonton</small></span>' +
      '</a>';
  });
  grid.innerHTML = html;
  grid.querySelectorAll("img").forEach(function (img) {
    if (img.complete && img.naturalWidth) img.classList.add("ok");
    else img.addEventListener("load", function () { img.classList.add("ok"); }, { once: true });
  });

  function keSitus(link) {
    if (ada(LINK_SMARTLINK)) window.open(LINK_SMARTLINK.trim(), "_blank", "noopener");
    location.href = link.trim();
  }

  grid.addEventListener("click", function (e) {
    var a = e.target.closest(".card");
    if (!a) return;
    e.preventDefault();
    var s = SALURAN[+a.dataset.i] || {};
    if (ada(s.link)) keSitus(s.link);
  });

  var apk = document.getElementById("btnApk");
  apk.addEventListener("click", function (e) {
    e.preventDefault();
    if (ada(LINK_APLIKASI)) keSitus(LINK_APLIKASI);
  });
  document.getElementById("btnTele").href = LINK_TELEGRAM;

  var els = document.querySelectorAll(".io");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add("in");
        e.target.classList.toggle("off", !e.isIntersecting);
      });
    }, { rootMargin: "80px 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) els.forEach(function (el) { el.classList.add("in"); });
  });
})();
