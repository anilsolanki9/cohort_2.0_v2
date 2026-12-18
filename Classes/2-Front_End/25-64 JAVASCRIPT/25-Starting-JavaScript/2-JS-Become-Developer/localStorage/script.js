// localStorage
// store krna, .setItem(name, value)
// data fetch krna, .getItem(name)
// data remove krna, .removeItem(name)
// update krna .setItem(name, value)

//-------------------------------------------------

// localStorage.setItem("name", "value");
// console.log(localStorage); //=> Storage {name: 'value', length: 1}

// let val = localStorage.getItem("name");
// console.log(val); //=> value

// localStorage.removeItem("name");

// localStorage.setItem("name", "Anil"); // localStorage = Storage {name: 'Anil', length: 1}

// localStorage.clear(); //=> Completely empty the localStorage

//-------------------------------------------------
// We can only save string in localStorage
// localStorage.setItem("friends", ["Mahesh", "Suresh", "Prakash"]);
//=> Storage {friends: 'Mahesh,Suresh,Prakash', length: 1}

// localStorage.setItem("friends", { one: "Mahesh", two: "Suresh", three: "Prakash" });
//=> Storage {friends: '[object Object]', length: 1}

// localStorage.clear();

// Then how to store arrays and objects in localStorage??
// make string of array or object

// localStorage.setItem("friends", JSON.stringify(["Mahesh", "Suresh", "Prakash"]));
//=> Storage {friends: '["Mahesh","Suresh","Prakash"]', length: 1}

// console.log(JSON.parse(localStorage.getItem("friends"))); //=> ['Mahesh', 'Suresh', 'Prakash']

//---

// localStorage.setItem("friends", JSON.stringify({ one: "Mahesh", two: "Suresh", three: "Prakash" }));
//=> Storage {friends: '{"one":"Mahesh","two":"Suresh","three":"Prakash"}', length: 1}

// console.log(JSON.parse(localStorage.getItem("friends"))); //=> {one: 'Mahesh', two: 'Suresh', three: 'Prakash'}

//-------------------------------------------------

// sessionStorage => temp auth data
// sessionStorage.setItem("name", "Anil");

// same working .getItem(), .setItem(), .removeItem()
// sessionStorage.clear();

//-------------------------------------------------

// cookies
// Browser me small and frequently accessed (needed) data store krne ke liye
// almost 4KB storage. Whereas localStorage and sessionStorage can store around 4MB data
// cookieas me jo bhi data store kroge, woh data page reload hone pe automatically server pe jaega.
// Page reload => Domain url ko vapis se access kiya jata hai, means us server se vapis data mangaya jaata hai.

// document.cookie = "name=Anil Solanki";
