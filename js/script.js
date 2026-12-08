const boton = document.querySelector("#botonNavidad");
const tarjeta = document.querySelector(".tarjeta");
const mensaje = document.querySelector("#mensajeNavidad");
const musica = document.querySelector("#musicaNavidad");

boton.addEventListener("click", () => {

    const abierta = tarjeta.classList.toggle("tarjeta--abierta");
    mensaje.classList.toggle("tarjeta__mensaje--visible", abierta);

    if (abierta) {
        musica.currentTime = 0;
        musica.play();
    } else {
        musica.pause();
        musica.currentTime = 0;
    }

});
const botonMute = document.querySelector("#botonMute");

botonMute.addEventListener("click", () => {
    musica.muted = !musica.muted;

    botonMute.textContent = musica.muted ? "🔇" : "🔊";
});

const compartir = document.querySelector("#compartir");
const correo = document.querySelector("#correo");

compartir.addEventListener("click", async () => {
    if (navigator.share) {
        await navigator.share({
            title: "Feliz Navidad",
            text: "¡Mira nuestra felicitación navideña!",
            url: window.location.href
        });
    } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Enlace copiado. Ya puedes compartirlo.");
    }
});

correo.href = `mailto:?subject=Feliz Navidad&body=¡Mira esta felicitación! ${window.location.href}`;

