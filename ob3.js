let entreprise = { address: {rue: " al amal",
    ville: "benin mellal",
    codePostal: "23000",}

}
console.log(entreprise.address.ville);

    // =================Q2==============
    let produits = [
  { nom: "Ordinateur", prix: 8000, quantite: 5 },
  { nom: "Téléphone", prix: 4000, quantite: 10 },
  { nom: "Casque", prix: 500, quantite: 20 }
];

let valeurTotale = 0;

for (let i = 0; i < produits.length; i++) {
  valeurTotale += produits[i].prix * produits[i].quantite;
}

console.log("Valeur totale en stock : " + valeurTotale);

    // =================Q3==============


class Animal {
  constructor(nom, type) {
    this.nom = nom;
    this.type = type;
  }

  parler() {
    console.log(`${this.nom} fait un bruit...`);
  }
}

let chien = new Animal("Rex", "Chien");
chien.parler(); 

    // =================Q4==============

    let employes = [
  { nom: "Ali", salaire: 2500 },
  { nom: "Fatima", salaire: 3500 },
  { nom: "Karim", salaire: 4000 },
  { nom: "Amina", salaire: 2800 }
];

let bienPayes = employes.filter(emp => emp.salaire > 3000);

console.log("Employés avec salaire > 3000 : ", bienPayes);

    // =================Q5==============
    function cloner(obj) {
  return { ...obj }; 
}

let original = { nom: "Table", prix: 1200 };
let copie = cloner(original);

console.log("Original :", original);
console.log("Copie :", copie);

   

