// Event => Koi bhi action on website
// EventListener => Jo actions hone pe kuvh perform kra skte hai.

// Browser me page par koi bhi harkat hone pe ek event raise ho jaega , like mousemove, click, double click, right click, input etc.
// Us event ka agar hme koi reaction dena ho, toh hme event handle krna aana chahiye
// event => Website pe koi action hua
// event listener => jo us action pe dhyan rkhega, jo action ka reaction dega

// h1.addEventListener(event name, function)
// let h1 = document.querySelector("h1"); // select the element
// add event Listener for click

// function clickEvent() {
//   h1.textContent = "🍎";
// }
// h1.addEventListener("click", clickEvent);
// To remove we must give the same callback function, so we have to define it externally so that we can provide that into remove event listener
// h1.removeEventListener("click", clickEvent);
// h1.addEventListener("dblclick", function () {
//   h1.style.fontSize = "4rem";
// });

// - Event Binding - addEventListener, removeEventListener

// - Common Events - click, inputs, change, submit, mouseover, keyup, keydown
// To get all the events -> go to chatgpt and ask for required event
// let p = document.querySelector("p");
// p.addEventListener("click", function () {
//   p.style.color = "red";
// });

// input event
// let input = document.querySelector("input");
// Event ka data function me ayega, which is event object
// input.addEventListener("input", function (dets) {
//   console.log("Typed");
//   if (dets.data !== null) console.log(dets.data);
// });

// change event => Jab input, select field ya textarea me koi change ho jaye
// let h1 = document.querySelector("h1");
// h1.style.textTransform = "capitalize"; // Ye bhi kr skte hai, agar capitalize text chahiye

// let sel = document.querySelector("select");
// sel.addEventListener("change", function (dets) {
//   let val = dets.target.value;
//   console.log(val);
//   val = val[0].toUpperCase() + val.slice(1);
//   h1.textContent = `${val} Device Selected`;
// });

// Task change text on keydown
// add event listener to window
// let h1 = document.querySelector("h1");
// window.addEventListener("keydown", function (dets) {
//   console.log(dets.key);
//   if (dets.key === " ") h1.textContent = "Space";
//   else h1.textContent = dets.key;
// });

// task file input
// let btn = document.querySelector("#btn");
// let fileInp = document.querySelector("#file-inp");
// btn.addEventListener("click", function () {
//   fileInp.click(); // JS ke through click krvana
// });
// fileInp.addEventListener("change", function (dets) {
//   console.log(dets.target.files[0].name);
//   btn.textContent = dets.target.files[0].name;
// });

// submit

// let form = document.querySelector("form");

// let cardsContainer = document.querySelector(".cards");

// let inputs = document.querySelectorAll("input[type='text']");
// console.log(inputs);

// form.addEventListener("submit", function (dets) {
//   dets.preventDefault();
//   console.log(dets);
//   for (let i = 0; i < inputs.length; i++) {
//     if (inputs[i].value === "") return;
//   }

//   let card = document.createElement("div");
//   card.classList.add("card");

//   let img = document.createElement("img");
//   img.setAttribute("src", inputs[3].value);

//   let contentDiv = document.createElement("div");
//   contentDiv.classList.add("content");

//   let h2 = document.createElement("h2");
//   h2.innerHTML = `<span id="name">${inputs[0].value}</span> | <span id="age">${inputs[1].value}</span>`;

//   let p = document.createElement("p");
//   p.setAttribute("id", "email");
//   p.textContent = inputs[2].value;

//   contentDiv.append(h2, p);
//   card.append(img, contentDiv);

//   cardsContainer.append(card);

//   inputs.forEach((inp) => (inp.value = ""));
// });

// Mousemove, mouseover
// let box = document.querySelector("#abcd");
// box.addEventListener("mouseover", function () {
//   box.style.backgroundColor = "yellow";
// });
// box.addEventListener("mouseout", function () {
//   box.style.backgroundColor = "red";
// });

// let box = document.querySelector("#abcd");
// window.addEventListener("mousemove", function (dets) {
//   console.log(dets.clientX, dets.clientY);
//   box.style.top = dets.clientY + "px";
//   box.style.left = dets.clientX + "px";
// });

// - Event object - target, type, preventDefault

// Event Object
// let abcd = document.querySelector("#abcd");
// abcd.addEventListener("click", function (dets) {
//   console.log(dets);
//   // dets => event object
//   // target => Wohi banda jispe event hua
//   // type => Event type = "click"
// });

// .preventDefault() => an method on the event object, that stops the default form submition webpage reload.

// - Event bubbling and event capturing
// Event bubbling => Jispe event ayega uspe agar eventListener nahi hoga toh wo event uske parent par event listener dundhega, aur aisa krte krte uper ki or move krega.
/**
 * main div
 *  nav div
 *    links -
 *    button (Agar event ispe aya)
 */
// let nav = document.querySelector("nav");
// nav.addEventListener("click", function () {
//   console.log("Nav clicked");
// });

// Task list item pe click hone pe uspe line throw aa jaye
// Parent means ul pe event listener laga, taki child means li pe event hoga to woh bubble hoke parant pe chala jaega, and target ki help se hum us child ko manipukate kr denge.
// Bubbling se, chahe kitne bhi event lsteners lage ho parents se parents se jate jate, jate rhega jab tk html nahi aajata.
// let ul = document.querySelector("ul");
// ul.addEventListener("click", function (dets) {
//   dets.target.classList.toggle("lt");
// });

// Event Capturing => Event bubbling ka ulta hai, Jaha bhi evet ko occure kiya, pattern uper se neeche ki taraf ayega.
//
// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c = document.querySelector(".c");
// let btn = document.querySelector("button");
// btn.addEventListener("click", function () {
//   console.log("Button Clicked");
// });
// c.addEventListener("click", function () {
//   console.log("c Clicked");
// });
// b.addEventListener("click", function () {
//   console.log("b Clicked");
// });
// a.addEventListener("click", function () {
//   console.log("a Clicked");
// });
// Event button pe hoga to, event button se, c pe, se b pe, se a pe jayega. and agar uske uper parents pe bhi event hoga toh unpe bhi jaega.

// Jab bhi hum koi event raise krte hai, then event flow / event propogation Two phases me chalta hai
// Phase 1 Capture Phase - Event Top level element se Neeche ki taraf ayega
// Phase 2 Bubbling Phase - Event raised element se parent ki taraf ayega
// Pahle phase 1 hoti hai, But by default its OFF. Use hme ON krna pdta hai hr ek event listener pe alag se.
// Then phase 2 hoti hai,
// Pahle phase 1 hota hai, means top se neeche ki tarafm har ek event listener pe check hoga ki uspe capture phase on hai ya fir nahi, agar on hoga to Woh event capture phase me hi chal jaega, then uske neeche vale ke liye bhi same aisa hi hoga, then phse 2 me event raised element se top ki taraf bubble phase chalega but only for those jinme capture pase nahi hai.

// btn.addEventListener("click", function () {
//   console.log("Button Clicked");
// });
// c.addEventListener("click", function () {
//   console.log("c Clicked");
// });
// b.addEventListener(
//   "click",
//   function () {
//     console.log("b Clicked");
//   },
//   true,
// ); //Ab ispe capture phase ON Ho Gaya
// a.addEventListener(
//   "click",
//   function () {
//     console.log("a Clicked");
//   },
//   true,
// );

//-------------------------------------------------
// - Event Delegation
// - event.target vs event.currentTarget
// - Capturing phase vs Bubbling phase

// Task Live character Counter

let input = document.querySelector("input");
let count = document.querySelector("h2 span");
count.textContent = 120;

input.addEventListener("input", function (dets) {
  if (input.value.length >= 120) {
    count.style.color = "red";
  } else count.style.color = "rgb(65, 216, 136)";
  count.textContent = 120 - input.value.length;
});
