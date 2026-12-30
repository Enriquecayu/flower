document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.remove("not-loaded");

    // Aparición del ramo después de 2.5 segundos
    setTimeout(() => {
        const ramo = document.querySelector(".ramo");
        if (ramo) ramo.classList.add("ramo--visible");
    }, 2500);

    // Animación de luces en los tulipanes
    const lights = document.querySelectorAll(".flower__light");
    lights.forEach((light, index) => {
        light.style.animation = `tulip-light 4s infinite ${index * 0.2}s`;
    });

    // Reproducción de audio y manejo de bloqueo del navegador
    const audio = document.querySelector("#musicaFondo");
    if (audio) {
        audio.play().catch(error => {
            console.log("Reproducción automática bloqueada. Esperando clic del usuario...", error);
            document.body.addEventListener('click', () => {
                audio.play();
            }, { once: true });
        });
    }
});

// ==================== SINCRONIZACIÓN DE LA LETRA ====================
const lyricsData = [
    { text: "Tú llegaste justo cuando menos te esperaba", time: 15 },
    { text: "Y te fuiste sin decirme ni siquiera adiós", time: 21 },
    { text: "Me di cuenta que sin ti, no podía ser yo nadie", time: 27 },
    { text: "Si me faltas tú, mi amor, ¿para qué vivir?", time: 33 },
    { text: "¿Qué te pasa corazón?", time: 43 },
    { text: "¿Qué cosas tiene el amor?", time: 49 },
    { text: "Yo no quise enamorarme", time: 59 },
    { text: "Sorpresivamente así", time: 64 },
    { text: "Ahora debes perdonarme", time: 69 },
    { text: "Por mi amor", time: 72 },
    { text: "Que eres tú", time: 74 },
    { text: "¿Qué te pasa corazón?", time: 107 },
    { text: "¿Qué cosas tiene el amor?", time: 116 },
    { text: "Yo no quise enamorarme", time: 122 },
    { text: "Sorpresivamente así", time: 127 },
    { text: "Ahora debes perdonarme", time: 133 },
    { text: "Por mi amor", time: 137 },
    { text: "Que eres tú", time: 140},
    { text: "Bendigo la hora que te conocí", time: 145 },
    { text: "Agradezco que sigas aqui :)", time: 150 },
    { text: "Laralara laralara laralara lai lalaila", time: 157 },
    { text: "Laralara laralara laralara lai lala", time: 166 },
    { text: "Laralara laralara laralara lai lalaila", time: 172 },
    { text: "Laralara laralara laralara TE QUIER0 BELEN ", time: 178 }
];

function updateLyrics() {
    const audio = document.querySelector("#musicaFondo");
    const lyrics = document.querySelector("#lyrics");
    const specialText = document.querySelector(".special-text");
    const mensajeFinal = document.querySelector("#mensaje-final");
    if (!audio || !lyrics) return;

    var time = audio.currentTime;

    // Ocultar el texto de bienvenida inicial al segundo 12
    if (specialText) {
        if (time >= 12) {
            specialText.style.transition = "opacity 1s ease";
            specialText.style.opacity = 0;
            setTimeout(() => { specialText.style.display = "none"; }, 1000);
        }
    }

    // MOSTRAR LA FRASE FINAL AL TERMINAR LA CANCIÓN (A partir del segundo 210 o cuando acabe)
    if (time >= 179) {
        lyrics.style.opacity = 0; // Oculta la última letra sincronizada
        if (mensajeFinal) {
            mensajeFinal.innerHTML = "QUERIA HACERTE ESTE DETALLE PORQUE CADA DIA PIENSO EN VOS Y ME HACES MUY FELIZ, Y AGRADEZCO A DIOS EL HABERTE CONOCIDO, GRACIAS POR TODO BELEN TE QUIERO MUCHO :), NOSE QUE SIGNIFICA ESTA CANCION PARA VOS PERO QUISE PONERLA POR LO MUCHO QEU TE GUSTA. ✨";

            mensajeFinal.style.opacity = 1; // Hace visible tu mensaje final con suavidad
        }
        return; // Sale de la función
    }

    // Buscar la línea correspondiente al segundo actual
    var currentLine = lyricsData.find(
        (line) => time >= line.time && time < line.time + 6
    );

    if (currentLine) {
        lyrics.style.opacity = 1;
        lyrics.innerHTML = currentLine.text;
    } else {
        lyrics.style.opacity = 0;
        lyrics.innerHTML = "";
    }
}

// Revisar de manera fluida cada 200 milisegundos
setInterval(updateLyrics, 200);