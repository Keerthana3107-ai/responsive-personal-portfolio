// ============================
// MOBILE MENU
// ============================

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});


// ============================
// HERO TEXT ANIMATION
// ============================

const changingText = document.getElementById("changing-text");

const words = [
    "digital experiences",
    "creative websites",
    "practical projects",
    "technology solutions"
];

let wordIndex = 0;

setInterval(() => {

    wordIndex = (wordIndex + 1) % words.length;

    changingText.style.opacity = "0";

    setTimeout(() => {

        changingText.textContent = words[wordIndex];

        changingText.style.opacity = "1";

    }, 250);

}, 2500);


// ============================
// SCROLL TO TOP
// ============================

const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});