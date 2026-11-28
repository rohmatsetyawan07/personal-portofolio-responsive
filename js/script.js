/* ==========================================================================
   SCRIPT INTERAKSI DOM — PERSONAL PORTFOLIO
   1. Toggle menu navigasi responsif (Hamburger Menu Mobile)
   2. Penanda tautan navigasi aktif sesuai posisi scroll
   3. Modal pratinjau gambar proyek (Lightbox) saat thumbnail diklik
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. NAVIGASI RESPONSIF (HAMBURGER MENU UNTUK MOBILE)
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Tutup menu otomatis saat pengguna memilih salah satu menu di layar mobile
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   2. PENANDA MENU AKTIF SAAT SCROLL
   -------------------------------------------------------------------------- */
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
  const scrollPos = window.scrollY + 120;

  sections.forEach(function (section) {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveNav);

/* --------------------------------------------------------------------------
   3. MODAL PRATINJAU GAMBAR PROYEK (DOM & EVENT)
   -------------------------------------------------------------------------- */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClose = document.getElementById("lightboxClose");
const previewButtons = document.querySelectorAll("[data-preview-src]");

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  lightboxImage.src = "";
}

if (lightbox && lightboxImage && lightboxTitle && lightboxClose) {
  previewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const src = button.getAttribute("data-preview-src");
      const title = button.getAttribute("data-preview-title");
      lightboxImage.src = src;
      lightboxImage.alt = "Pratinjau " + title;
      lightboxTitle.textContent = title;
      lightbox.hidden = false;
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);

  // Tutup modal jika pengguna klik area gelap di luar kotak dialog
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Tutup modal dengan tombol Escape pada keyboard
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}
