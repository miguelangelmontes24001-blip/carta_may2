let botonNo = document.querySelector(".boton-no");
let botonSi = document.querySelector(".boton-si");
let mensaje = document.querySelector("#mensaje");
let fin = document.querySelector(".fin");

function moverNo(e) {
    e.preventDefault();

    let x = Math.random() * 300 - 150;
    let y = Math.random() * 200 - 100;

    botonNo.style.position = "relative";
    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";
}

botonNo.addEventListener("mouseover", moverNo);
botonNo.addEventListener("touchstart", moverNo);

botonSi.addEventListener("click", function() {
    mensaje.value = "¡Sí, acepto salir contigo! 💖";
    fin.style.display = "block";
});