// Small code have no problem
// Big code me OOPs use kro, modular, mantainable code use kro,
// Scalable ho, easy to read, easy to manage ho
// OOP conecpts are used.
// Code ko class functions and objects me tod dena

//-------------------------------------------------

// Object
// let obj = {
//   nm: "Anil solanki",
//   age: 23,
//   email: "shshs@hs.com",
//   adress: "shsysh, shsyd 2727256 India",
// };

//-------------------------------------------------

// Class
// class Bottle {
//   constructor(color, material, price) {
//     this.price = price;
//     this.material = material;
//     this.color = color;
//   }
//   fill() {}
//   drink() {}
// }
// let bottle = new Bottle("Blue", "Plastic", 15);
// let bottle2 = new Bottle("Gold", "Plastic", 10);

//-------------------------------------------------

// Prototypes => Shared memory among all instances of that class.
// ek Class se jo bhi instances bnenge usme prototypes shared memory hoti hai.
// class body me defined functions prototypes me add ho jate hai.
// constructor body me bne function shared nahi hote.

//-------------------------------------------------

// class Sketch {
//   constructor() {
//     this.character = "doremon";
//     this.color = "blue";
//     this.someFnc = function () {}; // object me add hoga
//   }
//   speak() {} // prototype me add hoga
// }
// Sketch.prototype.walk = function () {}; // prototype me add hoga

// let sketch = new Sketch();

//-------------------------------------------------

// this keyword => A special keyword, whose value is not decided when writing but decided when executing with respect to that context
// Math.PI => 3.14
// this value is changed accoring to context
// console.log(this); // Window { }
//-------------------------------------------------
// function abcd() {
//   console.log(this); // Window { }
// }
// abcd();
//-------------------------------------------------
// let abcd2 = function () {
//   console.log(this); // Window { }
// };
// abcd2();
//-------------------------------------------------
// let abcd3 = () => {
//   console.log(this); // Window { }
// };
// abcd3();
//-------------------------------------------------
// let obj = {
//   name: "Anil S",

//   fnc: function () {
//     console.log(this); // obj {name: 'Anil S', fnc: ƒ}

//     function xyz() {
//       console.log(this); // Window { }
//     }
//     xyz();

//     let xyz2 = () => {
//       console.log(this); // obj {name: 'Anil S', fnc: ƒ}
//     };
//     xyz2();
//   },

//   fnc2: () => {
//     console.log(this); // Window { }

//     function xyz() {
//       console.log(this); // Window { }
//     }
//     xyz();

//     let xyz2 = () => {
//       console.log(this); // Window { }
//     };
//     xyz2();
//   },
// };
// obj.fnc();
// obj.fnc2();

// function keyword se bna function `this` ki value khud ki leta hai
// ( )=>{ } arrow function vala function `this` ki value apne parent se leta hai.

/**
 * Constructor ke andr this ki value new blank object
 * global me this ki valye Window
 * function ke andr this ki value Window
 * object ke andr es5 method me this ki value object
 * object ke andr es6 method ke andr this ki valye Window
 * object ke andr es6 ke andr es6 ya es5 function this ki value Window
 * object ke and es5 ke andr es5 function me this ki value Window
 * Object ke andr es5 function ke andr es6 function me this ki value Object
 */

//-------------------------------------------------
// Call, apply, bind,
// kisi function ke call me `this` ki value explicietly change krne ke liye,

// ek function me this ki value normally Window hoti hai.
// If we want it to not be Window, but be any other Object, then we can use call, apply, bind

// let obj = {
//   nm: "Anil S",
//   age: 23,
// };

// function abc(a, b, c, d) {
//   console.log(this);
//   console.log(a, b, c, d);
// }

// abc(); // Window { }

// Argument passed normally
// abc.call(obj, 1, 2, 3, 4);
// {nm: 'Anil S', age: 23}
// 1 2 3 4

// Argument passed as array
// abc.apply(obj, [1, 2, 3, 4]);
// {nm: 'Anil S', age: 23}
// 1 2 3 4

// Bind ek new function return krta hai..
// let newAbc = abc.bind(obj, 1, 2, 3, 4);
// newAbc();
// {nm: 'Anil S', age: 23}
// 1 2 3 4

//-------------------------------------------------
