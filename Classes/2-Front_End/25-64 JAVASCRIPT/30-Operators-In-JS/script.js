// Operators in JS
// Arithmatic Operations
// +, -, *, /, %, **
// 12+13 = 25
// 12-13 = -1
// 12*13 = 156
// 12 / 13 = 0.9230769230769231
// 12%13 = 0
// 12**13 = 106993205379072

// Assignment Operations
// =, +=, -=, *=, /=, %=
// let a = 5;
// a += 10; // a = a+10 = 5+10 = 15
// a -= 9; // a = a-9 = 15-9 = 6
// a *= 2; // a = a*2 = 6*2 = 12
// a /= 3; // a = a/3 = 12/3 = 4
// a %= 3; // a = a%3 = 4%3 = 1

// Comparision Operations
// ==, ===, !=, !==, >, <, >=, <=
// 1=="1" -> true
// 1==="1" -> false
// 1 != "1" -> false
// 1 !== "1" -> true
// 1 > 1 -> false
// 1 >= 1 -> false

// Logical Operators
// &&, ||, !
// && always gives false except true&&true = true
// console.log(usernameExists && passwordCorrect);

// || always gives true except false||false = false

// `!` give !false = true, and !true = false

// Ternary Operators
// condition?if_true_do_this:if_false_do_this;
// let age = 21;
// console.log(age >= 18 ? "Adult" : "Minor");

// Type Checking Operations
// typeof, instanceof,
// console.log(typeof 12); // number

// let arr = [1, 2, 3, 4];
// console.log(typeof arr); //object - Wrong
// console.log(arr instanceof Array);// true

// string operators
// + (for concatanation)
// console.log("Anil" + " " + "Solanki"); // Anil Solanki

// Spread and Rest Operator
//  ...
// Spread ... used in arrays and objects
// let arr = [1, 2, 3, 4];
// let arr2 = [...arr];

// Rest ... is used in functions
// function abc(a, b, c, ...args) {}

// Nullish Coalishing Operator `??` (Backend me use hota hai)
// `??` fallbacks only when first operand is null or undefined, then it runs the second thing.
// a ?? b => a (if a is nor null neither undefined)
// a ?? b => b (if a is either null or undefined)

// Optional Chaining `?.`
// let user = {
//   nm: {
//     fName: "Anil",
//     sCame: "Solanki",
//   },
//   age: 23,
//   email: "Anil@an.com",
// };
// console.log(user.name); // undefined
// console.log(user.name.cName); // cannot read property cName of undefined, means -  name is an undefined property.
// console.log(user?.name?.cName); // undefined

// Variable Hoisting in JS
// hositing means js variable ko pahle hi binding kr leta hai surrounding scope se.
// var => pahle bhi use kr skte hai, initialize krne se pahle bhi
// let => hoistig hoti hai, but access nahi kr skte initialize hone se pahle, due to TDZ (Temporal Dead ZONE)
// const me bhi same

// JS for begginers Books

//-------------------------------------------------
