const banner = document.getElementById("banner");
const boton = document.getElementById("play");

let activo = false;

boton.addEventListener("click", ()=>{

    if(!activo){

        banner.style.backgroundImage="url('banner.gif')";
        boton.textContent="Volver al menu principal";

    }else{

        banner.style.backgroundImage="url('banner.png')";
        boton.textContent="Toca aqui para ver nuestros productos";

    }

    activo=!activo;

});