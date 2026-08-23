/* =========================
   CHINODEV - SCRIPT
========================= */

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // MENÚ Y SECCIONES
    // =========================

    const menuItems = document.querySelectorAll(".menu-item");
    const sections = document.querySelectorAll(".section");
    const sectionButtons = document.querySelectorAll("[data-section]");

    function showSection(sectionName) {

        // Ocultar todas las secciones
        sections.forEach(section => {
            section.classList.remove("active-section");
        });

        // Mostrar sección seleccionada
        const selectedSection = document.getElementById(sectionName);

        if (selectedSection) {
            selectedSection.classList.add("active-section");
        }

        // Cambiar botón activo
        menuItems.forEach(item => {

            item.classList.remove("active");

            if (item.dataset.section === sectionName) {
                item.classList.add("active");
            }

        });

        // Volver arriba
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // =========================
    // BOTONES DEL MENÚ
    // =========================

    menuItems.forEach(item => {

        item.addEventListener("click", () => {

            const section = item.dataset.section;

            if (section) {
                showSection(section);
            }

        });

    });


    // =========================
    // BOTONES INTERNOS
    // =========================

    sectionButtons.forEach(button => {

        if (!button.classList.contains("menu-item")) {

            button.addEventListener("click", () => {

                const section = button.dataset.section;

                if (section) {
                    showSection(section);
                }

            });

        }

    });


    // =========================
    // SECCIÓN INICIAL
    // =========================

    showSection("inicio");


    // =========================
    // MÚSICA
    // =========================

    const music = document.getElementById("background-music");
    const musicButton = document.getElementById("music-button");

    if (!music) {
        console.warn("No se encontró #background-music");
        return;
    }

    // Volumen
    music.volume = 0.5;

    // El audio se repite
    music.loop = true;


    // =========================
    // ACTUALIZAR BOTÓN
    // =========================

    function updateMusicButton() {

        if (!music.paused && !music.muted) {

            musicButton.textContent = "🔊";

            if (musicButton) {
                musicButton.title = "Silenciar música";
            }

        } else {

            musicButton.textContent = "🔇";

            if (musicButton) {
                musicButton.title = "Activar música";
            }

        }

    }


    // =========================
    // REPRODUCIR MÚSICA
    // =========================

    async function startMusic() {

        try {

            music.muted = false;

            await music.play();

            updateMusicButton();

            console.log("Música iniciada automáticamente.");

            return true;

        } catch (error) {

            console.log(
                "El navegador bloqueó el autoplay. Esperando interacción..."
            );

            return false;

        }

    }


    // =========================
    // INTENTAR AUTOMÁTICAMENTE
    // =========================

    startMusic();


    // =========================
    // SI EL NAVEGADOR BLOQUEÓ
    // ACTIVAR CON EL PRIMER CLIC
    // =========================

    let userInteracted = false;

    async function activateMusicAfterInteraction() {

        if (userInteracted) {
            return;
        }

        userInteracted = true;

        if (music.paused) {

            try {

                music.muted = false;

                await music.play();

                updateMusicButton();

                console.log("Música activada después de la interacción.");

            } catch (error) {

                console.log(
                    "No se pudo iniciar la música:",
                    error
                );

            }

        }

        // Quitamos los eventos porque ya no hacen falta
        document.removeEventListener(
            "click",
            activateMusicAfterInteraction
        );

        document.removeEventListener(
            "touchstart",
            activateMusicAfterInteraction
        );

        document.removeEventListener(
            "keydown",
            activateMusicAfterInteraction
        );

    }


    document.addEventListener(
        "click",
        activateMusicAfterInteraction
    );

    document.addEventListener(
        "touchstart",
        activateMusicAfterInteraction
    );

    document.addEventListener(
        "keydown",
        activateMusicAfterInteraction
    );


    // =========================
    // BOTÓN DE MÚSICA
    // =========================

    if (musicButton) {

        musicButton.addEventListener("click", async (event) => {

            // Evitar que el clic se procese dos veces
            event.stopPropagation();

            if (music.paused) {

                try {

                    music.muted = false;

                    await music.play();

                } catch (error) {

                    console.log(
                        "No se pudo reproducir la música."
                    );

                }

            } else {

                music.muted = true;

            }

            updateMusicButton();

        });

    }


    // =========================
    // CUANDO TERMINA
    // =========================

    music.addEventListener("ended", () => {

        updateMusicButton();

    });


    // =========================
    // CAMBIO DE ESTADO
    // =========================

    music.addEventListener("play", () => {

        updateMusicButton();

    });

    music.addEventListener("pause", () => {

        updateMusicButton();

    });


    // =========================
    // ESTADO INICIAL DEL BOTÓN
    // =========================

    updateMusicButton();

});