/*
function Zopzop(){
console.log ("Bleh bleh saludos humano")

}
function darkMode(){
console.log ("Se activo el dark mode")
document.body.classList.toggle("dark")
}

function cambio(){
console.log("Cambio activado") 
document.getElementById("titulo").innerHTML = "cambio"

}
*/
 async function Obtenerpokemon(){
 const respuestas = await fetch ("https://pokeapi.co/api/v2/pokemon/jigglypuff")
const datos = await respuestas.json()
console.log(datos)
} 