{
  // ek bar ke liye man lo all elements inside body = DOM = document
  // DOM Manipulation
  // element Selection from HTML
  // Text change krna
  // HTML change krna
  // CSS Change krna
  // Attribute krna
  // Event listeners
  //-------------------------------------------------
  // Selection - getElementByID, getElementsByClassName,  (OLD)
  // New ways  - querySelector, querySelectorAll
  // document.getElementById()
  // document.getElementsByClassName()
  //-------------------------------------------------
  // let h1 = document.getElementById("abcd");
  // console.log(h1); // => sometimes we see it as a tag, or sometime as a HTML Node
  // To see always as a HTML Node use below
  // console.dir(h1);
  //-------------------------------------------------
  // let bigHeadings = document.getElementsByClassName("big-heading");
  // console.log(bigHeadings); //=> Its an Array like but is a HTMLCollection [0 : h1#abcd.big-heading]
  //-------------------------------------------------
  // let h1 = document.querySelector("h1"); // selects first h1
  // console.dir(h1);
  //-------------------------------------------------
  // let h1 = document.querySelectorAll("h1"); // selects all h1 elements and make an NodeList
  // console.log(h1); // NodeList(3) [h1#abcd.big-heading, h1#abcd.big-heading, h1#abcd.big-heading]
  // h1.forEach((val) => console.log(val));
  //-------------------------------------------------
  // # Text change krna
  // let h1 = document.querySelector("h1");
  // console.dir(h1);
  // h1.textContent = "Hello Bhai, I am from JavaScript"; //=> Sirf text change krega
  // h1.innerText = "I am innerText Update"; //=> Ye hi sirf text change krega
  // h1.innerHTML = "I am <mark><i>innerHTML</i></mark> Update"; // => Ye andr html add kr skta hai
  // h1.hidden = true;
  //-------------------------------------------------
  //  # Attribute Manipulation - getAttribute, setAttribute, removeAttribute
  // html element me tag ke alava ki dusri cheeze
  // let a = document.querySelector("a");
  // console.log(a);
  // a.href = "https://www.google.com";
  // a.setAttribute("href", "https://www.google.com");
  // let img = document.querySelector("img");
  // img.setAttribute("src", "https://images.unsplash.com/photo-1796714575706-8b9313837195?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
  // let a = document.querySelector("a");
  // console.log(a.getAttribute("href"));
  // a.removeAttribute("href");
  // console.log(a); //=> <a>Download now</a>
  //-------------------------------------------------
  // Dynamic DOM Manipulation
  // createElement, appendChild, removeChild, prepend
  // append => sabase bad me add hoga
  // prepend => sabse pahle add hoga
  // createElement => Use to create a new element node
  // Then append or prepend
  // let h1 = document.createElement("h1");
  // h1.textContent = "Hello Dynamic DOM !";
  // document.body.appendChild(h1); // body ke sare elements ke bad me add hoga. means script tag ke bhi bad me. accept only one node
  // document.body.append(h1); // ye koi bhi node accept kr skta hai and multiple le skta hai. Ye bhi parent ke sare elements ke bad me add krta hai
  // document.body.prepend(h1); // ye parent ke sare elements ke pahle add krta hai.
  // document.querySelector("body").prepend(h1); //=> way for a perticular parent instead of direct body
  // let h1 = document.querySelector("h1");
  // h1.remove(); // To remove the element node from DOM
  // let h1 = document.createElement("h1");
  // h1.textContent = "Hello me bahar se aaya hu JS Se.";
  // document.querySelector("div").append(h1);
  //-------------------------------------------------
  // - Style Updates via - .style and classList (add, remove, toggle)
  // JS se CSS change krna
  // let h1 = document.querySelector("h1");
  // console.dir(h1);
  // h1.style.color = "red";
  // h1.style.backgroundColor = "blue";
  // h1.style.fontFamily = "system-ui";
  // h1.style.textTransform = "uppercase";
  // Ek or tareeka, class lgake use krna // class add krna, remove krna, toggle krna
  // h1.classList.add("hulu"); // recomended way of updating styles using JS
  // h1.classList.remove("hulu"); // remove krega
  // h1.classList.toggle("hulu"); // lagi hogi to hategi, hategi to lag jaegi
  //-------------------------------------------------
  // Practice
  // 1. what is DOM? how does it represent HTML Structure
  // DOM is tree like structure which shows the complete html structure like a tree in nodes structure
  // 2. Name the types of nodes the DOM has
  // element, comment, text, doctype etc..
  // 3. Diff between element node and text node
  // <h1>Hey kaise ho</h1> => Element node, iska children node hai text node "Hey kaise ho" .
  // element node ka children ho skta hai, text node ka koi children nahi ho skta.
  // 4. Inspect following HTML
  /*
html 
  body
    div
      hello <span>World</span>
*/
  // 5. diff between getElementById, and querySelector
  // getElementById vala sirf id leta hai hai, whereas querySelector me koi bhi CSS selector combination likh skte hai
  // no hashtags used for id in getElementById, but querySelector me # likhna padega
  // 6. What does getElementsByClassName returns ? is it an array?
  // it returns HTML collection, it is array like but not an array
  // 7. Use querySelectorAll to select all buttons with class buy-now
  // let butNow = document.querySelectorAll(".but-now");
  // console.log(butNow);
  // Task 1 - select the heading of a page using ID, and change its text to "Welcome to our Page!"
  // let h1 = document.querySelector("h1");
  // h1.textContent = "Welcome to our Page!";
  // Task 2 Select all <li></li> elements and print their text using a Loop
  // let lis = document.querySelectorAll("li"); //=> Is se hme nodeList milegi, ispe forEach chal jaata hai.
  // lis.forEach((val) => {
  //   console.log(val.textContent);
  // });
  // let lis = document.getElementsByTagName("li"); // will not work with forEach because its an HTML Collection, and forEach dont work on it. but for loop chal jaega ispe
  // for (let i = 0; i < lis.length; i++) {
  //   console.log(lis[i].textContent);
  // }
  // 8. diff betweenn innerText, innerHTML, textContent
  // innerText and textContent are very similar => element ke andr ka text change krte hai.
  // innerHTML => element ke andr html daal skta hai.
  // 9. When should we use textContent instead-of innerHTML, innerText
  // textContent is very fast way to change text, ad change complete innercontent even if its display none
  // Task 3 - Select a paragraph and replace its content with this <b>Updated</b> using JS
  // let p = document.querySelector("p");
  // p.innerHTML = "<b>Updated</b>";
  // 10. How do we get src of an img element using JS
  // let img = document.querySelector("img");
  // console.log(img.src);
  // console.log(img.getAttribute("src"));
  // 11. What does setAttribute does
  // It sets an attribute of any element
  // let img = document.querySelector("img");
  // img.setAttribute("src", "https://images.unsplash.com/photo-1796714575711-8a72d711e016?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
  // Task 4 select a link, and update its href
  // let a = document.querySelector("a");
  // a.href = "https://www.google.com";
  // Task 5 add a title attribute to a div dynamically
  // let div = document.querySelector("div");
  // div.title = "Hey i am a div";
  // OR
  // div.setAttribute("title", "Hey i am a div")
  // Task 6 - Remove disabled attribute from the button
  // let btn = document.querySelector("button");
  // btn.disabled = false;
  // OR
  // btn.removeAttribute("disabled");
  // 12. What does createElement() does? and what is retured
  // create an node and return it
  // let h1 = document.createElement("h1");
  // 13. What is diff between appendChild() and prepend()
  // append sabase bad me, prepend sabse pahle
  // 14. Can you remove an element using removeChild()
  // let lis = document.querySelectorAll("li");
  // let ul = document.querySelector("ul");
  // ul.removeChild(lis[1]);
  // Task 7 create an list item <li>New Task</li> and add it to the end of an <ul></ul>
  // let ul = document.querySelector("ul");
  // let li = document.createElement("li");
  // li.textContent = "New Task";
  // ul.appendChild(li);
  // Task 8 create an image element, with an placeholder source src and add it to the top of a div
  // let img = document.createElement("img");
  // img.setAttribute("src", "https://images.unsplash.com/photo-1796394763692-6ec5f5dc5b64?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
  // img.style.width = "100%";
  // img.style.height = "200px";
  // img.style.objectFit = "cover";
  // img.style.objectPosition = "center";
  // OR Add style using class -------------------------------------------------
  // img.classList.add("banner");
  // let div = document.querySelector("div");
  // div.prepend(img);
  // Task 9 Select the first item in the list, and delete it from the DOM
  // let ul = document.querySelector("ul");
  // let li = document.querySelector("li");
  // ul.removeChild(li);
  // 15. How to change the bg color of an element
  // let ul = document.querySelector("ul");
  // ul.style.backgroundColor = "red";
  // 16. Whatd the diff between classList.add() and classList.toggle()
  // add only adds, but toggle do toggle
  // Task 10 - add a highlight class to every even item of an list
  // let lis = document.querySelectorAll("ul li:nth-child(2n)");
  // console.log(lis);
  // lis.forEach((li) => li.classList.add("highlight"));
  // Task 11 - toggle a class active on a button when clicked  - use eventListener
  // Task 12 - set the font size of all p elements using .style
  // let ps = document.querySelectorAll("p");
  // ps.forEach((p) => (p.style.fontSize = "12px"));
  // classList vs .style property
  // classList is prefered to add and remove
}

//-------------------------------------------------
//-------------------------------------------------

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

// - Event object - target, type, preventDefault
// - Event bubbling and event capturing
// - Event Delegation
// - event.target vs event.currentTarget
// - Capturing phase vs Bubbling phase
