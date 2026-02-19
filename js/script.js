// Capturar el formulario
let formulario=document.getElementById("formulario")
//Escuchar cuando se envie el submit//
formulario.addEventListener("submit",function(e){
// Evitar que se recargue la pagina
e.preventDefault();

// Capturamos la informacion del imput
let numero=document.getElementById("numero").value;

// Capturamos la informacion del parrafo
let resultado=document.getElementById("resultado");

//Proceso
if (numero % 2 === 0) {
    resultado.textContent="El numero es par"
    
} else {
    resultado.textContent="El numero es impar"
}

})