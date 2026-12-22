/*Exercice 1. Écris un programme avec let age = 20. Affiche "Majeur" si age >= 18, sinon "Mineur".*/
let age = 20;
if(age>= 18){
    console.log("Majeur")
}else{
    console.log("Mineur")
}
/* Exercice 2. Écris typeNombre(n: number): string qui retourne "positif", "négatif" ou "zéro". */
function typeNombre(n: number): string {
    if(n>0){
        return"posotif";
        
    }else if (n<0){
        return "negatif";
    
        
    }else{
        return "zero";
        
    }
    
}
console.log(typeNombre(5));
console.log(typeNombre(-3));
console.log(typeNombre(0));
/* Exercice 3. Écris mention(note: number): string : >= 16 → "Très bien", >= 14 → "Bien", >= 10 → "Passable", sinon "Insuffisant". Teste avec 17, 12 et 5. */
function mention(note: number): string {
  if (note >= 16) {
    return "Très bien";
  } else if (note >= 14) {
    return "Bien";
  } else if (note >= 10) {
    return "Passable";
  } else {
    return "Insuffisant";
  }
}

console.log(mention(17));  
console.log(mention(12));  
console.log(mention(5));   