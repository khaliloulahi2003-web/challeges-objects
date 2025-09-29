//   =================================Q1 ================================
let etudiant  = {

    nom: "ibrahime",
    age: 22,
    sePresenter: function(){
        console.log("Bonjour, je m’appelle" + etudiant.nom + "et j’ai " + etudiant.age + "ans");
    }

}

etudiant.sePresenter();
//   =================================Q2 ================================


let personnes = { name: "diop", age: 33, ville: "Dakar"};
for(let cle in personnes){
    
    console.log(cle,personnes[cle]);
  }



//   =================================Q3 ================================

    let classe = {
    etudiant: ["mouad", "mohammed", "najib", "Ibrahim"],

    afficherEtudiants: function() {
        for(let i = 0; i < this.etudiant.length; i++) {
            console.log(this.etudiant[i]);
        }
    }
}

classe.afficherEtudiants();

//   =================================Q4================================


let livres = [
    {titre: "une si long lettre", auteur:"mariama BA", annee: 1998},
    {titre: "crime-mais", auteur:"babacar ndiaye", annee: 2020,},
    {titre: "aux champs", auteur:"guy de maupassant", annee: 1882,}

]
for(let i = 0; i<livres.length; i ++ ){
    console.log(livres[i].titre);
}
//   =================================Q5================================
    function trouverLivre(titreRecherche) {
      return livres.find(livre => livre.titre === titreRecherche);
    }
        const livreTrouve = trouverLivre("crime-mais");
    console.log(livreTrouve);
    
