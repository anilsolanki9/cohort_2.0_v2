// How objects are stored
// In key value pairs

// How to traverrse objects keys, values
// Time events - setTimeout, setInterval, clearTimeout, clearInterval
// Operations - freeze, seal, destrucring, object methods, this keyword

// Watch JS project 1  Video

//-------------------------------------------------
// Questions

// write a function that prints "Hello World"
// function sayHy() {
//   console.log("Hello world!");
// }
// sayHy();

//-------------------------------------------------
// Create a function that return sum of two numbers
// function sum(a, b) {
//   return a + b;
// }
// let s = sum(10, 20);
// console.log(s);
//-------------------------------------------------
// Write a function with name parameter with default value "Guest", that prints Hi <name>
// function sayHi(name = "Guest") {
//   console.log(`Hi ${name}`);
// }
// sayHi("Anil");
//-------------------------------------------------
// Use rest parameters to add unlimited numbers
// function add(...nums) {
//   return nums.reduce((acc, val) => acc + val, 0);
// }
// let s = add(10, 20, 30, 40, 50);
// console.log(s);
//-------------------------------------------------
// Create an IIFE that pritns "I can run instantly!"
// (function () {
//   console.log("I can run instantly!");
// })();
//-------------------------------------------------
// Create a nested function where inner function prints a variable from outer function
// function outer() {
//   let b = 0;
//   return function () {
//     b++;
//     console.log(b);
//   };
// }
// let inner = outer();
// inner(); // 3
// inner(); // 1
// inner(); // 2
//-------------------------------------------------
// Create an array of 5 fruits, add one at the end, and remove from start
// let fruits = ["Apple", "Mango", "Orange", "Grapes", "Alooo"];
// fruits.push("Melon");
// fruits.shift();
// console.log(fruits);
//-------------------------------------------------
// Use a loop to print all the elems of an array
// let arr = [1, 2, 3, 4, 5, 6, 7];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
//-------------------------------------------------
// Create an object person with keys name, age, and city, and print each keys value
// let obj = {
//   name: "Anil",
//   age: 23,
//   city: "RJ",
// };
// for (let key in obj) {
//   console.log(key, ":", obj[key]);
// }
// let arr = Object.values(obj);
// console.log(arr);
//-------------------------------------------------
// Use `setTimeout()` to log `"Time’s up!"` after 2 seconds.
// setTimeout(() => {
//   console.log("Time's up!");
// }, 2000);

//-------------------------------------------------
// Koi bhi topic ki marniho
// Go to Syllabus
// Copy it,
// Go to Chatgpt
// Ajj mere pass x number of hours hai, mai litrally  in js topics ki [g marni] hai, mera plan hai ki me in topics ko grounds 0 se uthau and inke bahut sare questions solve kru.
// Topics ...

// Agar koi question smjh me na aye,
// Tell ye ho jaega, kya me ye kru? ya me wo kru? Ye kese krna hai ?
// Dont ask solve it ..
// Ask how to do it ,,
//-------------------------------------------------
// Level 2
//-------------------------------------------------
// 1. Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.
// function runTwice(fn) {
//   fn();
//   fn();
// }
// function otherFN() {
//   console.log("I ran");
// }
// runTwice(otherFN);
//-------------------------------------------------
// 2. Create one pure function that always returns the same output for a given input, and one impure function using a global variable.
// function square(val) {
//   return val ** 2;
// }
// let a = 2;
// console.log(square(a)); // 4
// console.log(square(a)); // 4

// let a = 10;
// function imp(val) {
//   a++;
//   return Math.random() * 10 + val;
// }
// console.log(imp(a)); // 10.915912971875755
// console.log(imp(a)); // 15.114230806825816
//-------------------------------------------------

// 3. Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.
// let obj = {
//   name: "Anil Solanki",
//   age: 23,
// };
// function prnt({ name, age }) {
//   console.log(name, age);
// }
// prnt(obj); // Anil Solanki 23
//-------------------------------------------------
// 4. Demonstrate the difference between normal function and arrow function when used as object methods (the `this` issue).
// let obj = {
//   balance: 1000,
//   getBalance: function () {
//     console.log(this.balance);
//   },
//   setBalance: (val) => {
//     this.balance = val;
//     console.log(this);
//     console.log(balance);
//   },
// };
// obj.getBalance(); // 1000
// obj.setBalance(2000); // here this is window {} so doesnt set the balance of obj
// obj.getBalance(); // 1000
//-------------------------------------------------

// 5. Given an array of numbers, use `map()` to create a new array where each number is squared.
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let nArr = arr.map((val) => val ** 2);
// console.log(nArr); // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
//-------------------------------------------------
// 6. Use `filter()` to get only even numbers from an array.
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let evArr = arr.filter((val) => {
//   if (val % 2 === 0) return true;
// });
// console.log(evArr); // [2, 4, 6, 8, 10]
//-------------------------------------------------

// 7. Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`.
// let salary = [1000, 2000, 3000];
// let sum = salary.reduce((acc, val) => {
//   return acc + val;
// }, 0);
// console.log(sum);
//-------------------------------------------------

// 8. Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 chars).
// let names = ["Anil", "Sue", "Mark", "Tony", "Cris"];
// let some3 = names.some((name) => {
//   return name.length > 3;
// });
// console.log(some3); // true

// let every3 = names.every((name) => {
//   return name.length > 3;
// });
// console.log(every3); // false
//-------------------------------------------------

// 9. Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.
// let user = {
//   nm: {
//     fNm: "Anil",
//     sNm: "Solanki",
//   },
//   age: 23,
//   email: "Xyz@gmail.com",
// };
// user.age = 25; // age will update
// console.log(user); // {nm: {…}, age: 25, email: 'Xyz@gmail.com'}
// Object.freeze(user); // Now the object propety not update
// user.age = 30; // age will not update now
// console.log(user); // {nm: {…}, age: 25, email: 'Xyz@gmail.com'}
// user.nm.fNm = "Sunil"; // Nested objects properties can update,
// console.log(user); // nm: {fNm: 'Sunil', sNm: 'Solanki'}, age: 23, email: 'Xyz@gmail.com'}

// So freeze only stops first level properties from changing. and new properties dont add
// Object.seal(user);
// user.age = 25;
// user.xyz = "shsyye";
// console.log(user);

// seal only stops new property adding, current properties can be changed.

//-------------------------------------------------

// 10. Create a nested object (`user → address → city`) and access the city name inside it.

// let user = {
//   address: {
//     city: "Jdp",
//   },
// };
// console.log(user.address.city); // Jdp
