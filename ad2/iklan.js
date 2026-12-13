const SMARTLINK_HALAMAN_AWAL = "https://asiaso.org/4/5b2ebc879d26c5fdc3cfc191cfe9aaba";
const POPUNDER_ZONA = "https://sufae.com/1/d101ca05eb20975a6b8c6a27b1417b5f";
const SMARTLINK_OVERLAY = "https://asiaso.org/4/5b2ebc879d26c5fdc3cfc191cfe9aaba";
const JEDA_OVERLAY_DETIK = 10;

(function () {
  if (document.documentElement.dataset.halaman !== "video") {
    const bukaAsli = window.bukaVideo;
    if (typeof bukaAsli !== "function") return;
    window.bukaVideo = function (id) {
      window.open(SMARTLINK_HALAMAN_AWAL, "_blank");
      bukaAsli(id);
    };
    return;
  }

  (function (s) {
    s.dataset.zone = POPUNDER_ZONA;
    s.src = "https://sufae.com/1/d101ca05eb20975a6b8c6a27b1417b5f";
  })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement("script")));

  let totalKlik = 0;
  const klikDibutuhkan = 1;
  let cooldownAktif = false;
  const semuaTrap = ["trap1"];

  function pasangTrap(trapId, vidId, btnId) {
    const trap = document.getElementById(trapId);
    const video = document.getElementById(vidId);
    const btnPlay = document.getElementById(btnId);
    if (!trap || !video) return;
    trap.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (cooldownAktif) return;
      totalKlik++;
      trap.classList.remove("jeda");
      window.open(SMARTLINK_OVERLAY, "_blank");
      if (totalKlik < klikDibutuhkan) {
        trap.style.display = "none";
        setTimeout(function () { trap.style.display = "flex"; }, 200);
      } else {
        trap.style.display = "none";
        cooldownAktif = true;
        video.setAttribute("controls", "controls");
        video.play().catch(function () {
          video.muted = true;
          video.play();
        });
        if (btnPlay) btnPlay.style.display = "none";
        setTimeout(function () {
          cooldownAktif = false;
          totalKlik = 0;
          semuaTrap.forEach(function (id) {
            const t = document.getElementById(id);
            if (t) {
              t.style.display = "flex";
              t.classList.add("jeda");
            }
          });
        }, JEDA_OVERLAY_DETIK * 1000);
      }
    });
  }

  window.addEventListener("load", function () {
    pasangTrap("trap1", "vid1", "btn1");
  });

})();
