//======================================challenge 1========================
let voiture = {
    marque: "audi",
    model: 600,
    annee: 2025,
    
}
console.log(voiture);
console.log(voiture.marque , voiture.annee);
voiture.annee = 2020
console.log("l’objet mis à jour :" ,voiture.annee);
voiture.couleur = "rouge"
delete voiture.model


