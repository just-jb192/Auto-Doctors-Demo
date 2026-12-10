
// LOADING SCREEN

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {
        loader.classList.add("hide");
    }, 1500);

});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#nav-menu a").forEach(function (link) {

    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });

});
