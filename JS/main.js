document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".nav__toggle");
    const nav = document.querySelector(".nav");

    if (!menuToggle || !nav) return;

    menuToggle.addEventListener("click", () => {

        nav.classList.toggle("nav--open");

        const menuAbierto = nav.classList.contains("nav--open");

        menuToggle.setAttribute("aria-expanded", menuAbierto);
        menuToggle.setAttribute(
            "aria-label",
            menuAbierto ? "Cerrar menú" : "Abrir menú"
        );

    });

    // Cerrar el menú al seleccionar una opción
    const enlaces = nav.querySelectorAll(".nav__link");

    enlaces.forEach(enlace => {
        enlace.addEventListener("click", () => {
            nav.classList.remove("nav--open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        });
    });

});
