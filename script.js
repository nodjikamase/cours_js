//A. Les variables en JavaScript

//(1) Variables modifiables 
let myName = "Sadiki";
let postName = "Kamase";
let lastName = "Nodji";

console.log("Nom: "+myName)

postName = "Kam"

console.log ("Nom : " + myName +" et Postnom : " + postName)

//(2) Variables non modifiables ou Constante
const origin = "RD. Congo";

console.log("Originaire de : "+ origin)

//origin = "France"; script bloqué à ce niveau, pas d'execution



//B. Les types de données

//String = "Chaîne de caractères"
//Boolean = false or true / vrai ou faux / Oui ou Non
//Number = 0 1 2 3 4 5 6 7 8 9
//BigInt = 1000000000000000000
//Symbol = new Symbol("a")
//null = rien ou vide
//Undefined = non définit


//(1) String
const myString = "Hello wold!"; 
const myString2 = 'Hello wold!';
const myString3 = `Hello wold!`;

const sentence = `Le fameux ${myString}`;

console.log(sentence)

//Trier une lettre dans une chaîne de caractères (Index)
const firstChar = sentence[0]

console.log(firstChar)
console.log(sentence.charAt(0))

//Longeur d'une chaîne de caractères
console.log("La longueur est " + sentence.length)

//(2) Number
let myAge = 25;
console.log(myAge)

// Opération + - / *
let opera = 12 + 43;
console.log(opera)

opera = 45 - 26;
console.log(opera)

opera = 500 / 2;
console.log(opera)

opera = 5 * 4;
console.log(opera)

//Concatenation de number et string
console.log(`Le nombre est ${opera}`)

//Transformation de number en string
console.log(String(opera) + 26)

//Transformation de string en number
myAge = "25";
console.log(Number(myAge) +5)

//Sauf pour ce cas (NaN : Note a number)
let myNameNumber = Number(myName)
console.log(myNameNumber)

//Opérateur d'affectation
myAge--; //myAge-1
console.log(myAge)

myAge -= 4; //myAge-4
console.log(myAge)

//Recap de conceptes