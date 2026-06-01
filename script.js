/* ==========================
   TRIONEX MAIN JAVASCRIPT
========================== */

/* THEME TOGGLE */

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    body.classList.add("light");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
} else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("light");

    if (body.classList.contains("light")) {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';
    }
});


/* ==========================
   MOBILE MENU
========================== */

const hamburger =
document.getElementById("hamburger");

const navLinks =
document.getElementById("navLinks");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        hamburger.innerHTML =
        '<i class="fa-solid fa-xmark"></i>';

    } else {

        hamburger.innerHTML =
        '<i class="fa-solid fa-bars"></i>';
    }

});


/* CLOSE MENU ON LINK CLICK */

document
.querySelectorAll(".nav-links a")
.forEach(link => {

link.addEventListener("click", () => {

    navLinks.classList.remove("active");

    hamburger.innerHTML =
    '<i class="fa-solid fa-bars"></i>';

});

});


/* ==========================
   COUNTER ANIMATION
========================== */

const counters =
document.querySelectorAll(".counter");

const startCounter = () => {

counters.forEach(counter => {

const target =
+counter.getAttribute("data-target");

const updateCounter = () => {

const count =
+counter.innerText;

const increment =
target / 80;

if (count < target) {

counter.innerText =
Math.ceil(count + increment);

setTimeout(updateCounter, 25);

} else {

counter.innerText =
target + "+";

}

};

updateCounter();

});

};

let counterStarted = false;

window.addEventListener("scroll", () => {

const stats =
document.querySelector(".stats");

if (!stats) return;

const statsTop =
stats.getBoundingClientRect().top;

if (
statsTop < window.innerHeight - 100 &&
!counterStarted
) {

counterStarted = true;

startCounter();

}

});


/* ==========================
   SCROLL REVEAL
========================== */

const revealElements =
document.querySelectorAll(
"section, .service-card, .team-card, .blog-card, .portfolio-card"
);

function revealOnScroll() {

revealElements.forEach(el => {

const top =
el.getBoundingClientRect().top;

if (top < window.innerHeight - 100) {

el.style.opacity = "1";
el.style.transform = "translateY(0)";

}

});

}

revealElements.forEach(el => {

el.style.opacity = "0";
el.style.transform = "translateY(50px)";
el.style.transition =
"all 0.8s ease";

});

window.addEventListener(
"scroll",
revealOnScroll
);

window.addEventListener(
"load",
revealOnScroll
);


/* ==========================
   BACK TO TOP
========================== */

const scrollBtn =
document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

if (window.scrollY > 400) {

scrollBtn.style.display = "flex";

} else {

scrollBtn.style.display = "none";

}

});

scrollBtn.addEventListener("click", () => {

window.scrollTo({

top: 0,
behavior: "smooth"

});

});


/* ==========================
   STICKY NAVBAR EFFECT
========================== */

const navbar =
document.getElementById("navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {

navbar.style.padding =
"12px 0";

navbar.style.boxShadow =
"0 10px 30px rgba(0,0,0,.15)";

} else {

navbar.style.padding =
"18px 0";

navbar.style.boxShadow =
"none";

}

});


/* ==========================
   ACTIVE NAV LINK
========================== */

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop =
section.offsetTop - 150;

if (
window.scrollY >= sectionTop
) {
current = section.getAttribute("id");
}

});

navItems.forEach(link => {

link.classList.remove("active");

if (
link.getAttribute("href") ===
"#" + current
) {

link.classList.add("active");

}

});

});


/* ==========================
   PORTFOLIO HOVER EFFECT
========================== */

const portfolioCards =
document.querySelectorAll(
".portfolio-card"
);

portfolioCards.forEach(card => {

card.addEventListener(
"mouseenter",
() => {

card.style.transform =
"translateY(-10px)";

card.style.transition =
".4s";

});

card.addEventListener(
"mouseleave",
() => {

card.style.transform =
"translateY(0)";

});

});


/* ==========================
   CONTACT FORM DEMO
========================== */

const contactForm =
document.querySelector(".contact-form");

if (contactForm) {

contactForm.addEventListener(
"submit",
function (e) {

e.preventDefault();

alert(
"Thank you! Your message has been sent successfully."
);

contactForm.reset();

});

}


/* ==========================
   SIMPLE TESTIMONIAL SLIDER
========================== */

const testimonials = [

{
text:
"Trionex transformed our operations with ERP automation.",
name:
"Ali Khan"
},

{
text:
"Outstanding support and professional team.",
name:
"Sarah Ahmed"
},

{
text:
"Highly recommended for digital transformation projects.",
name:
"Ahmed Raza"
}

];

let testimonialIndex = 0;

const reviewText =
document.getElementById("reviewText");

const reviewName =
document.getElementById("reviewName");

if (reviewText && reviewName) {

setInterval(() => {

testimonialIndex++;

if (
testimonialIndex >= testimonials.length
) {

testimonialIndex = 0;

}

reviewText.innerText =
testimonials[testimonialIndex].text;

reviewName.innerText =
testimonials[testimonialIndex].name;

}, 4000);

}


/* ==========================
   PRELOADER SUPPORT
========================== */

window.addEventListener("load", () => {

document.body.classList.add(
"loaded"
);

});


/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
"%cTrionex Website Loaded Successfully 🚀",
"color:#2563eb;font-size:16px;font-weight:bold;"
);