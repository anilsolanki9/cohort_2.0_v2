// 1. Create a function to add two numbers.
// function add(a, b) {
//   return a + b;
// }
// console.log(add(10, 20)); //=> 30

// 2. Create a function to calculate the area of a rectangle.
// function area(a, b) {
//   return a * b;
// }
// console.log(area(10, 20)); //=> 200

// 3. Convert a regular function into an arrow function.
// function abc() {
//   console.log("Hello");
// }
// let abc = () => console.log("Hello");

// 4. Create a function with default parameters.
// function greet(guestName = "Guest") {
//   console.log(`Hello ${guestName}!`);
// }
// greet(); //=> Hello Guest!

// 5. Create a function that accepts unlimited numbers using rest parameters.
// function add(...nums) {
//   return nums.reduce((acc, val) => acc + val, 0);
// }
// console.log(add(10, 20, 30, 40, 50));

// 6. Write a function that returns the sum of all arguments.

// 7. Create a function that returns multiple values using an object.
// function createUser(name, age) {
//   return {
//     name,
//     age,
//   };
// }
// let user = createUser("Anil", 23);

// 8. Predict outputs involving function hoisting.

// 9. Create a callback function.
// function outer(callback) {
//   callback("Anil");
// }
// outer((name) => {
//   console.log(`Hello ${name}!`);
// });

// 10. Create a custom higher-order function.
// function counter() {
//   let count = 0;
//   return function () {
//     count++;
//     console.log(count);
//   };
// }
// let c = counter();
// c(); //=> 1
// c(); //=> 2
// c(); //=> 3

// 11. Create a reusable discount calculator using HOF.
// function discounter(discount) {
//   return function (ammount) {
//     return ammount * (1 - discount / 100);
//   };
// }
// let dis10 = discounter(10);
// let dis20 = discounter(20);
// console.log(dis10(1200)); //=> 1080
// console.log(dis20(1200)); //=> 960

// 12. Create a pure function to transform a value.
// let total = 0;
// function addToTotal(add) {
//   return total + add;
// }
// total = addToTotal(10);

// 13. Convert an impure function into a pure function.
// 14. Create a counter using closures.
// 15. Create a function that returns another function.
// 16. Create a `multiplier(n)` function using closures.
// 17. Create a `once(fn)` function that executes only once.
// 18. Create a simple memoized function using closures.
// 19. Create an IIFE to isolate variables.
// 20. Create a recursive factorial function.
// 21. Create a recursive sum from 1 to n.
// 22. Demonstrate `this` inside regular and arrow functions in an object.
// 23. Fix a loop closure problem using `let`.
