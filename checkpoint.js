Compter les caracteres
// Sans utiliser de fonction
//var mot = "bonjour";
//var nombreLettres = mot.length;

//console.log("Le mot " + mot + " a " + nombreLettres + " caractères");

Mise en majuscule
// var phrase = "bonjour le monde";

// var mots = phrase.split(' ');
// var resultat = "";

// for (var i = 0; i < mots.length; i++) {
//     var mot = mots[i];
    
//     if (mot.length > 0) {
//         var premiereLettre = mot[0].toUpperCase();
        
//         var resteDuMot = mot.substring(1).toLowerCase();
        
//         var motMajuscule = premiereLettre + resteDuMot;

//         resultat = resultat + motMajuscule;
//     }
    
//     if (i < mots.length - 1) {
//         resultat = resultat + " ";
//     }
// }

// console.log(resultat);

Valeurs minimales et maximales dun tableau
MAXIMALE
// var nombres = [12, 45, 2, 89, 7, 23];
// var maximum = nombres[0]; 

// for (var i = 1; i < nombres.length; i++) {
//     if (nombres[i] > maximum) {
//         maximum = nombres[i];
//     }
// }

// console.log("Le plus grand nombre est : " + maximum);
MINIMALE
// var nombres = [12, 45, 2, 89, 7, 23];
// var minimum = nombres[0]; 

// for (var i = 1; i < nombres.length; i++) {
//     if (nombres[i] < minimum) {
//         minimum = nombres[i];
//     }
// }

// console.log("Le plus petit nombre est : " + minimum);

Somme dun tableau
// var nombres = [10, 20, 30, 40, 50];
// var somme = 0;

// console.log("Calcul de la somme :");

// for (var i = 0; i < nombres.length; i++) {
//     var ancienneSomme = somme; 
//     somme = somme + nombres[i];
//     console.log(ancienneSomme + " + " + nombres[i] + " = " + somme);
// }

// console.log("Résultat final : " + somme);

Filtrer un tableau
// var nombres = [10, 15, 20, 25, 30, 35];
// var resultat = [];  
// for (var i = 0; i < nombres.length; i++) {
//     if (nombres[i] > 20) {
//         resultat.push(nombres[i]); 
//     }
// }

// console.log("Nombres plus grands que 20 : " + resultat);

factorielle
// var nombre = 4;
// var factorielle = 1;

// console.log("Calcul de " + nombre + "! :");

// for (var i = 1; i <= nombre; i++) {
//     var ancienneValeur = factorielle;
//     factorielle = factorielle * i;
//     console.log(ancienneValeur + " × " + i + " = " + factorielle);
// }

// console.log("Résultat : " + factorielle);

Le nombre premier à vérifier
// var nombre = 17;
// var estPremier = true;


// if (nombre <= 1) {
//     estPremier = false;
// } else {
    
//     for (var i = 2; i < nombre; i++) {
        
//         if (nombre % i === 0) {
//             estPremier = false;
//             break;  
//         }
//     }
// }

// if (estPremier) {
//     console.log(nombre + " est un nombre premier");
// } else {
//     console.log(nombre + " n'est pas un nombre premier");
// }
