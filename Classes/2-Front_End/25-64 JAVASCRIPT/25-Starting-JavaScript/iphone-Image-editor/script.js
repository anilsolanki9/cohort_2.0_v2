/* =========================================
   IMAGE EDITOR
   WebGL2 (GPU) + Vanilla JavaScript
========================================= */

const $ = (selector) => document.querySelector(selector);

const imageInput = $("#image-input");
const resetBtn = $("#reset-btn");
const downloadBtn = $("#download-btn");
const placeholder = $("#placeholder");
const canvas = $("#image-canvas");
const adjustmentsContainer = $("#adjustments");
const filtersContainer = $("#filters");

// =========================================
// 1. CONFIGURATION
// =========================================

// [key, label, min, max, step, unit]
const ADJUSTMENTS = [
  ["exposure", "Exposure", -2, 2, 0.01, " EV"],
  ["brilliance", "Brilliance", -100, 100, 1],
  ["highlights", "Highlights", -100, 100, 1],
  ["shadows", "Shadows", -100, 100, 1],
  ["contrast", "Contrast", -100, 100, 1],
  ["brightness", "Brightness", -100, 100, 1],
  ["blackPoint", "Black Point", -100, 100, 1],
  ["saturation", "Saturation", -100, 100, 1],
  ["vibrance", "Vibrance", -100, 100, 1],
  ["warmth", "Warmth", -100, 100, 1],
  ["tint", "Tint", -100, 100, 1],
  ["sharpness", "Sharpness", 0, 100, 1],
  ["noise", "Noise", 0, 100, 1],
  ["vignette", "Vignette", 0, 100, 1],
];

const KEYS = ADJUSTMENTS.map(([key]) => key);

// Preset values follow the same order as ADJUSTMENTS:
// exp, bril, high, shad, cont, brig, black, sat, vib, warm, tint, sharp, noise, vig
const FILTERS = {
  Original: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  Vivid: [0.15, 30, -15, 20, 18, 3, 8, 28, 35, 3, 0, 18, 0, 10],
  VividWarm: [0.1, 25, -20, 15, 12, 3, 5, 20, 30, 28, 3, 12, 0, 12],
  VividCool: [0.1, 25, -20, 15, 15, 2, 5, 22, 30, -25, -5, 15, 0, 12],
  Dramatic: [-0.1, 15, -45, -20, 55, -3, 25, -15, 10, -3, 0, 25, 5, 35],
  DramaticWarm: [-0.1, 18, -40, -15, 45, 0, 20, 5, 15, 22, 5, 20, 5, 30],
  DramaticCool: [-0.1, 15, -45, -20, 50, -3, 25, -10, 10, -25, -5, 25, 5, 35],
  Mono: [0, 10, -20, 15, 25, 0, 10, -100, -100, 0, 0, 15, 0, 15],
  Silvertone: [0.1, 15, -25, 15, 15, 2, 5, -100, -100, -5, 0, 20, 8, 15],
  Noir: [-0.2, 10, -35, -25, 65, -5, 35, -100, -100, 0, 0, 25, 8, 40],
  Fade: [0.2, 15, -15, 35, -25, 8, -25, -10, -5, 8, 0, 0, 5, 5],
  Vintage: [0.1, 10, -25, 25, -10, 5, -15, -20, -10, 35, 8, 0, 15, 25],
};

const state = Object.fromEntries(KEYS.map((key) => [key, 0]));
let activeFilter = "Original";

// =========================================
// 2. SHADERS (run on the GPU, per pixel, in parallel)
// =========================================

const VERTEX_SHADER = `#version 300 es
void main() {
  // One triangle that covers the whole canvas
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;

uniform sampler2D u_image;
${KEYS.map((key) => `uniform float ${key};`).join("\n")}

out vec4 outColor;

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

// All tone and color adjustments, in 0-255 units
vec3 adjust(vec3 c) {
  c *= exp2(exposure);
  c += brightness * 1.5;

  float l = luma(c) / 255.0;
  c += (brilliance / 100.0) *
       ((1.0 - smoothstep(0.15, 0.8, l)) * 55.0 - smoothstep(0.45, 1.0, l) * 12.0);

  l = luma(c) / 255.0;
  c += highlights * 0.85 * smoothstep(0.45, 0.95, l);

  l = luma(c) / 255.0;
  c += shadows * 0.85 * (1.0 - smoothstep(0.1, 0.65, l));

  float factor = (259.0 * (contrast + 255.0)) / (255.0 * (259.0 - contrast));
  c = factor * (c - 128.0) + 128.0;

  float black = blackPoint / 100.0;
  c = black >= 0.0
      ? black * 75.0 + c * (1.0 - black * 0.28)
      : c + (255.0 - c) * (-black * 0.28);

  float w = warmth * 0.65;
  c += vec3(w, w * 0.12, -w);

  float t = tint * 0.55;
  c += vec3(t * 0.45, -t, t * 0.45);

  // Keep channels in range, otherwise the saturation estimate below breaks
  // and dark pixels turn into bright red/blue specks

  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  // Keep the estimate between 0 and 1. Channels can be negative here, which
  // used to turn dark pixels into bright red/blue specks
  float sat = mx <= 0.0 ? 1.0 : clamp((mx - mn) / mx, 0.0, 1.0);
  float vib = (vibrance / 100.0) * 1.5 * (1.0 - sat);
  float g = luma(c);
  c = g + (c - g) * (1.0 + vib);

  g = luma(c);
  c = g + (c - g) * (1.0 + saturation / 100.0);

  return clamp(c, 0.0, 255.0);
}

void main() {
  ivec2 size = textureSize(u_image, 0);
  // Image row 0 is the top, WebGL row 0 is the bottom
  ivec2 p = ivec2(int(gl_FragCoord.x), size.y - 1 - int(gl_FragCoord.y));

  vec4 source = texelFetch(u_image, p, 0);
  vec3 color = adjust(source.rgb * 255.0);

  // Sharpness: unsharp mask with a 3x3 blur
  if (sharpness > 0.0) {
    vec3 sum = vec3(0.0);
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        if (x == 0 && y == 0) {
          sum += color;
        } else {
          ivec2 q = clamp(p + ivec2(x, y), ivec2(0), size - 1);
          sum += adjust(texelFetch(u_image, q, 0).rgb * 255.0);
        }
      }
    }
    color = clamp(color + (color - sum / 9.0) * (sharpness / 100.0) * 1.5, 0.0, 255.0);
  }

  // Film grain (stable, so it never flickers)
  if (noise > 0.0) {
    vec3 h = fract(vec3(p.xyx) * 0.1031);
    h += dot(h, h.yzx + 33.33);
    float random = fract((h.x + h.y) * h.z) * 2.0 - 1.0;
    color = clamp(color + random * noise * 0.45, 0.0, 255.0);
  }

  // Vignette
  vec2 center = vec2(size) / 2.0;
  float distanceFromCenter = length((vec2(p) - center) / center);
  color *= 1.0 - smoothstep(0.25, 1.15, distanceFromCenter) * (vignette / 100.0) * 0.85;

  outColor = vec4(color / 255.0, source.a);
}`;

// =========================================
// 3. WEBGL SETUP
// =========================================

const gl = canvas.getContext("webgl2", {
  premultipliedAlpha: false,
  antialias: false,
  depth: false,
});

let uniforms = {};
let maxSize = 0;
let fullBitmap = null; // original resolution, used for download
let previewBitmap = null; // screen resolution, used while editing

function compile(type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

function initWebGL() {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);

  // Look up uniform locations once
  uniforms = Object.fromEntries(KEYS.map((key) => [key, gl.getUniformLocation(program, key)]));

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
}

// The image is uploaded to the GPU only when it changes, not on every edit
function upload(bitmap) {
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  gl.viewport(0, 0, bitmap.width, bitmap.height);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
}

// =========================================
// 4. RENDERING
// =========================================

function draw() {
  for (const key of KEYS) gl.uniform1f(uniforms[key], state[key]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// Many slider events in one frame cause only one render
let frameRequested = false;

function requestRender() {
  if (!previewBitmap || frameRequested) return;
  frameRequested = true;

  requestAnimationFrame(() => {
    frameRequested = false;
    draw();
  });
}

// =========================================
// 5. UI
// =========================================

const sliders = {};
const outputs = {};
const filterButtons = [];

function createControls() {
  adjustmentsContainer.innerHTML = ADJUSTMENTS.map(
    ([key, label, min, max, step]) => `
      <div class="adjustment">
        <div class="adjustment-header">
          <label for="${key}">${label}</label>
          <output id="${key}-value"></output>
        </div>
        <input type="range" id="${key}" name="${key}" min="${min}" max="${max}" step="${step}" value="0" />
      </div>`,
  ).join("");

  for (const key of KEYS) {
    sliders[key] = document.getElementById(key);
    outputs[key] = document.getElementById(`${key}-value`);
  }

  for (const name of Object.keys(FILTERS)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter";
    button.dataset.filter = name;
    button.textContent = name.replace(/([A-Z])/g, " $1").trim();
    button.style.border = "2px solid transparent";
    filterButtons.push(button);
  }
  filtersContainer.replaceChildren(...filterButtons);
}

function updateOutput(key) {
  const [, , , , step, unit = ""] = ADJUSTMENTS[KEYS.indexOf(key)];
  outputs[key].textContent = `${state[key].toFixed(step < 1 ? 2 : 0)}${unit}`;
}

function updateActiveFilterUI() {
  for (const button of filterButtons) {
    const active = button.dataset.filter === activeFilter;
    button.style.borderColor = active ? "var(--accent-primary, #8b9cf7)" : "transparent";
    button.style.backgroundColor = active ? "var(--bg-hover, #303544)" : "";
  }
}

function applyFilter(name) {
  const preset = FILTERS[name];
  if (!preset) return;

  activeFilter = name;

  KEYS.forEach((key, i) => {
    state[key] = preset[i];
    sliders[key].value = preset[i];
    updateOutput(key);
  });

  updateActiveFilterUI();
  requestRender();
}

// =========================================
// 6. LOAD IMAGE
// =========================================

// Returns a smaller copy if the long edge is above the limit
async function fitWithin(bitmap, limit) {
  const scale = limit / Math.max(bitmap.width, bitmap.height);
  if (scale >= 1) return bitmap;

  return createImageBitmap(bitmap, {
    resizeWidth: Math.max(1, Math.round(bitmap.width * scale)),
    resizeHeight: Math.max(1, Math.round(bitmap.height * scale)),
    resizeQuality: "high",
    premultiplyAlpha: "none",
  });
}

let loadId = 0;

async function loadImage(file) {
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    return;
  }

  const id = ++loadId;

  try {
    // Decodes off the main thread
    const decoded = await createImageBitmap(file, { premultiplyAlpha: "none" });
    const full = await fitWithin(decoded, maxSize);

    const screenSize = Math.ceil(Math.max(screen.width, screen.height) * devicePixelRatio);
    const preview = await fitWithin(full, Math.min(screenSize, 2048, maxSize));

    // A newer image was picked while this one was loading
    if (id !== loadId) return;

    fullBitmap?.close();
    previewBitmap?.close();
    if (decoded !== full) decoded.close();

    fullBitmap = full;
    previewBitmap = preview;

    upload(previewBitmap);
    placeholder.style.display = "none";
    canvas.style.display = "block";
    applyFilter("Original");
  } catch (error) {
    console.error(error);
    alert("Unable to load this image.");
  }
}

// =========================================
// 7. DOWNLOAD (full resolution)
// =========================================

function downloadImage() {
  if (!fullBitmap) {
    alert("Please select an image first.");
    return;
  }

  upload(fullBitmap);

  if (gl.drawingBufferWidth !== fullBitmap.width || gl.drawingBufferHeight !== fullBitmap.height) {
    upload(previewBitmap);
    draw();
    alert("This image is too large to export on this device.");
    return;
  }

  draw();

  // toBlob copies the canvas immediately, so the preview can be restored right after
  canvas.toBlob((blob) => {
    if (!blob) {
      alert("Unable to export image.");
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "edited-image.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, "image/png");

  upload(previewBitmap);
  draw();
}

// =========================================
// 8. EVENTS AND INIT
// =========================================

imageInput.addEventListener("change", () => {
  loadImage(imageInput.files[0]);
  imageInput.value = "";
});

placeholder.addEventListener("click", () => imageInput.click());

adjustmentsContainer.addEventListener("input", ({ target }) => {
  if (!(target.id in state)) return;

  state[target.id] = Number(target.value);
  updateOutput(target.id);

  if (activeFilter) {
    activeFilter = "";
    updateActiveFilterUI();
  }

  requestRender();
});

filtersContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (button) applyFilter(button.dataset.filter);
});

resetBtn.addEventListener("click", () => applyFilter("Original"));
downloadBtn.addEventListener("click", downloadImage);

// The browser can drop the GPU context (sleep, driver reset), so rebuild it
canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
canvas.addEventListener("webglcontextrestored", () => {
  initWebGL();
  if (previewBitmap) {
    upload(previewBitmap);
    draw();
  }
});

createControls();
applyFilter("Original");
canvas.style.display = "none";
imageInput.accept = "image/*";

if (gl) {
  initWebGL();
} else {
  alert("Your browser does not support WebGL2.");
}
