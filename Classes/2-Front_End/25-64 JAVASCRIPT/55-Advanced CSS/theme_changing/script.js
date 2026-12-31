let themeBtn = document.querySelector("#theme");

let themes = [
  {
    bg: "rgb(20, 20, 20)",
    bgSec: "rgb(109, 109, 183)",
    text: "rgb(231, 231, 231)",
  },
  {
    bg: "rgb(222, 222, 222)",
    bgSec: "rgb(67, 67, 111)",
    text: "rgb(247, 247, 247)",
  },
  {
    bg: "rgb(218, 198, 235)",
    bgSec: "rgb(161, 129, 199)",
    text: "rgb(10, 10, 10)",
  },
];

/*
goal => btn pe click then, theme hange honi chahiye, indexes ke basis pe.
state => index 0, 1, 2 hoga then again 0, 1, 2, hoga. and Properties changehongi
event => Btn ke click hone pe.
logic => propeteis set krni hai, index check krna h agar 3 h to 0 kr dena h. and index ++ krna h
UI => UI updates aa jaenge
*/

let currentThemeIndex = 0;

function updateUI(idx) {
  document.documentElement.style.setProperty("--theme-primary-bg", themes[idx].bg);
  document.documentElement.style.setProperty("--theme-secondary-bg", themes[idx].bgSec);
  document.documentElement.style.setProperty("--theme-primary-text", themes[idx].text);
}
updateUI(currentThemeIndex);

themeBtn.addEventListener("click", () => {
  currentThemeIndex++;
  if (currentThemeIndex >= 3) currentThemeIndex = 0;
  updateUI(currentThemeIndex);
});
