const prompt = require("prompt-sync")();
let nombre1 = parseFloat(prompt("Entrez le premier nombre : "));
let nombre2 = parseFloat(prompt("Entrez le deuxième nombre : "));
if (nombre1 > nombre2) {
    console.log("Le plus grand nombre est : " + nombre1);
} else if (nombre2 > nombre1) {
    console.log("Le plus grand nombre est : " + nombre2);
} else
    console.log("Les deux nombres sont égaux.");
