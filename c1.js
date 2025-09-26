const prompt = require("prompt-sync")();

let nombre = parseInt(prompt("Entrez un nombre : "));

if (nombre % 2 === 0) {
    console.log("le nombre1 +le nombre 2 sont pair")
} else {
    console.log (" le nombre 1 + le nombre 2 sont impair")
}