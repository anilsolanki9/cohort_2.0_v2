// SECTION 1: OOPS Thinking with Objects
// 	1.	Create an object called laptop that contains brand, price, and a start method that prints “Laptop started”.
// let laptop = {
//   brand: "Lenovo",
//   price: 120000,
//   start: function () {
//     console.log("Laptop started.");
//   },
// };
// laptop.start();

//-------------------------------------------------

// 	2.	Add one more method to the same object that increases the price by 10 percent.
// let laptop = {
//   brand: "Lenovo",
//   price: 120000,
//   start: function () {
//     console.log("Laptop started.");
//   },
//   hikePrice: function (percent) {
//     this.price = (this.price * (1 + percent / 100)).toFixed(2);
//     console.log(this.price);
//   },
// };
// laptop.start();
// laptop.hikePrice(10)

//-------------------------------------------------

// 	3.	Now imagine you need 10 laptops with same structure but different data.
// Write down (in words or code) what problems you will face if you keep using plain objects.
// Hmari lanka lag jaegi ese objects bnane me, so bettr hai ki hum yaha pe class ka use kre objects create krne ke liye, because it gives a bluprint, and that is easier to manage for us.

//-------------------------------------------------

// SECTION 2: Classes and Objects (Reinforcement)
// 	4.	Create a class named Employee that stores:
// name
// salary

// Add a method showDetails that prints name and salary.

// class Employee {
//   constructor(name, salary) {
//     this.name = name;
//     this.salary = salary;
//   }

//   showDetils() {
//     console.log(this.name, this.salary);
//   }
// }

// let emp1 = new Employee("Suresh", 9000000);
// emp1.showDetils()

//-------------------------------------------------

// 	5.	Create three employee objects from the same class and verify that modifying one employee does not affect the others.

// class Employee {
//   constructor(name, salary) {
//     this.name = name;
//     this.salary = salary;
//   }

//   showDetils() {
//     console.log(this.name, this.salary);
//   }
// }

// let emp1 = new Employee("Suresh", 9000000);
// emp1.name = "Suresh K";
// console.log(emp1);
// let emp2 = new Employee("Mahesh", 500000);
// console.log(emp2);
// let emp3 = new Employee("Lokesh", 80000);

//-------------------------------------------------

// 	6.	Explain in your own words:
// Why is class considered a better option than writing similar objects again and again?

// Because it makes code less longer, not repetitive, easier to manage, and a better practice in coding.

//-------------------------------------------------

// SECTION 3: Constructor and Initialization
// 	7.	Create a class named BankAccount.
// Its constructor should accept accountHolderName and balance.
// 	8.	Inside the constructor, store both values using this.
// 	9.	Add a method deposit(amount) that increases the balance.
// 	10.	Create two bank accounts and deposit money into only one.

// class BankAccount {
//   constructor(accountHolderName, balance) {
//     this.accountHolderName = accountHolderName;
//     this.balance = balance;
//   }

//   deposit(amount) {
//     this.balance += amount;
//   }
// }
// let acc1 = new BankAccount("Anil", 90000000);
// let acc2 = new BankAccount("Suresh", 100000);
// acc1.deposit(50000);
// console.log(acc1, acc2);

// Observe and explain why the second account is not affected.
// Because whenw e call method for one object,then the value of its this is that object itself and not any other object.

//-------------------------------------------------

// SECTION 4: Understanding this (Very Important)
// 	11.	Create an object named profile with a property username and a method printName that logs this.username.
// 	12.	Call the method normally and observe the output.
// 	13.	Store the method in a separate variable and call it.
// Observe what happens to this and explain why.
// 	14.	Modify the code so that this works correctly again.

// let profile = {
//   username: "anilsolanki",
//   printName: function () {
//     console.log(this.username);
//   },
// };
// profile.printName();

// console.log(profile.printName);
// ƒ () {
//     console.log(this.username);
//   }

// Storing the method in a seperate variable,
// let method = profile.printName; // in global the value of this is Window{} and thus Window.username is undefined
// method(); // undefined

//-------------------------------------------------

// SECTION 5: Constructor Function and Prototype
// 	15.	Create a constructor function called Vehicle that accepts type and wheels.
// 	16.	Add a method describe inside the constructor and observe memory behavior when multiple objects are created.
// 	17.	Move the same method to Vehicle.prototype and repeat the test.
// 	18.	Explain why the prototype approach is preferred.
// Prototype approach is prefered because it creates methods inside shared memory.

// function Vehicle(type, wheels) {
//   this.type = type;
//   this.wheels = wheels;
//   this.describe = function () {
//     console.log(this.type, this.wheels);
//   };
// }
// Vehicle.prototype.run = function () {
//   console.log("Vehicle running");
// };

// let bike = new Vehicle("bike", 2);
// let texy = new Vehicle("texy", 3);

//-------------------------------------------------

// SECTION 6: call Method Practice
// 	19.	Create a function showBrand that prints this.brand.
// 	20.	Create two different objects with brand values.
// 	21.	Use call to execute showBrand for both objects.
// 	22.	Explain what problem call is solving here.
// a function get linked by a method, so value of this becomes that object.

// function showBrand() {
//   console.log(this.brand);
// }

// let obj1 = {
//   brand: "Tata",
// };

// let obj2 = {
//   brand: "Titan",
// };

// showBrand.call(obj1); // Tata
// showBrand.call(obj2); // Titan

//-------------------------------------------------

// SECTION 7: apply Method Practice
// 	23.	Create a function introduce that accepts two arguments: city and role, and prints name, city, and role using this.name.
// 	24.	Create an object with a name property.
// 	25.	Use apply to call introduce using the object and an array of arguments.
// 	26.	Explain in simple words how apply differs from call.

// function introduce(city, role) {
//   console.log("Name", this.name, "city", city, "role", role);
// }
// let obj = {
//   name: "Anil Solanki",
// };
// introduce.apply(obj, ["jodhpur", "developer"]);
// Name Anil Solanki city jodhpur role developer

//-------------------------------------------------

// SECTION 8: bind Method Practice
// 	27.	Create a function greet that prints “Hello” followed by this.name.
// 	28.	Bind this function to an object and store the returned function in a variable.
// 	29.	Call the bound function later and observe the output.
// 	30.	Explain why bind is useful when functions are executed later or inside callbacks.
// bind is usefull because it dont directly calls the function but returns a new function that can be called when callback is called

// function greet() {
//   console.log(`Hello ${this.name}!`);
// }
// let obj = {
//   name: "Anil Solanki",
// };
// let newGreet = greet.bind(obj);
// newGreet();
