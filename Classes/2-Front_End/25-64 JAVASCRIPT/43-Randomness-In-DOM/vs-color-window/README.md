# 🎨 Vanilla JS Color Picker

A VS Code-inspired color picker, built from scratch using **HTML, SCSS and Vanilla JavaScript**. No frameworks, no external color conversion libraries. Just pure DOM manipulation and JavaScript logic.

Explore colors, adjust transparency and watch every change update in real time.

## ✨ Preview

<!-- Replace these paths with your actual screenshots -->
<p align="center">
  <img src="./screenshots/color-picker.png" width="85%" alt="Color Picker Interface">
</p>

<p align="center">
  <img src="./screenshots/color-picker-interaction.gif" width="85%" alt="Color Picker in Action">
</p>

## 🚀 Features

- **HSV Color Selection:** Interactive saturation and brightness selection.
- **Hue Control:** Full 360° color spectrum.
- **Alpha Control:** Adjust color opacity with a transparency checkerboard.
- **Live Preview:** Instantly see the selected color.
- **RGBA Conversion:** Custom-built HSVA to RGBA conversion function.
- **Persistent Colors:** Save and restore the selected color using LocalStorage.
- **Smooth Interactions:** Pointer-based dragging and responsive UI updates.

## 🛠️ Tech Stack

| Technology         | Purpose                          |
| ------------------ | -------------------------------- |
| HTML5              | Semantic structure               |
| SCSS               | Styling, gradients and UI design |
| Vanilla JavaScript | Color logic and DOM interactions |
| CSS Grid           | Color picker layout              |
| LocalStorage       | Color persistence                |

## 🧩 How It Works

### 1. CSS Grid Layout

The interface uses CSS Grid to organize the color picker into three columns and two rows.

```scss
grid-template-columns: 500px 50px 50px;
grid-template-rows: 30px 300px;

grid-template-areas:
  "output alpha hue"
  "color alpha hue";
```

This creates four functional areas:

- Color preview
- Saturation and brightness area
- Alpha slider
- Hue slider

### 2. HSV Color Model

The picker uses the HSVA color model to manage color selection.

| Property   | Range      | Function                 |
| ---------- | ---------- | ------------------------ |
| Hue        | 0° to 360° | Selects the base color   |
| Saturation | 0% to 100% | Controls color intensity |
| Value      | 0% to 100% | Controls brightness      |
| Alpha      | 0 to 1     | Controls transparency    |

### 3. Interactive Color Selection

The color selection area uses two CSS gradients layered over the selected hue.

- Horizontal gradient controls saturation.
- Vertical gradient controls brightness.
- Hue slider updates the base color.
- Alpha slider controls transparency.

Pointer events track user interaction and calculate coordinates relative to their respective containers.

### 4. Self-Implemented Color Conversion

One of the core parts of this project is the custom HSVA to RGBA conversion algorithm.

Instead of depending on external color libraries, the conversion is implemented using JavaScript and the HSV color conversion formula.

```js
hsvaToRgba(h, s, v, a);
```

The resulting RGBA value is used directly in CSS.

### 5. Real-Time UI Synchronization

All color properties are maintained in a single JavaScript object.

Whenever the user changes Hue, Saturation, Value or Alpha:

1. Update the color state.
2. Convert HSVA into RGBA.
3. Update the color preview.
4. Update the gradient backgrounds.
5. Synchronize the selection indicators.
6. Save the latest color in LocalStorage.

This keeps the entire interface synchronized with the selected color.

## 📁 Project Structure

```text
Color-Picker/
│
├── index.html
├── style.scss
├── style.css
├── script.js
├── transparent-checkboard.png
│
└── screenshots/
    ├── color-picker.png
    └── color-picker-interaction.gif
```

## 🧠 What I Learned

- Understanding and implementing the HSV color model.
- Converting HSVA values into CSS-compatible RGBA.
- Working with CSS gradients and layered backgrounds.
- Building interactive controls using Pointer Events.
- Calculating mouse coordinates relative to DOM elements.
- Managing application state without frameworks.
- Synchronizing multiple UI elements through JavaScript.
- Persisting application state with LocalStorage.
- Structuring and styling interfaces using SCSS and CSS Grid.

## ⚙️ Run Locally

1. Clone this repository.

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project folder.

```bash
cd Color-Picker
```

3. Open `index.html` using Live Server or your browser.

No additional dependencies required.

---

<p align="center">
  <b>Built with curiosity, logic and Vanilla JavaScript.</b>
  <br>
  <sub>A small project exploring the fundamentals of color science and interactive UI development.</sub>
</p>
