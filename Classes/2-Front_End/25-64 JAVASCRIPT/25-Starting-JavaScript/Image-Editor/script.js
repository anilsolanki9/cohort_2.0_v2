let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotate: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

const imageCanvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");

const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn");
const presetsContainer = document.querySelector(".presets");

const canvasCtx = imageCanvas.getContext("2d");
let file = null;
let image = null;

const filtersContainer = document.querySelector(".filters");

function createFilterElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  const p = document.createElement("p");
  p.innerText = name;

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (dets) => {
    filters[name].value = input.value;
    applyFilters();
  });

  return div;
}

function createFilters() {
  Object.keys(filters).forEach((key) => {
    let elem = filters[key];
    const filter = createFilterElement(key, elem.unit, elem.value, elem.min, elem.max);
    filtersContainer.appendChild(filter);
  });
}
createFilters();

imageInput.addEventListener("change", (dets) => {
  file = dets.target.files[0];
  console.dir(file);

  const imagePlaceholder = document.querySelector(".placeholder");
  imagePlaceholder.style.display = "none";

  img = new Image();
  img.src = URL.createObjectURL(file);
  // ye image object ki ek url bna deti hai.

  // image ke load hone ke bad
  img.onload = () => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})
  contrast(${filters.contrast.value}${filters.contrast.unit})
  saturate(${filters.saturation.value}${filters.saturation.unit})
  hue-rotate(${filters.hueRotate.value}${filters.hueRotate.unit})
  blur(${filters.blur.value}${filters.blur.unit})
  grayscale(${filters.grayscale.value}${filters.grayscale.unit})
  sepia(${filters.sepia.value}${filters.sepia.unit})
  opacity(${filters.opacity.value}${filters.opacity.unit})
  invert(${filters.invert.value}${filters.invert.unit})
  `;

  canvasCtx.drawImage(image, 0, 0);
}

resetButton.addEventListener("click", () => {
  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    hueRotate: {
      value: 0,
      min: 0,
      max: 360,
      unit: "deg",
    },
    blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: "px",
    },
    grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    opacity: {
      value: 100,
      min: 0,
      max: 100,
      unit: "%",
    },
    invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
  };

  applyFilters();

  filtersContainer.innerHTML = "";
  createFilters();
});

downloadButton.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imageCanvas.toDataURL();
  link.click();
});

//-------------------------------------------------

let presets = {
  original: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotate: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  vivid: {
    brightness: 110,
    contrast: 120,
    saturation: 160,
    hueRotate: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  cinematic: {
    brightness: 90,
    contrast: 135,
    saturation: 80,
    hueRotate: 10,
    blur: 0,
    grayscale: 0,
    sepia: 15,
    opacity: 100,
    invert: 0,
  },

  vintage: {
    brightness: 110,
    contrast: 90,
    saturation: 80,
    hueRotate: 0,
    blur: 0,
    grayscale: 10,
    sepia: 65,
    opacity: 100,
    invert: 0,
  },

  blackAndWhite: {
    brightness: 105,
    contrast: 125,
    saturation: 0,
    hueRotate: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 110,
    contrast: 105,
    saturation: 120,
    hueRotate: 340,
    blur: 0,
    grayscale: 0,
    sepia: 25,
    opacity: 100,
    invert: 0,
  },

  cool: {
    brightness: 105,
    contrast: 110,
    saturation: 115,
    hueRotate: 190,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  dramatic: {
    brightness: 85,
    contrast: 160,
    saturation: 125,
    hueRotate: 0,
    blur: 0,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  faded: {
    brightness: 120,
    contrast: 80,
    saturation: 70,
    hueRotate: 0,
    blur: 0,
    grayscale: 15,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  dreamy: {
    brightness: 115,
    contrast: 90,
    saturation: 110,
    hueRotate: 5,
    blur: 2,
    grayscale: 0,
    sepia: 10,
    opacity: 95,
    invert: 0,
  },

  negative: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotate: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 100,
  },

  retro: {
    brightness: 105,
    contrast: 115,
    saturation: 130,
    hueRotate: 330,
    blur: 0,
    grayscale: 0,
    sepia: 40,
    opacity: 100,
    invert: 0,
  },
};

Object.keys(presets).forEach((presetName) => {
  const presetBtn = document.createElement("button");
  presetBtn.classList = "preset-btn btn";
  presetBtn.innerText = presetName;

  presetBtn.addEventListener("click", () => {
    const preset = presets[presetName];

    Object.keys(filters).forEach((filterName) => {
      filters[filterName].value = preset[filterName];
    });
    applyFilters();

    filtersContainer.innerHTML = "";
    createFilters();
  });
  presetsContainer.appendChild(presetBtn);
});
