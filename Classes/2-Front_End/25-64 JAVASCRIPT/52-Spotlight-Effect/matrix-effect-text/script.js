let characters = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
let h1 = document.querySelector("h1");

h1.addEventListener("mouseenter", () => {
  console.log("Heyyy");
  let time = 0;
  const text = h1.innerText;
  h1.style.pointerEvents = "none";

  let int = setInterval(() => {
    const str = text
      .split("")
      .map((char, index) => (time > index ? char : characters.split("")[Math.floor(Math.random() * characters.length)]))
      .join("");
    h1.textContent = str;
    time += 0.5;
  }, 100);

  setTimeout(
    () => {
      h1.style.pointerEvents = "initial";
      clearInterval(int);
    },
    120 * 2 * text.length,
  );
});
// number of times interval run => x*0.5 = text.length => x = text.length * 2
// one interval runs for 100ms so total time it would take to get completed is 100 * 2 * text.length ms
