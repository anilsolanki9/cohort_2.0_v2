/**
 * sheryians.com/jobs
 * comments
 * float - 12.3
 * numbers - 12
 * string - Anil
 * boolean - true, false
 * null - Intensional empty value
 * array - set of values ka collection
 * object - ek item ki multiple properties (key-value pair)
 * Symbol
 * undefined - Variable made but no value given
 * NaN - Number operation thats value cant be a number
 * infinity
 * relative vs premitive types in JS
 */

// comments
// harsh - comment

// data types = data ka type
// Anil - string
// false true - boolean
// 123 - number

// null => Ek esa variable jiski bad me value ayegi abhi nahi hai, to usko intensionally null e skte hai.
// let user = null;
// let score = null;

// let arr = [12,3,4,4];
// let arr = [1, "ans", true, [1, 2, 3, null], { name: "Anil" }];

// let obj = {
//   nm: "Anil",
//   age: 23,
//   email: "An@an.com",
// };

// undefined => variable banaya but value nahi di
// let a;
// console.log(a); //=> undefined

// console.log("Anil" * 151); //=> NaN

// console.log(1/0); // Infinity
//-------------------------------------------------
// relative vs primitive
// Primitive => Bina bracket vali values, direct copy
// numbers, boolean, string, null, undefined, NaN, infinity, Symbol, BigInt

// Relative => Bracket vali values, Direct copy nahi hoti hai, Reference pass hota hai.
// array, object, function

// let a = [1, 2, 3, 4, 5];
// let b = a;
// b.pop();
// console.log(a,b); //=< [1, 2, 3, 4] [1, 2, 3, 4]

//-------------------------------------------------
// Assignment answers
// 1
// console.log(document.title); //=> Day 28 Data Types in JS
//-------------------------------------------------
// 2
// alert("Hello from Sheryians!");
//-------------------------------------------------
// 3
// JS is functionality
//-------------------------------------------------
// 4
// everywhere
//-------------------------------------------------
// console.log("Connected!");
//-------------------------------------------------
// Move script tag to head section and see what happens, use defer or async and notice difference
// console.log("Connected!");
//-------------------------------------------------
// let nm = prompt("What is your name");
// if (nm !== null && nm !== "") console.log(`Hello ${nm}`);

// let age = prompt("What's ur age?"); // if write 22
// console.log(age + 5); //225
// console.log(Number(age) + 5); //27
//-------------------------------------------------
// let msg = "I love Sheryians";
// console.log(msg.slice(2, 6)); // love
// console.log(msg.split(" "));//3
// console.log(msg.replace("love", "study at"));
// console.log(msg.includes("love"));// true

// let nm = "Anil";
// console.log(`Hey ${nm}, Welcome to JS!`);
//-------------------------------------------------
// let age = 25;
// console.log(typeof age); // number

// let nm = "Anil";
// console.log(typeof nm); //string

// let isStudent = true;
// console.log(typeof isStudent); //boolean

// let skills = ["Html", "CSS", "JS"];
// console.log(typeof skills); //object // typeof Arraay is Object ?!!

// let user = { city: "JDP Rajasthan" };
// console.log(typeof user); // object

// let x = null;
// console.log(typeof x); // object ??

// let y;
// console.log(typeof y); undefined

// let z = Symbol("id");
// console.log(typeof z);// symbol
//-------------------------------------------------
