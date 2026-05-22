// Global Scope
var studentName = "Mehak";
let studentAge = 17;
const qualification = "Pre-Engineering";
console.log(studentName);
console.log(studentAge);
console.log(qualification);
// OUTPUT
// Ali
// 20
// Karachi
// ================================
// Function Scope
function studentInfo() {
    var studentName = "Mehak";
    let studentAge = 17;
    const qualification = "Pre-Engineering";
    console.log(studentName);
    console.log(studentAge);
    console.log(qualification);
}
studentInfo();
console.log(studentName);
console.log(studentAge);
console.log(qualification);
// OUTPUT
// ReferenceError: a is not defined
// =========================================
// Block Scope
if (true) {
    var studentName = "Mehak";
    let studentAge = 17;
    const qualification = "Pre-Engineering";

    console.log(studentName);
    console.log(studentAge);
    console.log(qualification);
}
console.log(studentName);
console.log(studentAge);
console.log(qualification);
// OUTPUT
// 10
// ReferenceError: b is not defined
// ======================================
// Hoisting with var
console.log(studentName); 
var studentName = "Mehak";
// OUTPUT
// undefined
// Hoisting with let
console.log(studentAge); 
let studentAge = 17;
// OUTPUT
// ReferenceError: Cannot access 'a' before initialization
// Hoisting with const
console.log(qualification);
const qualification = "Pre-Engineering";
// OUTPUT
// ReferenceError: Cannot access 'a' before initialization
// var re-declaration
var name = "Mehak";
var name = "Ali";
console.log(name); 
// OUTPUT
// Ali
let age = 17;
let age = 25;
console.log(age);
// OUTPUT
// SyntaxError: Identifier 'age' has already been declared
const city = "Karachi";
const city = "Lahore";
console.log(city);
// OUTPUT
// SyntaxError: Identifier 'city' has already been declared
// =======================================
// Re-assignment with var
var number = 10;
number = 20;
console.log(number);
// 20
let age = 18;
age = 21;
console.log(age);
// 21
const city = "Karachi";
city = "Lahore";
console.log(city);
// TypeError: Assignment to constant variable
// ==================================================
// Temporal Dead Zone with let
{
    console.log(a);
    let a = 10;
}
// ReferenceError: Cannot access 'a' before initialization
{
    console.log(b);
    const b = 20;
}
// ReferenceError: Cannot access 'b' before initialization
// ==========================================================
// Good use case for var
function test() {
    var message = "Hello";
    if (true) {
        var message = "Hi";
    }
    console.log(message);
}
test();
// OUTPUT
// Hi
let count = 1;
count = 2;
console.log(count);
// OUTPUT
// 2
const pi = 3.14;
console.log(pi);
// OUTPUT
// 3.14
// String Interpolation
let firstName = "Ali";
let lastName = "Khan";
let fullName = `${firstName} ${lastName}`;
console.log(fullName);
// OUTPUT
// Ali Khan
// ==============================================
// Multi-line String using template literal
let address = `House # 25
Street # 4
Gulshan-e-Iqbal
Karachi`;
console.log(address);
// OUTPUT
// House # 25
// Street # 4
// Gulshan-e-Iqbal
// Karachi
// ===============================
// Simple Expressions in Template Literal
let num1 = 10;
let num2 = 5;
let result = `The sum of ${num1} and ${num2} is ${num1 + num2}`;
console.log(result);
// OUTPUT
// The sum of 10 and 5 is 15
// ==================================
// Function that returns product
function multiply(a, b) {
    return a * b;
}
let result = `The product of 6 and 4 is ${multiply(6, 4)}`;
console.log(result);
// OUTPUT
// The product of 6 and 4 is 24
// ========================================
// Tag function
function myTag(strings) {
    console.log(strings);
}
myTag`Hello world, this is a tagged template`;
// OUTPUT
// [ 'Hello world, this is a tagged template' ]
// ==============================================
// Conditional Logic with Template Literal
let hour = 10;
let message = `${hour < 12 ? "Good Morning" : "Good Afternoon"}, the current hour is ${hour}`;
console.log(message);
// OUTPUT
// Good Morning, the current hour is 10
// ===================================================
// Array of items
let shoppingList = ["Milk", "Bread", "Eggs", "Butter"];
let htmlList = `
<ul>
    ${shoppingList.map(item => `<li>${item}</li>`).join("")}
</ul>
`;
console.log(htmlList);
// ======================================
// Escaping Backticks in Template Literal
let text = `This is a backtick character: \``;
console.log(text);
// Output:
// This is a backtick character: `
let table = `
<table border="1">
  <tr>
    ${`
      <td>${1}</td>
      <td>${2}</td>
    `}
  </tr>
</table>
`;

console.log(table);
// ==========================
// Nested Template Literals
let table = `
<table border="1">
  <tr>
    ${`
      <td>${1}</td>
      <td>${2}</td>
    `}
  </tr>
</table>
`;

console.log(table);
// ===============
// Simple Condition
let age = 18;
let canVote = age >= 18 ? "Yes" : "No";

console.log(canVote);
// Even or Odd
let number = 7;
let evenOrOdd = number % 2 === 0 ? "Even" : "Odd";

console.log(evenOrOdd);
// ==============================
// Grade Evaluation
let score = 85;

let grade =
  score >= 90 ? "A" :
  score >= 80 ? "B" :
  score >= 70 ? "C" :
  score >= 60 ? "D" : "F";

console.log(grade);
// =========================
// Login Status
let isLoggedIn = true;

let statusMessage = isLoggedIn ? "Welcome back!" : "Please log in";

console.log(statusMessage);
// ==============================
// Discount Eligibility
let isMember = true;
let purchaseAmount = 150;

let discount = (isMember && purchaseAmount > 100)
  ? purchaseAmount * 0.10
  : 0;

console.log(discount);
// ====================
// Greeting Function
function greet(name) {
  return name ? `Hello, ${name}!` : "Hello, guest!";
}

console.log(greet("Ali"));
console.log(greet(""));
// ============================
