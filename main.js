window.onload = () => {
  const intro = document.getElementById("intro-page");
  const flowerPage = document.getElementById("flower-page");
  const letterPage = document.getElementById("letter-page");
  const envelope = document.getElementById("envelope");

  // Tahap 1: tampil intro dulu
  intro.classList.remove("hidden");
  flowerPage.classList.add("hidden");
  letterPage.classList.add("hidden");

  // Setelah 4 detik → hilangkan intro → tampil bunga
  setTimeout(() => {
    intro.style.opacity = "0";
    setTimeout(() => {
      intro.classList.add("hidden");
      flowerPage.classList.remove("hidden");

      // Aktifkan animasi bunga (hapus pause di .container)
      flowerPage.classList.remove("container");

      // Setelah 10 detik bunga tampil → lanjut ke amplop
      setTimeout(() => {
        flowerPage.classList.add("hidden");
        letterPage.classList.remove("hidden");
      }, 10000);
    }, 1000);
  }, 4000);

  // Klik amplop → buka/tutup surat
  if (envelope) {
    envelope.addEventListener("click", () => {
      envelope.classList.toggle("open");
    });
  }
};
