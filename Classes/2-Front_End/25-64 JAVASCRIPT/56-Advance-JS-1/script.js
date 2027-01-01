// Object Oriented
// When some entity have multiple named properties, then we create it as a function

// When code is smaller then its fine to work jese bhi, but jab kam bda ho to kam ache se krna pdta hai.
// jab bhi bda software bnta hai, to spagathy code nahi likhte.
// code modular hota hai. Alag features ki alag files hoti hai.
// Taki debugging and maintaince easy ho.

//-------------------------------------------------

// Object Oriented Code => Objects, Classes, Functions
// Modular => Different Files for diff features
// Scaleble => Many many users can work
// Manageble

//-------------------------------------------------

// Creating Object
// let obj = {
//   nm: "Anil",
//   age: 23,
// };

// let obj2 = {
//   nm: "Anil",
//   age: 23,
// };

//-------------------------------------------------

// Classes => Blueprint to create Objects . Sacha to create a perfume bottle
// class Remote {
//   constructor(product, price, color) {
//     this.product = product;
//     this.price = price;
//     this.color = color;
//   }

//   powerOn() {
//     console.log("The machine is on now.");
//   }

//   powerOff() {
//     console.log("The machine is off now.");
//   }
// }

// let remote1 = new Remote("Daikan", 12300, "white");
// console.log(remote1);
// let remote2 = new Remote("Lenovo", 19000, "black");

//-------------------------------------------------

//
// class BuiscuitMaker {
// first thing always constructor in class
// whenever constructor runs the value of this is a new object
//   constructor() {
//     this.name = "ParleyG";
//     this.price = 5;
//   }
// }

// let bis1 = new BuiscuitMaker(); // `new` means a black object
// console.log(bis1);
// Using this whenever we run new BuiscuitMaker(), it gives the same looking object,

// let bis2 = new BuiscuitMaker();

//-------------------------------------------------

// class Book {
//   constructor() {
//     this.name = "science";
//     this.price = 1200;
//     this.author = "Harsh";
//     this.color = "Red";
//   }

//   pannaPalto() {}
//   bookmarkLagaao() {}
//   padhlo() {}
// }

// class User {
//   constructor() {
//     this.username = "anil";
//     this.age = 27;
//     this.email = "ahsdhdh@hshs.com";
//   }

//   khaanaKhao() {}
//   saansLo() {}
// }

// let book1 = new Book();
// console.log(book1);

//-------------------------------------------------
// Dynamic Object making using Class

// class Book {
//   constructor(name, price, author, color) {
//     this.name = name;
//     this.price = price;
//     this.author = author;
//     this.color = color;
//   }
//   pannaPalto() {}
//   bookmarkLagaao() {}
//   padhlo() {}
// }

// let book1 = new Book("Moral", 1200, "Harsh", "white");
// let book2 = new Book("Constitution", 200, "Independence Heroes", "Brown");
// console.log(book1);
// console.log(book2);

//-------------------------------------------------

// Class => Blueprint for Making Objects
// Object => Ek entiry ki multiple properties ko eksath store krne ke liye

//-------------------------------------------------

// constructor => Woh Function jo hmesha sbse pahle chalta hai jab class call hoti hai nya instance bnane ke liye.
// class instance => class se bne new objects

//-------------------------------------------------

// this => This ki value likhte waqt nahi chalte wqt decide hoti hai.
// constructor me this ki value new blank object hogi.

//-------------------------------------------------

// Prototypes => Shared Memory

// class Human {
//   constructor() {
//     this.name = "ahshhs";
//     this.age = 23;
//   }

// class ke andr hi methds defined hai, then object banne pe per instance khudka alag method hoga
//   saansLo() {
//     console.log("Sasns lo");
//   }
//   khanaKhaao() {
//     console.log("Khana khao");
//   }
// }
// Human.prototype.hulu = 12; // this is shared
// Human.prototype.marJaao = function () {
//   console.log("Margya");
// };

// let hmn1 = new Human();
// let hmn2 = new Human();

// console.log(hmn1);
// console.log(hmn2);
// Is trike se jb objects bnenge,

//-------------------------------------------------

// function Book(name, price, color) {
//   this.name = name;
//   this.price = price;
//   this.color = color;

//   this.getPrice = function () {
//     console.log(`Price: ${this.price}`);
//   };
// }

// Book.prototype.setPrice = function (newPrice) {
//   this.price = newPrice;
// };

// let book1 = new Book("Science", 1200, "blue");
// console.log(book1);

// class BookC {
//   constructor(name, price, color) {
//     this.name = name;
//     this.price = price;
//     this.color = color;

//     this.getPrice = function () {
//       console.log(`Price: ${this.price}`);
//     };
//   }

//   setPrice(newPrice) {
//     this.price = newPrice;
//   }
// }

// let book2 = new BookC("Physics", 1500, "red");
// console.log(book2);

//-------------------------------------------------

// Prototype => Shared Memory
// constructor me method define kroge to sabko apni copy milegi,
// class body ya class body ke outside .prototype se banaoge toh fir wo method prototype me add hoa means shared storage of all instances me and common hoga sabhi me.
