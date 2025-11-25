document.addEventListener("DOMContentLoaded", function () {

    let nombre = localStorage.getItem("nombreUsuario");

    if (!nombre) {
        nombre = prompt("Bienvenido/a, por favor ingresa tu nombre y apellido:");
        localStorage.setItem("nombreUsuario", nombre);
    }

    document.getElementById("bienvenida").innerHTML =
        "Hola " + nombre + ", ¡bienvenido/a al Proyecto TP6!";
});


