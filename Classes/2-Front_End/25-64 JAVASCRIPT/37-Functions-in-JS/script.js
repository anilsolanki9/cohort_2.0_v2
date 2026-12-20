// Functions => Reusable, and Run when we call it

// function alooParatha() {
//   console.log("🍪");
// }
// alooParatha();
// alooParatha();

//-------------------------------------------------

// function abc(a, b, ...c) {
//   console.log(a, b, c); // 1 2 (3) [3, 4, 5]
// }
// abc(1, 2, 3, 4, 5);

//-------------------------------------------------

// Hoisting
// console.log(a); // undefined
// var a = 12;

// console.log(a); // error
// let a = 12;

// abcd(); // error
// let abcd = function () {
//   console.log("Hello abcd");
// };
// abcd();

//-------------------------------------------------

// required parameters, destructured parameters, rest, default
// function abcd(a, b, c, d) {
//   console.log(a, b, c, d);
// }
// abcd(1, 2, 3); // 1 2 3 undefined

//-------------------------------------------------

// function abcd({ name, age }) {
//   console.log(name, age);
// }
// abcd({ name: "Anil", age: 23 }); // Anil 23

//-------------------------------------------------

// function abcd(a = 0, b = 1, c = 2) {
//   console.log(a, b, c);
// }
// abcd(1, 2);

//-------------------------------------------------

// Arguments in JS - positional, default, spread

// positional args
// function abcd(a, b, c = 90, d) {
//   console.log(a, b, c, d);
// }
// abcd(1, 2, null, 4);

// spread Arguments
// function abcd(...vals) {
//   console.log(...vals);
// }
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// abcd(...arr);

//-------------------------------------------------
// classic function
// nested function

//-------------------------------------------------

// IIFE = Immidiately invocked functional expression
// Used to create private variables

// (function () {
//   console.log("Hello");
// })();

//-------------------------------------------------

// Arrow functions OR fat arrow function, annonymous function, Higher order function, Callback function, First class functions, Pure function, Impure function

// let fnc = () => {
//   console.log("Heyy");
// };
// fnc();
//-------------------------------------------------
// HOF = Higher order function,
// A function who returns anotehr function
// OR
// A function who accepts another function

// function abcd(){
//   return function(){}
// }
// abcd();

// function abcd(def) {
//   def();
// }
// abcd(function () {
//   console.log("Hello");
// });

//-------------------------------------------------

// Callback function
// ek function jo dusre function me argument ki tarah pass ho

//-------------------------------------------------

// First Class Functions
// Functions can be used as values, anywhere where a value can be placed there a function can be placed.

// let a = 12;
// a = function(){};

//-------------------------------------------------
