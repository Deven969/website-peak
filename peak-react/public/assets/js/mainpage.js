const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

// 1. Navbar berubah warna saat di-scroll
function cekScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", cekScroll);
cekScroll(); // jalankan sekali saat halaman dibuka

// 2. Buka/tutup menu di layar kecil
hamburger.addEventListener("click", () => {
  const terbuka = menu.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", terbuka);
});

// Tutup menu setelah link diklik
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// 3. Tandai link menu sesuai section yang sedang terlihat
const sections = document.querySelectorAll("main section[id]");
const menuLinks = document.querySelectorAll(".menu a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        menuLinks.forEach((a) => a.classList.remove("active"));
        const aktif = document.querySelector(`.menu a[href="#${entry.target.id}"]`);
        if (aktif) aktif.classList.add("active");
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => observer.observe(s));

// Aktifkan animasi kilau pada judul hero
window.addEventListener("load", () => {
  const title = document.querySelector(".shine-text");
  if (title) title.classList.add("is-shiny");
}); 