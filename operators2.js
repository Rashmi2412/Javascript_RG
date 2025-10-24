//7. JavaScript Comma Operator
// Comma Operator (,) mainly evaluates its operands from left to right sequentially
//  and returns the value of the rightmost operand. 
let n1, n2
const res = (n1 = 1, n2 = 2, n1 + n2);
console.log(res);
// in this if i use "let" so i can provide the value later with the comma operator
// but in case of constant i need provide value first after that can be worked
const a=10,b=20,c=60
const x= (a,c,b);
console.log(x);

// 8. JavaScript Unary Operators
// Unary operators operate on a single operand (e.g., increment, decrement).
// "++"" increments the value by 1.
// "--"" decrements the value by 1.

let z = 5;
// in this when pre-increment is present than base value will increase by 1 and print the value
// but in the case of post if prints the increased value after that it will decreased
console.log(++z); // Pre-increment 5 will become 6 and it prints
console.log(z--); // Post-decrement 6 will prints first after that it will decrease to 5

// 9. JavaScript Relational Operators
// JavaScript Relational operators are used to compare its operands 
// and determine the relationship between them. 
// They return a Boolean value (true or false) based on the comparison result
const obj = { length: 10 };
console.log("length" in obj);
console.log([] instanceof Array);

let s1 = "Geeks";
let s2 = "forGeeks";

s1 += s2; 
console.log(s1);
