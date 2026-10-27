//syntaxe de declaration d'une aliase type: type NomAlias = nature;

//aliases string et number
type Maison = string | number ;

let duplex : Maison = "maison de Djissi";
console.log(duplex);

//aliases enumeration

type Preference  = {
    music : string;
    foot : string;
    lecture : string;
}

type Person = {
    age : number;
    nom: string
}

type StatutPerson = Preference & Person ;

let Example: StatutPerson = {
    music : "oui",
    foot :"non",
    lecture: "oui",
    age: 23,
    nom: "Djissi",

}
console.log(Example);

//Exercice 1. Crée un alias Prix pour number et déclare deux variables de ce type.

type Prix = number;
let P1:Prix =1000 ;
let P2:Prix =2000;

//Exercice 2. Crée un alias Produit (objet) avec nom: string, prix: number et enStock: boolean. Déclare deux produits.

type Produits = {
    nom: string;
    prix: number;
    enStock: boolean
}
 let produit1 : Produits={
    nom: "biscuit",
    prix: 2000,
    enStock: true
 }
 let produit2 :Produits={
    nom:"bonbon",
    prix: 1000,
    enStock: false
 }

 //
