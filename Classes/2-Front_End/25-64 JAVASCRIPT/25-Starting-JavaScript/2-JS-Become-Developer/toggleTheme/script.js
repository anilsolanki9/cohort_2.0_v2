// how to access light mode or dark mode of laptop
// This is an object, isme ek proeptrty hai matches, agar wo true hui toh means dark mode enabled ai, otherwise light mode enabled hai.

let btn = document.querySelector("#toggleTheme");

function setDarkOrLight() {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.classList.remove("light");
    document.body.classList.add("dark");

    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark");
    document.body.classList.add("light");

    localStorage.setItem("theme", "light");
  }
}

if (localStorage.getItem("theme")) {
  document.body.classList.add(localStorage.getItem("theme"));
} else {
  setDarkOrLight();
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
  if (!localStorage.getItem("theme")) {
    setDarkOrLight();
  }
});

btn.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    document.body.classList.add("light");

    localStorage.setItem("theme", "light");
  } else {
    document.body.classList.remove("light");
    document.body.classList.add("dark");

    localStorage.setItem("theme", "dark");
  }
});
