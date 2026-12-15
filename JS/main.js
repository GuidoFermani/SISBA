document.addEventListener("DOMContentLoaded", () => {

    // MENÚ HAMBURGUESA
    const menuToggle = document.querySelector(".nav__toggle");
    const nav = document.querySelector(".nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("nav--open");

            const abierto = nav.classList.contains("nav--open");

            menuToggle.setAttribute("aria-expanded", abierto);
            menuToggle.setAttribute(
                "aria-label",
                abierto ? "Cerrar menú" : "Abrir menú"
            );
        });

        nav.querySelectorAll(".nav__link").forEach(enlace => {
            enlace.addEventListener("click", () => {
                nav.classList.remove("nav--open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menú");
            });
        });
    }

    // CARRUSELES
    document.querySelectorAll(".carrusel").forEach(carrusel => {

        const fotos = carrusel.querySelectorAll(".carrusel__foto");

        if (fotos.length === 0) return;

        let actual = 0;
        let intervalo;

        const controles = document.createElement("div");
        controles.className = "carrusel__controles";

        const anterior = document.createElement("button");
        anterior.type = "button";
        anterior.className = "carrusel__flecha carrusel__anterior";
        anterior.textContent = "‹";
        anterior.setAttribute("aria-label", "Foto anterior");

        const siguiente = document.createElement("button");
        siguiente.type = "button";
        siguiente.className = "carrusel__flecha carrusel__siguiente";
        siguiente.textContent = "›";
        siguiente.setAttribute("aria-label", "Foto siguiente");

        const indicadores = document.createElement("div");
        indicadores.className = "carrusel__indicadores";

        fotos.forEach((foto, indice) => {
            const punto = document.createElement("button");
            punto.type = "button";
            punto.className = "carrusel__punto";
            punto.setAttribute("aria-label", `Ver fotografía ${indice + 1}`);

            punto.addEventListener("click", () => {
                mostrar(indice);
                reiniciar();
            });

            indicadores.appendChild(punto);
        });

        controles.appendChild(anterior);
        controles.appendChild(siguiente);
        controles.appendChild(indicadores);
        carrusel.appendChild(controles);

        function mostrar(indice) {
            actual = (indice + fotos.length) % fotos.length;

            fotos.forEach((foto, i) => {
                foto.classList.toggle("activa", i === actual);
            });

            indicadores.querySelectorAll(".carrusel__punto").forEach((punto, i) => {
                punto.classList.toggle("activo", i === actual);
            });
        }

        function iniciar() {
            if (fotos.length > 1) {
                intervalo = setInterval(() => {
                    mostrar(actual + 1);
                }, 4000);
            }
        }

        function reiniciar() {
            clearInterval(intervalo);
            iniciar();
        }

        anterior.addEventListener("click", () => {
            mostrar(actual - 1);
            reiniciar();
        });

        siguiente.addEventListener("click", () => {
            mostrar(actual + 1);
            reiniciar();
        });

        mostrar(0);
        iniciar();
    });

});

