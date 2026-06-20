let clics = 0;
let imagenActual = "";

function mostrarJuego(ruta)
{
alert("Botón detectado");


clics = 0;
imagenActual = ruta;

document.getElementById("contador").innerHTML =
"Clics: 0 / 3";

document.getElementById("juego").style.display =
"block";

document.getElementById("imagenFinal").style.display =
"none";

document.getElementById("seccionVideo").style.display =
"none";


}

function contarClick()
{
clics++;


document.getElementById("contador").innerHTML =
"Viaje: " + clics + " / 5";

document.getElementById("pinguino").style.left =
(clics * 20) + "%";

if(clics >= 5)
{
    document.getElementById("imagenFinal").src =
    imagenActual;

    document.getElementById("imagenFinal").style.display =
    "block";

    document.getElementById("juego").style.display =
    "none";
}


}


function mostrarVideo()
{
document.getElementById("juego").style.display =
"none";

document.getElementById("imagenFinal").style.display =
"none";

document.getElementById("seccionVideo").style.display =
"block";


}
