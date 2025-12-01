// Import CSS di Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// Import JS di Bootstrap
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import '../css/Navbar.css'

// ==============================
// Navbar scroll effect
// ==============================
document.addEventListener("DOMContentLoaded", () => {
    window.addEventListener("scroll", function () {
        const header = document.getElementById("header");
        if (window.scrollY > 50) {
            header.classList.add("header-scrolled");
        } else {
            header.classList.remove("header-scrolled");
        }
    });

    // ==============================
    // Scroll button dynamic
    // ==============================
    const scrollBtn = document.getElementById("scrollBtn");
    const scrollIcon = document.getElementById("scrollIcon");
    const hero = document.getElementById("hero");
    const nextSection = hero.nextElementSibling;

    window.addEventListener("scroll", () => {
        if (window.scrollY > hero.offsetHeight / 2) {
            scrollIcon.className = "bx bx-chevrons-up";
        } else {
            scrollIcon.className = "bx bx-chevrons-down";
        }
    });

    scrollBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.scrollY > hero.offsetHeight / 2) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            if (nextSection) nextSection.scrollIntoView({ behavior: "smooth" });
        }
    });

    // ==============================
    // Dropdown desktop: evita chiusura involontaria
    // ==============================
    document.querySelectorAll(".dropdown-toggle").forEach((drop) => {
        drop.addEventListener("click", (e) => e.stopPropagation());
    });

    // ==============================
    // Mobile offcanvas menu
    // ==============================
    const toggleButton = document.querySelector(".navbar-toggler");
    const mobileMenu = document.querySelector(".navbar-mobile");
    const closeButton = document.querySelector(".close-offcanvas");

    let isAnimating = false; // evita click multipli durante animazione

    function showHamburger() {
        if (window.innerWidth < 992 && !mobileMenu.classList.contains("show")) {
            toggleButton.style.display = "block";
        } else {
            toggleButton.style.display = "none";
        }
    }

    function closeOffcanvas() {
        if (isAnimating) return;
        isAnimating = true;

        mobileMenu.classList.remove("show");
        mobileMenu.classList.add("closing");

        setTimeout(() => {
            mobileMenu.classList.remove("closing");
            showHamburger();
            isAnimating = false;
        }, 300);
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            if (isAnimating) return;
            mobileMenu.classList.add("show");
            toggleButton.style.display = "none";
        });
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeOffcanvas);
    }

    // Dropdown mobile
    const mobileDropdown = document.querySelector("#mobileVillette");
    if (mobileDropdown) {
        const mobileDropdownMenu = mobileDropdown.nextElementSibling;
        mobileDropdown.addEventListener("click", (e) => {
            e.preventDefault();
            if (!mobileDropdownMenu) return;
            mobileDropdownMenu.style.display =
                mobileDropdownMenu.style.display === "block" ? "none" : "block";
        });
    }

    // Chiudi offcanvas cliccando sui link normali
    if (mobileMenu) {
        mobileMenu.querySelectorAll(".nav-link").forEach((link) => {
            if (!link.classList.contains("dropdown-toggle")) {
                link.addEventListener("click", closeOffcanvas);
            }
        });
    }

    // ==============================
    // Gestione resize finestra
    // ==============================
    window.addEventListener("resize", () => {
        showHamburger();
        // chiudi offcanvas se superiamo il breakpoint desktop
        if (window.innerWidth >= 992 && mobileMenu.classList.contains("show")) {
            mobileMenu.classList.remove("show");
        }
    });

    // inizializza visibilità hamburger
    showHamburger();

    const slider = document.getElementById("sliderWrapper");
    let speed = 0.5; // velocità pixel per frame
    let scrollPos = 0;
    let isScrolling = false;

    function autoScroll() {
        if (!isScrolling) {
            scrollPos += speed;
            if (scrollPos >= slider.scrollWidth - slider.clientWidth)
                scrollPos = 0;
            slider.scrollLeft = scrollPos;
        }
        requestAnimationFrame(autoScroll);
    }

    // Interrompe l'autoscroll quando l'utente interagisce
    slider.addEventListener("mousedown", () => (isScrolling = true));
    slider.addEventListener("touchstart", () => (isScrolling = true));
    slider.addEventListener("mouseup", () => {
        isScrolling = false;
        scrollPos = slider.scrollLeft;
    });
    slider.addEventListener("touchend", () => {
        isScrolling = false;
        scrollPos = slider.scrollLeft;
    });

    // Inizio animazione
    autoScroll();
});
