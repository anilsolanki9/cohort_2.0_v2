let h1 = document.querySelector("h1");
let count = 0;
let decBtn = document.querySelector("#dec");
let incBtn = document.querySelector("#inc");
let resetBtn = document.querySelector("#reset");

function updateH1(add) {
  if (add === 0) count = 0;
  else count = count + add;

  h1.textContent = count;
  if (count < 0) h1.style.color = "#ff3c59";
  else h1.style.color = "black";
}

let buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.id === "dec") updateH1(-1);
    else if (button.id === "inc") updateH1(1);
    else updateH1(0);
  });
});
