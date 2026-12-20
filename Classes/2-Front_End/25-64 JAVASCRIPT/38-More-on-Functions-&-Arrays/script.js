// Pure function
// That dont change external values, Same input pe same output
// let a = 12;
// function abcd(val) {
//   console.log(val + 2);
// }
// abcd(a); // 14
// abcd(a); // 14
// abcd(a); // 14

// Impure function
// That  change external values, Same input pe same output aaye na aaye koi bhrosa nahi
// let a = 12;
// function abcd(val) {
//   a++;
//   console.log(val + Math.floor(Math.random() * 10));
// }
// abcd(a); // 18
// abcd(a); // 15
// abcd(a); // 19

//-------------------------------------------------

// Global Scope, Functional Scope,

//-------------------------------------------------

// Closures => A function returning another function and that returning function use a variable from that parent function.
// Every Closure is an HOF, but every HOF may not be a closure

// function outer() {
//   let b = 10;

//   return function () {
//     b++;
//     console.log(b);
//   };
// }
// let inner = outer();
// inner();
// inner();
// inner();

//-------------------------------------------------

// Arrays => To store collection of multiple elements.
// let arr = [1, 2, 3, 4, "Anil", true, null, undefined];
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);

// Ways to create array
// let arr = [1, 2, 3, 4];
// let arr2 = new Array();

// methods
// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// arr.push(100);
// arr.pop();
// arr.shift(); // remove from strart
// arr.unshift(99); // adds in start

// console.log(arr.indexOf(6)); // arr.indexOf(x) gives -1 if value x is not part of arr, otherwise gives index of x in arr

// Destructuring Arrays
// let [a, b] = arr;
// console.log(a, b); // 1 2

// filter, some, every, map, reduce, forEach
// Ye sare methods accepts an callback function

//-------------------------------------------------

// filter => original se thode menbers rkhne hai and new array banata hai.
// let evenArr = arr.filter((val) => {
//   return val % 2 === 0;
// });
// console.log(evenArr);

// some =>

//-------------------------------------------------

// Spread operator
// let arr2 = [...arr];

//-------------------------------------------------

// slice, reverse, sort, join, toString
// console.log(arr.toString()); // 1,2,3,4,5,6,7,8

//-------------------------------------------------

// Iterating Over arrays - for loop, forEach, for of
// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// arr.forEach((val) => console.log(val));

// for (let key of arr) {
//   console.log(key);
// }

//-------------------------------------------------
// Object
// let obj = {
// key: value,
//   name: "Anil",
//   age: 23,
//   email: "anil@ann.com",
// };
// console.log(obj);

// let obj2 = new Object();
// console.log(obj2);

//-------------------------------------------------

// let obj = {
//   name: "Anil",
//   age: 23,
//   email: "anil@ann.com",
// };
// console.log(obj.name);
// console.log(obj["name"]);

// delete obj.name; // delete property

// Nested objects

// let obj = {
//   name: {
//     fName: "Anil",
//     sName: "Solanki",
//   },
//   age: 23,
//   email: "anil@ann.com",
// };

//-------------------------------------------------

