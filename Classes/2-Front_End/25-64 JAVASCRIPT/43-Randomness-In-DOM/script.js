// Math.random()
// Math is a pre defined in-built API inside JS
// random() is its method.

// Web APIs ?? JS to browser
//-------------------------------------------------
// Math.random() => Genarates a number in a range of (0,1)
// console.log(Math.random()); // (0, 1)
// console.log(Math.random() * 10); // (0, 10)
// console.log(Math.random() * 100); // (0, 100)
// console.log(Math.random() * 1000); // (0, 1000)
//-------------------------------------------------
// console.log(Math.floor(Math.random() * 1000)); // [0,999]
//-------------------------------------------------
// OTP - 4 Digits //-------------------------------------------------
// OTP of four numbers means 1000 to 9999
// Math.random() * 9000; // 0 to 8999 + 1000 => 1000 to 9999
// console.log(Math.floor(Math.random() * 9000) + 1000);
//-------------------------------------------------
// let btn = document.querySelector("button");
// let box = document.querySelector("#box");

// btn.addEventListener("click", () => {
//   let c1 = Math.floor(Math.random() * 256); // 0 to 255
//   let c2 = Math.floor(Math.random() * 256); // 0 to 255
//   let c3 = Math.floor(Math.random() * 256); // 0 to 255
//   box.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
//   box.innerHTML = `rgb(${c1}, ${c2}, ${c3})`;
// });

//-------------------------------------------------

// var arr = [1, 2, 3, 4, 5];
// access last value
// console.log(arr[arr.length - 1]); // 5

//-------------------------------------------------

// let arr = ["Anil", "Subham", "Ankit", "Shiv", "Kushal", "Mahesh"];
// Access random value from array
// arr[Math.floor(Math.random() * arr.length)]

//-------------------------------------------------

let btn = document.querySelector("button");
let box = document.querySelector("#box");

let arr = [
  {
    team: "CSK",
    primary: "yellow",
    secondary: "blue",
  },
  {
    team: "KKR",
    primary: "purple",
    secondary: "gold",
  },
  {
    team: "RC",
    primary: "red",
    secondary: "blue",
  },
  {
    team: "MI",
    primary: "blue",
    secondary: "gold",
  },
  {
    team: "PBKS",
    primary: "red",
    secondary: "white",
  },
];

console.log();

btn.addEventListener("click", () => {
  let { team, primary, secondary } = arr[Math.floor(Math.random() * arr.length)];

  box.style.backgroundColor = primary;
  box.style.color = secondary;
  box.style.borderColor = secondary;
  box.innerHTML = team;
});
