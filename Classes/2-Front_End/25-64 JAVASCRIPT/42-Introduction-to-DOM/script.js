// JS (Basic) - Jo abhi tk padha
// DOm - Frontend ki JavaScript
// JS (Advanced)
// React
//-------------------------------------------------
// DOM => Document Object Model
// DOM ke 4 pillers

// 1. Element Selection
// suppose html = document
// let h1 = document.querySelector("h1"); // for id write with #, for class write with . ,
// let p = document.querySelector("#top-para");

// get element by id - Gives one element only
// document.getElementById("id-name");

// get elements by class - give array like HTML-Collection of element
// document.getElementsByClassName("class-name");

// querySelectorAll => Gives a NodeList (array like)
// document.querySelectorAll("p");
// document.querySelectorAll(".headings");

//-------------------------------------------------

// 2. Changing HTML
// h1.innerHTML = "Hello i am changed";
// h1.innerText = "heheyey";
// h1.textContent = 'hhhehehhe';

//-------------------------------------------------

// 3. Canging Style
// h1.style.color = "red";
// h1.style.backgroundColor = "yellow";

//-------------------------------------------------

// 4. Event listeners = Event (Koi action) + Listener (Us action ko track krne vala)
// h1.addEventListener("mouseenter", () => {
//   h1.style.fontSize = "4rem";
// });

// h1.addEventListener("mouseleave", () => {
//   h1.style.fontSize = "2rem";
// });

//-------------------------------------------------

// let box = document.querySelector("#box");
// box.innerHTML = "Heyhyyyyy";
// box.style.color = "aqua";

// box.addEventListener("click", () => {
//   box.style.width = "400px";
//   box.style.height = "400px";
// });

//-------------------------------------------------

// let btn = document.querySelector("button");
// btn.addEventListener("click", () => {
//   let h1 = document.querySelector("h1");
//   h1.style.color = "yellow";
//   h1.style.fontSize = "5rem";
//   h1.innerHTML = "Helloooooooooooooooooooo i am Batman";
// });

//-------------------------------------------------

// Create Counter App
