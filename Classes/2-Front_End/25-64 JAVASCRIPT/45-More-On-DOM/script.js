// setTimeout
// setInterval

// setTimeout => To create Delay
// Sync => Ek time pe ek chiz ka chalna
// Async => Ek time pe multiple chiizo ka chalna

// JS is sync by nature
// But we can make JS async

//-------------------------------------------------

// delay run after 2s = 200ms
// setTimeout(() => {
//   console.log("Helloooo");
// }, 2000); // 2000 ms

//-------------------------------------------------

// console.log("Hello 1");
// setTimeout(() => {
//   console.log("Hello 2");
// }, 3000);
// console.log("Hello 3");

//-------------------------------------------------

// let a = 0;

// let int = setInterval(() => {
//   a++;
//   console.log(a);
// }, 100);

// setTimeout(() => {
//   clearInterval(int);
// }, 4000);

//-------------------------------------------------

let inner = document.querySelector("#inner");

let progress = document.querySelector("#progress");
let btn = document.querySelector("button");
let statusTxt = document.querySelector("#status");

let grow = 0;

btn.addEventListener("click", () => {
  btn.style.pointerEvents = "none";

  let num = 50 + Math.floor(Math.random() * 50);

  let int = setInterval(() => {
    grow++;
    console.log(grow);
    progress.innerHTML = grow + "%";
    inner.style.width = grow + "%";
  }, num);

  setTimeout(() => {
    clearInterval(int);
    btn.innerHTML = "Downoaded";
    statusTxt.textContent = `Downloaded 🎊🎊🎊 in ${num / 10}s`;
    btn.disabled;
    btn.style.backgroundColor = "#c099ff";
  }, num * 100);
});

//-------------------------------------------------

// Task - Make a Downloading Effect -
