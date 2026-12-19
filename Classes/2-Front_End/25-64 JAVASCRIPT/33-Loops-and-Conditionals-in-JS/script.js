// Loops and Conditionals in JavaScript
// Conditionals => Program ka koi part chalana ya koi part na chalana, ye decide krne ke liye conditionals use krte hai.
// Conditionals operatotrs - if, else, if-else, else-if, Ternary opoerator, Switch Case
// means agar aisa to vesa kro, nahi to vaisa kro.
// Agar password sahi hai, then enter, otherwise error

// let a = 12;
// if (a > 10) {
//   console.log("A is greater then 10");
// } else {
//   console.log("A is not greater then 10");
// }
//-------------------------------------------------
// console.log(!!);

// if() iske bracket me hmesha value ko boolean me dekha jata hai,
//-------------------------------------------------
// Truthy and Falsy
// Falsy => 0, "", false, null, undefined, NaN, document.all
// Truthy => Anything else
//-------------------------------------------------
// if (0) {
//   console.log("truthy");
// } else {
//   console.log("falsy");
// }
//-------------------------------------------------
// if(12>13){
//   console.log("12>13");
// }else if(12>14){
//   console.log("12>14");
// }else if(12>11){
//   console.log("12>11");
// }else {
//   console.log("Nothing is true");
// }
//-------------------------------------------------
// Ternary operatotrs
// 12 > 13 ? console.log("Hello") : console.log("Hey");
//-------------------------------------------------
// Switch Case
// let x = 3;
// switch (x) {
//   case 1:
//     console.log("Hey");
//     break;
//   case 2:
//     console.log("Hey Hey");
//     break;
//   case 3:
//     console.log("Hey Hey Hey");
//     break;
//   case 4:
//     console.log("Hey Hey Hey Hey");
//     break;
//   default:
//     console.log("Nothing");
//     break;
// }
//-------------------------------------------------

// Loops => Koi bhi chiz bar bar hona
// This is why computers are made for, Because computers are so powerful, they do not get tired, they are very fast, and thus they are more usefull in doing repetitive tasks like Loops
// Chats on a chat interface
// posts on social media

// Two types of loops
// 1. Kitni bar repeat krna hai pta ho.
// 2. Kab tak repeat krna hai pta ho.

// for , (Jab pta ho ki print kitni bar krna hai.)
// for(start; endCondition; change){}
// for (let i = 1; i < 10; i++) {
//   console.log("Anil");
//   console.log(i);
// }
//-------------------------------------------------
// 50 bar chalne vala loop
// for (let i = 51; i < 101; i++) {
//   console.log(i);
// }
//-------------------------------------------------
// 1 2 3 4 5 6
// for (let i = 1; i <= 6; i++) {
//   console.log(i);
// }
//-------------------------------------------------
// 11 12 13 14 15 16
// for (let i = 11; i <= 16; i++) {
//   console.log(i);
// }
//-------------------------------------------------
// 101 to 156
// for (let i = 101; i < 157; i++) {
//   console.log(i);
// }
//-------------------------------------------------
// 30 to 10
// for (let i = 30; i > 9; i--) {
//   console.log(i);
// }
//-------------------------------------------------
// 121 to 12
// for (let i = 121; i > 11; i--) {
//   console.log(i);
// }
//-------------------------------------------------
// 12 to 1, dont print 5 and 7
// for (let i = 12; i > 0; i--) {
//   if (i === 5 || i === 7) {
//   } else console.log(i);
//   OR;
//   if (i !== 5 && i !== 7) {
//     console.log(i);
//   }
// }
//-------------------------------------------------

// Even number (x) - x % 2 === 0
// Odd Number (y) - y % 2 === 1
//-------------------------------------------------
// Print only even numbers from 1 to 20

// for (let i = 1; i < 21; i++) {
//   if (i % 2 === 0) console.log(i);
// }

// OR

// for (let i = 2; i < 21; i += 2) {
//   console.log(i);
// }

//-------------------------------------------------

// Print numbers from 10 to 1

// for (let i = 10; i > 0; i--) console.log(i);

//-------------------------------------------------

// Print the word "Yes" 5 times using a loop

// for (let i = 0; i < 5; i++) console.log("Yes");

//-------------------------------------------------

// Print numbers 1 to 10, and Print also if it is Even or Odd

// for (let i = 1; i < 11; i++) console.log(`${i} - ${i % 2 === 0 ? "EVEN" : "ODD"}`);

//-------------------------------------------------

// Ask user for a number, and say if its positive or negative, use prompt(), and conditional

// let num = prompt("Number Bataaoo"); // prompt() se hmesha string ayegi, number nahi.
// num = +num; // We can use parseInt(num), Number(num), Or +num

//-------------------------------------------------

// Ask users age and check if he is eligible for vote, age>=18 -> "Eligible", else -> "Not Eligible"

// let age = prompt("age bataaoo");
// if (age === null) {
//   console.error("You canclled..!!");
// } else if (age.trim() === "") {
//   console.warn("Koi age to enter kro..!!");
// } else if (isNaN(+age)) {
//   console.warn("Koi number enter kro..!!!");
// } else if (+age >= 18) {
//   console.log("Vote kar skte ho!");
// } else {
//   console.log("Vote nahi kr skte!!");
// }

//-------------------------------------------------
// 8. Print multiplication table of 5, eg. 5 X 1 = 5, 5 X 2 = 10
// for (let i = 1; i < 11; i++) {
//   console.log(`5 X ${i} = ${5 * i}`);
// }

//-------------------------------------------------

// Count how many numbers between 1 and 15 are greater then 8, loop and count
// let count = 0;
// for (let i = 1; i < 16; i++) {
//   if (i > 8) count++;
// }
// console.log(count);
//-------------------------------------------------
// const password = "@Anil2645";
// let passInp = prompt("Password Bataao..");
// if (password === passInp) console.log("Access Granted");
// else console.error("Access Denied");
//-------------------------------------------------
// Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

// const password = "@Anil2645";
// let access = false;
// let count = 1;
// let passInp = undefined;

// while (count <= 3 && !access) {
//   passInp = prompt("Password Bataao..");

//   if (passInp === null) {
//     console.error("Canclled! Wrong Attempt", count);
//   } else if (passInp.trim() === "") {
//     console.error("Wrong Attempt, Only spaces Entered.", count);
//   } else if (password !== passInp.trim()) {
//     console.error("Wrong Password Enetred!!", count);
//   } else if (password === passInp.trim()) {
//     console.log("Access Granted");
//     access = true;
//   }

//   count++;
// }

//-------------------------------------------------

// for (let i = 1; i < 51; i++) {
//   if (i % 7 === 0) console.log(i);
// }

//-------------------------------------------------

// let count = 0;
// let userInp = undefined;
// while (userInp !== "stop") {
//   userInp = prompt("Enter any word...");
//   if (userInp === "yes") count++;
// }
// console.log(count);
//-------------------------------------------------
// let sum = 0;
// for (let i = 1; i < 31; i += 2) {
//   sum += i;
// }
// console.log(sum);
//-------------------------------------------------
// let userInp;

// while (userInp % 2 !== 0) {
//   userInp = +prompt("Enter a number..");
// }
//-------------------------------------------------
// let start = +prompt("Enter starting point..");
// let end = +prompt("Enter ending point..");
// if (start <= end) {
//   for (let i = start; i <= end; i++) {
//     console.log(i);
//   }
// } else {
//   for (let i = start; i >= end; i--) {
//     console.log(i);
//   }
// }
//-------------------------------------------------
// let count = 0;
// for (let i = 1; i < 21; i++) {
//   if (i % 3 === 0) {
//     console.log(i);
//     count++;
//   }
//   if (count === 3) break;
// }
//-------------------------------------------------
// Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.
// let count = 0;
// for (let i = 0; i < 5; i++) {
// let num =
//   if (+prompt("Enter a number..") % 2 === 0) {
//     count++;
//   }
// }
// console.log(count);
//-------------------------------------------------
// ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”

// let balance = 1000;
// for (let i = 1; i <= 3; i++) {
//   let ammount = +prompt("Enter ammount to withdraw");

//   if (ammount > balance) {
//     console.log("Insufficient Balance");
//     break;
//   } else if (ammount <= balance) {
//     balance -= ammount;
//     if (balance === 0) break;
//   }
// }
// console.log(balance);
//-------------------------------------------------

// Q. Why we used isNaN() here? to check NaN

// while, do while, forEach, for in, for of, Recursion,

// Loop control statements - break, continue
