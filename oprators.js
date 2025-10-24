// JavaScript Arithmetic Operators
const sum = 5 + 3; // Addition
const diff = 10 - 2; // Subtraction
const p = 4 * 2; // Multiplication
const q = 8 / 2; // Division
console.log(sum, diff, p, q);

//JavaScript Assignment Operators
//Assignment operators are used to assign values to variables.
// 1.  ""="" assigns a value to a variable.
// 2. "+="" adds and assigns the result to the variable.
// 3. "*=" multiplies and assigns the result to the variable.

let n = 10;
n += 5;
n *= 5;
console.log(n);

//3. JavaScript Comparison Operators
// Comparison operators compare two values and return a boolean (true or false). They are useful for making decisions in conditional statements.
// checks if the left value is greater than the right.
// ""===" checks for strict equality (both type and value).
// Other operators include <, <=, >=, and !==.

console.log(10 > 5);
console.log(10 === "10"); // if you put anything inside the "" either number or special character it will become "String"

// 4.JavaScript Logical Operators
// Logical operators are mainly used to perform the logical operations that determine the equality or difference between the values.
// "&&"" returns true if both operands are true.
// "||"" returns true if at least one operand is true.

const a = true, b = false;
console.log(a && b); // Logical AND
console.log(a || b); // Logical OR

// 5. JavaScript Bitwise Operators
// "&"" performs a bitwise AND.
// "|"" performs a bitwise OR.
//  "^"" performs a bitwise XOR.
// "~"" performs a bitwise NOT.
const res = 5 && 1; // Bitwise AND
const x = 5 | 1; // Bitwise OR
const y = 5 ^ 1; // Bitwise XOR
const c = ~ 5; // Bitwise NOT
console.log(res, x, y, c);

// 6. JavaScript Ternary Operator
const age = 9;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);