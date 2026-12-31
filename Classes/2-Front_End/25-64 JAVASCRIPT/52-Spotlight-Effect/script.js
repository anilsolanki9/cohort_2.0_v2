document.addEventListener("mousemove", (eve) => {
  document.body.style.setProperty("--x", eve.clientX + "px");
  document.body.style.setProperty("--y", eve.clientY + "px");
});

let h2 = document.querySelector("h2");
let text = h2.textContent;

let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

h2.addEventListener("mouseenter", () => {
  if (h2.classList.contains("animate")) return;

  let iteration = 0;

  const intrval = setInterval(function () {
    let str = text
      .split("")
      .map((char, idx) => {
        if (iteration > idx) {
          return char;
        } else {
          return characters.split("")[Math.floor(Math.random() * characters.length)];
        }
      })
      .join("");

    h2.textContent = str;
    iteration += 0.2;
    console.log(iteration / 0.2);
  }, 50);

  h2.classList.add("animate");

  setTimeout(
    function () {
      h2.classList.remove("animate");
      clearInterval(intrval);
    },
    text.length * 5 * 55,
  );
});
