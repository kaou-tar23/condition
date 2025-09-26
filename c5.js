const prompt = require("prompt-sync")();
let score = parseInt(prompt("Entrez votre score (0 à 100) : "));
let note;

switch (true) {
    case (score >= 90 && score <= 100):
        note = "A";
        break;
    case (score >= 80 && score <= 89):
        note = "B";
        break;
    case (score >= 70 && score <= 79):
        note = "C";
        break;
    case (score >= 60 && score <= 69):
        note = "D";
        break;
    case (score >= 0 && score < 60):
        note = "F";
        break;
    default:
        note = "Score invalide";
}

console.log("Votre note est : " + note);
