// Creating an Array and Initializing with Values
let b = [10, 20, 30];
console.log(b);

// Creating and Initializing an array with values using "New" keyword constructor
let a = new Array(10, 20, 30);
console.log(a);

// Creating an Array and Initializing with Values
let x = ["HTML", "CSS", "JS"];

// Accessing Array Elements
console.log(x[0]);
console.log(x[1]);

// Accessing First Array Elements
let fst = x[0];
console.log("First Item: ", fst);

// Accessing Last Array Elements
let lst = x[x.length - 1];
console.log("First Item: ", lst);

//Modifying the Array Elements
x[1]= "Bootstrap";
console.log(x); // in o/p CSS should change into Bootstrap;

// Add Element to the end of Array
x.push("Node.js");

// Add Element to the beginning
x.unshift("Web Development");

console.log(x);