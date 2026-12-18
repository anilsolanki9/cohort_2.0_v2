// Timers and Intervals //-------------------------------------------------
// - setTimeout, clearTimeout
// - setInterval, clearInterval
// - delaying UI actions
// - auto refresh
// - setTimeout, setInterval recursion
// - countdown timer

// setTimeout => We want something to happen after sometime, so we use setTimeout
// setTimeout(function(){}, time_in_milli);
// setTimeout(function () {
//   console.log("Hello");
// }, 5000); // 5000 miliseconds = 5 second

//-------------------------------------------------

// let st = setTimeout(function () {
//   console.log("Hello");
// }, 5000); // 5000 miliseconds = 5 second
// clearTimeout(st); // cleared the timeout
//-------------------------------------------------

// setInterval(function () {
//   console.log("Hello");
// }, 1000); // it runs again and again forever untill stopped.

//-------------------------------------------------

// let sI = setInterval(function () {
//   console.log("Hello");
// }, 1000); // it runs again and again forever untill stopped.
// clearInterval(sI);

//-------------------------------------------------

// Task 10 to 0 ka counter
// let count = 10;
// let si = setInterval(function () {
//   if (count >= 0) {
//     console.log(count);
//     count--;
//   } else clearInterval(si);
// }, 10);

//-------------------------------------------------

// Download progress
// 3s me complete download, total = 3000 milli seconds,
// so for 100%, whats value of 1% => 3000/100 = 30mili second
// so for each 30 millisecond setInterval should runs

let count = 0;
let seconds = 10;

let progress = document.querySelector("#progressBar");
let percentText = document.querySelector("#percentText");
let downloadStatus = document.querySelector(".glass-card h2");

let interval = setInterval(
  function () {
    if (count < 100) {
      count++;
      progress.style.width = `${count}%`;
      percentText.textContent = `${count}%`;
    } else {
      downloadStatus.textContent = "Downloaded !!";
      clearInterval(interval);
    }
  },
  (seconds * 1000) / 100,
);

//-------------------------------------------------
