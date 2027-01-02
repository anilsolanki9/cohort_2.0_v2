// Section 1
// 1. Create a user object that stores name and email and has a login method which prints “User logged in”. 2. Imagine you now have 5 users.

// let user = {
//   name: "Anil",
//   email: "anil@gmail.com",
//   login: function () {
//     console.log("User logged in");
//   },
// };
// user.login(); // User logged in

//-------------------------------------------------

// 2. First, think how you would manage them without using a class. Then convert the same logic using a class and observe how the code becomes cleaner. Write code for both approaches.

// But agar aise 5 users bnane pd jaye toh, bhai lanka lag jaegi apni, bar bar user bnane me kyuki user object define krna pdega bar bar , so use a class bro

// class User {
//   constructor(name, email) {
//     this.name = name;
//     this.email = email;
//   }

//   login() {
//     console.log("User logged in");
//   }
// }

// let user1 = new User("Anil Solanki", "anil@gmail.com");
// let user2 = new User("Mahesh Parmar", "mahesh.p@gmail.com");
// let user3 = new User("suresh Modi", "sureshm@gmail.com");
// let user4 = new User("Rakesh gehlot", "rakesh1g@gmail.com");
// let user5 = new User("prakash makvana", "prakash@gmail.com");
// console.log(user1, user2, user3, user4, user4);

//-------------------------------------------------

// 3. Create a product object that stores name and price and has a method which returns the final price after discount.

// let product = {
//   name: "ParleyG",
//   price: 50,
//   discountedPrice: function (dis) {
//     return (this.price * ((100 - dis) / 100)).toFixed(2);
//   },
// };
// console.log(product.discountedPrice(20)); // 40.00

//-------------------------------------------------
//-------------------------------------------------

// SECTION 2: Classes and Objects
// 4. Create a Car class with the following:
// brand
// speed
// a drive method that prints the car brand and speed

// class Car {
//   constructor(brand, speed) {
//     this.brand = brand;
//     this.speed = speed;
//   }

//   drive() {
//     console.log(`Brand:${this.brand}, Speed:${this.speed}`);
//   }
// }
// let hundai = new Car("hundai", 200);
// hundai.drive();
//-------------------------------------------------
// 5. Create two different car objects from the same class and verify that their data is different.
// class Car {
//   constructor(brand, speed) {
//     this.brand = brand;
//     this.speed = speed;
//   }

//   drive() {
//     console.log(`Brand:${this.brand}, Speed:${this.speed}`);
//   }
// }
// let suzuki = new Car("maruti", 180);
// let i20 = new Car("hundai", 200);

//-------------------------------------------------

// 6. Answer this in your own words:
// If classes did not exist, how would you write this logic and what problems might occur when the project becomes large?
// WHen classes are not existing, then we have to create all the objects by writting them all manually, that is not reusable coding, or maintainable.

//-------------------------------------------------

// SECTION 3: Constructor and this keyword
// 7. Create a Student class whose constructor accepts name and roll number.
// Add a method introduce that prints both values.
// class Student {
//   constructor(name, rollNumber) {
//     this.name = name;
//     this.rollNumber = rollNumber;
//   }

//   introduce() {
//     console.log(this.name, this.rollNumber);
//   }
// }
// let st1 = new Student("Harsh", 1526);
// st1.introduce()

//-------------------------------------------------
// 8. Inside the constructor, set values using this.
// Then try removing this and notice what error occurs and why.
// class Student {
//   constructor(name, rollNumber) {
//     name = name;
//     rollNumber = rollNumber;
//   }

//   introduce() {
//     console.log(this.name, this.rollNumber);
//   }
// }
// let st1 = new Student("Harsh", 1526);
// st1.introduce(); // undefined undefined

//-------------------------------------------------
// 9. Create an object with two methods:
// One method using a normal function
// One method using an arrow function

// Inside both, print this and observe the difference.
// The goal is to clearly understand how this works and when it changes.

// let obj = {
//   fnc1 : function(){
//     console.log(this);
//   },
//   fnc2: ()=>{
//     console.log(this);
//   }
// }
// obj.fnc1() // object
// obj.fnc2() // window

//-------------------------------------------------

// SECTION 4: Constructor Functions and Prototypes
// 10. Create a User constructor function (do not use class syntax).

// es6 se pahle constructor ese banta tha
// function Animal() {
//   this.name = "Horse";
// }
// let an1 = new Animal();
//-------------------------------------------------

// 11. Add a login method in two ways:
// First, inside the constructor
// Then, move the method to the prototype

// function Animal() {
//   this.name = "Horse";
//   // ye instance me add hoga alg se
//   this.login = function () {
//     console.log("Login");
//   };
// }
// // ye instance ke prototype me add hoga
// Animal.prototype.sayName = function () {
//   console.log(this.name);
// };
// let an1 = new Animal();

//-------------------------------------------------

// 12. Create two User objects and compare their login methods using equality.
// Explain why the result is true or false.

// function User(val) {
//   this.name = val;
//   // ye instance me add hoga alg se
//   this.login = function () {
//     console.log("Login");
//   };
// }
// // ye instance ke prototype me add hoga
// User.prototype.sayName = function () {
//   console.log(this.name);
// };
// let user1 = new User("Anil");
// let user2 = new User("Aman");
// console.log(user1.login === user2.login); // false
// console.log(user1.sayName === user2.sayName); // true

// The purpose here is to understand how prototypes help share behavior efficiently.

//-------------------------------------------------

// SECTION 5: call, apply, bind
// 13. Create a function that prints this.name.
// function sayName(a, b, c, d) {
//   console.log(this.name);
// }

// 14. Create an object that contains a name property.
// let obj = {
//   name: "Anil Solanki",
// };

// Use call to run the function using the object
// sayName.call(obj, 1, 2, 3, 4); // Anil Solanki

// Use apply to run the function using the object
// sayName.apply(obj, [1, 2, 3, 4]); // Anil Solanki

// Use bind to create a new function and then call it
// let fnc = sayName.bind(obj, 1, 2, 3, 4);
// fnc(); // Anil Solanki

// 15. Borrow a method from one object and run it for another object using call.
// let obj1 = {
//   nm: "Anil Solanki",
//   sayName: function () {
//     console.log(this.nm);
//   },
// };
// let obj2 = {
//   nm: "Suresh Kumar",
//   sayName: function () {
//     console.log(this.nm);
//   },
// };

// obj2.sayName.call(obj1); // Anil Solanki

// The goal is to understand how this can be manually controlled.
