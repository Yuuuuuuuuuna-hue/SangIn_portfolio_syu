const hamburger = document.getElementById("hamburger-btn");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
    menu.classList.toggle("active");
});


const modal = document.querySelector("#modal");
const mTitle = document.querySelector("#m-title");
const mDesc = document.querySelector("#m-desc");

function openModal() {
    mTitle.textContent = document.querySelector(".project1").dataset.title;
    mDesc.textContent = document.querySelector(".project1").dataset.desc;
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

document.querySelector("#open").addEventListener("click", openModal);

modal.querySelector(".close").addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});



AOS.init();