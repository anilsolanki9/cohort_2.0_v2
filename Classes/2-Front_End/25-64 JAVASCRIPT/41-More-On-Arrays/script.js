// Values of this
//-------------------------------------------------
// console.log(this); // window
//-------------------------------------------------
// function abc() {
//   console.log(this);
// }
// abc(); // window
//-------------------------------------------------
// let obj = {
//   name: "Anil",
//   fnc: function () {
//     console.log(this); // {name: 'Anil', fnc: ƒ}

//     // Recomended
//     let fnc1 = () => {
//       console.log(this); // {name: 'Anil', fnc: ƒ}
//     };
//     fnc1();

//     // Not recomended
//     function fnc2() {
//       console.log(this);
//     }
//     fnc2(); // Window
//   },

//   // Not recomended
//   fnc2: () => {
//     console.log(this); // Window {}

//     let fnc3 = () => {
//       console.log(this); // Window
//     };
//     fnc3();

//     // Not recomended
//     function fnc4() {
//       console.log(this);
//     }
//     fnc4(); // Window
//   },
// };
// obj.fnc();
// obj.fnc2();

// Arrow function  `this` ki value apne parent se leta hai. here arrow fucntion ka parent hai obj, and obj global me likha hai so this ki value `window` ho gayi
// Inside object always create function declaration function, and inside them always create arrow function so that this remains in hold.

// gloal => window
// global function => window
// Object ke andr `function (){}` => object
// Oject ke andr `function (){}` ke andr `function (){}` => window
// Oject ke andr `function (){}` ke andr `()=>{}` => object

// Object ke andr `()=>{}` => window
// Oject ke andr `()=>{}` ke andr `function (){}` => window
// Oject ke andr `()=>{}` ke andr `()=>{}` => window

//-------------------------------------------------

// Object.freeze() v/s Object.seal()
// freeze(): completely locks the object cannot add, delete, or modify properties.
// seal(): cannot add or delete properties, but existing values can be updated.
