const prompt = require("prompt-sync")();
def force_mot_de_passe(mot_de_passe):
    longueur = len(mot_de_passe)
    contient_chiffre = bool(re.search(r"\d", mot_de_passe))
    contient_special = bool(re.search(r"[^\w\s]", mot_de_passe))

    if longueur < 6:
        return "Faible"
    elif longueur >= 8 and contient_chiffre and contient_special:
        return "Fort"
    elif longueur >= 6 and contient_chiffre:
        return "Moyen"
    else:
        return "Faible"

# Exemple d'utilisation
mot_de_passe = input("Donne un mot de passe : ")
print("Force :", force_mot_de_passe(mot_de_passe))
