console.log("----------------1. Arithmetic Operators----------------------------");

let a = 10, b = 5;
console.log(a + b);  // 15
console.log(a - b);  // 5
console.log(a * b);  // 50
console.log(a / b);  // 2
console.log(a % b);  // 0
console.log(a ** b); // 100000


var x = 5;
var y = 10;
var z = 15;
var sum1 = (x + y + 100 ) - (z * 2 / 2) + (10 * 2 - 5 / 5) ;
var sum2 = (x + y + z - 5 * 2 / 2)  + (10 * 2 - 5 / 5) ;
console.log("Sum1:", sum1); // Output: Sum1: 115
console.log("Sum2:", sum2); // Output: Sum2: 30

var num1 = 50;
var num2 = 20;
var num3 = num1 % num2;
console.log("Num3:", num3); // Output: Num3: 10


console.log("----------------2. Assignment Operators----------------------------");

var x = 10;
x += 5; // x = x + 5; // x = 15
x -= 3; // x = x - 3; // x = 12
x *= 2; // x = x * 2; // x = 24
x /= 6; // x = x / 6; // x = 4
x %= 3; // x = x % 3; // x = 1
console.log("X:", x); // Output: X: 1

console.log("----------------3. Comparison Operators----------------------------");

console.log(5 == '5');   // true (value is same)
console.log(5 === '5');  // false (type is different)
console.log(10 > 5);     // true
console.log(10 < 5);     // false
console.log(10 !== 10);  // false


console.log("----------------4. String Operators----------------------------");

let str1 = "44";
let str2 = "54";
let str3 = "this is JS";
let str4 = str1 + " " + str2 + " " + str3;
console.log("Str3:", str4); // Output: Str3: 44 54 this is JS


console.log("----------------5. Logical Operators----------------------------");

console.log(true && false);  // false
console.log(false || true);  // true
console.log(!true);          // false
    


console.log("----------------6. Ternary Operator----------------------------");
// syntax : (condition) ? expressionIfTrue : expressionIfFalse;


let age = 38;
let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); // Output: Yes, you can vote.

let edu = "Graduate";
let canApply = (edu === "post-Graduate") ? "You are eligible to apply." : "You are not eligible to apply.";
console.log(canApply); // Output: You are not eligible to apply.


console.log("----------------7. Type Operators----------------------------");

let num = 42;   
console.log(typeof num); // Output: number
console.log(typeof "Hello"); // Output: string
console.log(typeof edu); // Output: string
console.log(typeof true); // Output: boolean
console.log(typeof undefined); // Output: undefined
console.log(typeof null); // Output: object (this is a known quirk in JavaScript)