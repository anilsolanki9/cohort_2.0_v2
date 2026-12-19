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

// while, do while, forEach, for in, for of, Recursion,

// Loop control statements - break, continue
