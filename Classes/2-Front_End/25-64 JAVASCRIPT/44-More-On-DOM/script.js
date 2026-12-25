// createElement()
// appending a child
//

// let main = document.querySelector("main");
// let btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//   let h2 = document.createElement("h2"); // create an element
//   h2.innerText = "Hello i am H2 from JS";
//   main.appendChild(h2); // add at the end of main
// });

//-------------------------------------------------
/**
 * add event listner on a btn and run a function
 * inside that func create element, and create random values using Math.random(),
 * and append them in the div
 */

//-------------------------------------------------
// Task
// on btn click, create an h1, and put a random quote from array in it, then place it in the parent at random position, color, rotate, scale,
const quotes = [
  "Small steps, big changes.",
  "Progress over perfection.",
  "Stay patient, keep building.",
  "Consistency beats intensity.",
  "Grow through what you go through.",
  "Less noise, more focus.",
  "Be your own competition.",
  "Make peace with the process.",
  "Quiet minds build great things.",
  "Your pace is still progress.",
  "Dream big. Execute bigger.",
  "Work until it feels natural.",
  "Build more. Compare less.",
  "Let your work speak.",
  "Become what you believe.",
  "Code. Create. Repeat.",
  "Think deeply. Build simply.",
  "Every bug teaches something.",
  "Ideas mean nothing without execution.",
  "Keep learning. Keep shipping.",
  "Stay curious. Build relentlessly.",
  "Be better than yesterday.",
  "Silent progress, loud results.",
  "Learn deeply. Create boldly.",
  "Don't just consume. Create.",
];

let main = document.querySelector("main");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let idx = Math.floor(Math.random() * quotes.length);
  let x = Math.random() * main.clientWidth;
  let y = Math.random() * main.clientHeight;
  let scale = 1 + Math.random() * 2;
  let rotate = Math.random() * 30;
  let c1 = Math.floor(Math.random() * 256);
  let c2 = Math.floor(Math.random() * 256);
  let c3 = Math.floor(Math.random() * 256);

  let span = document.createElement("span");
  span.innerText = quotes[idx];
  span.style.left = `${x}px`;
  span.style.top = `${y}px`;
  span.style.scale = scale;
  span.style.rotate = `${rotate}deg`;
  span.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
  span.style.color = `rgb(${255 - c1},${255 - c2},${255 - c3})`;

  main.appendChild(span);
});
