/* ===============================
   NAVIGATION MENU (Mobile Toggle)
================================= */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

/* Close menu when link clicked */
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

/* ===============================
   SMOOTH SCROLL
================================= */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});

/* ===============================
   ACTIVE NAV HIGHLIGHT ON SCROLL
================================= */
window.addEventListener('scroll', () => {
    let current = "";
    const sections = document.querySelectorAll("section");

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").slice(1) === current) {
            link.classList.add("active");
        }
    });
});

/* ===============================
   CONTACT FORM
================================= */
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[type="text"]').value.trim();
        const email = contactForm.querySelector('input[type="email"]').value.trim();
        const message = contactForm.querySelector('textarea').value.trim();

        if (name && email && message) {
            alert(`Terima kasih ${name}! Pesan Anda telah dikirim.`);
            contactForm.reset();
        } else {
            alert("Mohon isi semua bidang!");
        }
    });
}

/* ===============================
   BUTTON RIPPLE EFFECT
================================= */
const buttons = document.querySelectorAll(".btn");
buttons.forEach(btn => {
    btn.addEventListener("click", function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement("span");

        ripple.style.position = "absolute";
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        ripple.style.width = ripple.style.height = "200px";
        ripple.style.borderRadius = "50%";
        ripple.style.background = "rgba(255,255,255,0.5)";
        ripple.style.transform = "scale(0)";
        ripple.style.animation = "ripple 0.6s ease-out";

        this.style.position = "relative";
        this.style.overflow = "hidden";
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

/* ===============================
   SCROLL TO TOP BUTTON
================================= */
const scrollTopBtn = document.createElement("button");
scrollTopBtn.textContent = "↑";
scrollTopBtn.classList.add("scroll-top-btn");
document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
    scrollTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===============================
   LAZY LOAD IMAGES
================================= */
const images = document.querySelectorAll("img");
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transition = "opacity 0.4s ease";
            observer.unobserve(entry.target);
        }
    });
});

images.forEach(img => {
    img.style.opacity = "0";
    imageObserver.observe(img);
});

/* ===============================
   ANIMATION ON SCROLL (UNIVERSAL)
================================= */
const animatedItems = document.querySelectorAll(".slide-up, .pop-up, .fade-in");

const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            animObserver.unobserve(entry.target);
        }
    });
});

animatedItems.forEach(item => {
    animObserver.observe(item);
});

document.querySelectorAll(".read-more").forEach(button => {
    button.addEventListener("click", () => {
        const content = button.previousElementSibling;

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            button.textContent = "Baca Selengkapnya →";
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            button.textContent = "Tutup ←";
        }
    });
});

// ===========================
// 🌙 DARK MODE TOGGLE
// ===========================
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Cek penyimpanan mode terakhir
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.textContent = "🌙";
}

// Event klik untuk mengubah mode
themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.textContent = "🌞";
        localStorage.setItem("theme", "light");
    }
});

