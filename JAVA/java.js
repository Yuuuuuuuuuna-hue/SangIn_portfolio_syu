const hamburger = document.getElementById("hamburger-btn");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
    menu.classList.toggle("active");
});