// 1.  For-each Loop
// for showing iterating in the array
// Creating an Array and Initializing with Values
let a = ["HTML", "CSS", "JS","IT", "Array","Values"];
// Iterating through for loop
for (let i = 0; i < a.length; i++) {
    console.log(a[i])
}
console.log("------------------------------------------------")
// map method
let x = [4, 9, 16, 25];
let sub = x.map(geeks);

function geeks() {
    return x.map(Math.sqrt);
}
console.log(sub);
console.log("------------------------------------------------")
// JavaScript Array filter() method
//explaination
//The filter() method is used to create a new array (a2) that contains all elements of the original array that satisfy the condition (num > 1).
//The filter() method does not modify the original array. It returns a new array, leaving the original one unchanged.
let a1 = [1, 2, 3, 4, 5]
let a2 = a1.filter((num) => num > 1)
let a3 = a1.filter((num)=> num >2)
console.log(a2)
console.log(a3)
console.log("------------------------------------------------")
// JavaScript Array some() Method
// it will provide output in true or false
const method1 = [1, 2, 3, 4, 5];
let res = method1.some((val) => val > 4);
let res1= method1.some((val) => val> 5)
console.log(res);
console.log(res1);
// array.push--- to add element to the array
let add = [10, 20, 30, 40, 50];
add.push(60);
add.push(70, 80, 90);
console.log(add);
console.log("------------------------------------------------------")
// 11. JavaScript Array.splice() Method
// The splice() method is used to Insert and Remove elements in between the Array.
let ins = [20, 30, 40, 50];
// remove array elements
ins.splice(1, 2); // it will remove from array1 and array2
//insert array Elements
ins.splice(1, 0, 3, 4, 5); //it will insert from array1 
console.log(ins);