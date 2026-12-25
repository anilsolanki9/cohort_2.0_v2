let outputContainer = document.querySelector("#output");
let outputRGBValue = document.querySelector("#output p");

let mainColorContainer = document.querySelector("#color");
let colorDot = document.querySelector("#color #dot");

let alphaContainer = document.querySelector("#alpha");
let alphaSlider = document.querySelector("#alpha #slider");

let hueContainer = document.querySelector("#hue");
let hueSlider = document.querySelector("#hue #slider");

// hue range 0 to 360

let color = {
  hue: 0,
  saturation: 100,
  value: 100,
  alpha: 100,
};

if (localStorage.getItem("color")) {
  color = JSON.parse(localStorage.getItem("color"));
} else {
  localStorage.setItem("color", JSON.stringify(color));
}

function updateUI(color) {
  let actualColor = hsvaToRgba(color.hue, color.saturation, color.value, color.alpha / 100);
  outputContainer.style.backgroundColor = actualColor;
  outputRGBValue.innerHTML = actualColor;

  let mainColor = hsvaToRgba(color.hue, 100, 100, 100);
  mainColorContainer.style.background = `linear-gradient(to top, black, transparent), linear-gradient(to right, white, transparent), linear-gradient(${mainColor},${mainColor})`;
  alphaContainer.style.background = `linear-gradient(to bottom, ${actualColor}, transparent), url(./transparent-checkboard.png)`;
  alphaContainer.style.backgroundSize = "cover";
}
updateUI(color);

function changeDot(x, y) {
  colorDot.style.left = `${x}px`;
  colorDot.style.top = `${y}px`;
}
changeDot((color.saturation * mainColorContainer.clientWidth) / 100, ((100 - color.value) * mainColorContainer.clientHeight) / 100);

function setSatVal() {
  let isDragging = false;

  mainColorContainer.addEventListener("pointerdown", () => {
    isDragging = true;
  });

  mainColorContainer.addEventListener("pointermove", function (dets) {
    if (!isDragging) return;
    changeDot(dets.layerX, dets.layerY);

    color.saturation = Math.round((dets.layerX / dets.target.offsetWidth) * 100);
    color.value = 100 - Math.round((dets.layerY / dets.target.offsetHeight) * 100);

    localStorage.setItem("color", JSON.stringify(color));
    updateUI(color);
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });
}
setSatVal();

function updateAlphaSlider(y) {
  alphaSlider.style.top = `${y}px`;
}
updateAlphaSlider(((100 - color.alpha) * alphaContainer.clientHeight) / 100);

function setAlpha() {
  let isDragging = false;

  alphaContainer.addEventListener("pointerdown", () => {
    isDragging = true;
  });

  alphaContainer.addEventListener("pointermove", function (dets) {
    if (!isDragging) return;

    updateAlphaSlider(dets.layerY);
    color.alpha = 100 - Math.round((dets.layerY / dets.target.offsetHeight) * 100);

    localStorage.setItem("color", JSON.stringify(color));
    updateUI(color);
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });
}
setAlpha();

function updateHueSlider(y) {
  hueSlider.style.top = `${y}px`;
}
updateHueSlider((color.hue * hueContainer.clientHeight) / 360);

function setHue() {
  let isDragging = false;

  hueContainer.addEventListener("pointerdown", () => {
    isDragging = true;
  });

  hueContainer.addEventListener("pointermove", function (dets) {
    if (!isDragging) return;

    updateHueSlider(dets.layerY);
    color.hue = Math.round((dets.layerY / dets.target.offsetHeight) * 360);

    localStorage.setItem("color", JSON.stringify(color));
    updateUI(color);
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });
}
setHue();

function hsvaToRgba(h, s, v, a) {
  s /= 100;
  v /= 100;

  let c = v * s;
  let x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  let m = v - c;

  let r, g, b;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
