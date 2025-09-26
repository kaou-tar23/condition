const prompt = required ("prompt-sync")();
let annee = prompt (" entrez une annee:");
if (annee % 4==0 && annee%100!=0) || (annee%400 == 0)
    {
    console.log(annee + " est une année bissextile !");
} else
    {
  alert(annee + " n'est pas une année bissextile.");
}

