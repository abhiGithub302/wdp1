<<<<<<< HEAD
## Unit 6 — JavaScript and Angular JS

### Table of Contents

- [6.1. Introduction to JavaScript](#61-introduction-to-javascript)
- [6.2. Features of JavaScript](#62-features-of-javascripts)
- [6.3. Variables in JavaScript](#63-variables-in-javascript)
  - [6.3.1. var Keyword](#631-var-keyword)
  - [6.3.2. let Keyword](#632-let-keyword)
  - [6.3.3. const Keyword](#633-const-keyword)
  - [6.3.4. Difference Between var, let and const](#634-difference-between-var-let-and-const)
- [6.4. Embedding JavaScript in an HTML Document](#64-embedding-javascript-in-an-html-document)
- [6.5. Data Types in JavaScript](#65-data-types-in-javascript)
  - [6.5.1. Primitive Data Types](#651-primitive-data-types)
- [6.6. typeof Operator](#66-typeof-operator)
- [6.7. Dynamic Typing](#67-dynamic-typing)
- [6.8. JavaScript Operators](#68-javascript-operators)
=======
# JavaScript Basics Notes
# Table of Contents

- [Introduction to JavaScript](#introduction-to-javascript)
- [Features of JavaScript](#features-of-javascripts)
- [Variables in JavaScript](#variables-in-javascript)
  - [var Keyword](#var-keyword)
  - [let Keyword](#let-keyword)
  - [const Keyword](#const-keyword)
  - [Difference Between var, let and const](#difference-between-var-let-and-const)
- [Data Types in JavaScript](#data-types-in-javascript)
  - [Primitive Data Types](#primitive-data-types)
  - [typeof Operator](#typeof-operator)
  - [Dynamic Typing](#dynamic-typing)
- [JavaScript Operators](#javascript-operators)
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2
  - [1. Arithmetic Operators](#1-arithmetic-operators)
  - [2. Assignment Operators](#2-assignment-operators)
  - [3. Comparison Operators](#3-comparison-operators)
  - [4. Logical Operators](#4-logical-operators)
  - [5. Increment and Decrement Operators](#5-increment-and-decrement-operators)
  - [6. Bitwise Operators](#6-bitwise-operators)
  - [7. Ternary Operator](#7-ternary-operator)
  - [8. Type Operators](#8-type-operators)
<<<<<<< HEAD
* [6.9. JavaScript Control Statements (Decision Making)](#69-javascript-control-statements-decision-making)
=======
* [JavaScript Control Statements (Decision Making)](#javascript-control-statements-decision-making)
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

  * [if Statement](#1-if-statement)
  * [if...else Statement](#2-ifelse-statement)
  * [if...else if...else Statement](#3-ifelse-ifelse-statement)
  * [Nested if...else Statement](#4-nested-ifelse-statement)
  * [if...else if Ladder](#5-ifelse-if-ladder)
  * [switch Statement](#6-switch-statement)

<<<<<<< HEAD
- [6.10. Loops in JavaScript](#610-loops-in-javascript)
  - [for Loop](#for-loop)
  - [while Loop](#while-loop)
  - [do-while Loop](#do-while-loop)
  - [6.11. Difference Between Loops](#611-difference-between-loops)
- [6.12. Jump Statements](#612-jump-statements)
  - [break](#break)
  - [continue](#continue)
- [6.13. Output Methods](#613-output-methods)
  - [document.write()](#documentwrite)
  - [console.log()](#consolelog)
- [6.14. JavaScript Functions](#614-javascript-functions)
- [6.15. Creating Objects and Arrays in JavaScript](#615-creating-objects-and-arrays-in-javascript)
- [6.16. JavaScript Popup Boxes](#616-javascript-popup-boxes)
## 6.14. JavaScript Functions
=======
- [Loops in JavaScript](#loops-in-javascript)
  - [for Loop](#for-loop)
  - [while Loop](#while-loop)
  - [do-while Loop](#do-while-loop)
  - [Difference Between Loops](#difference-between-loops)
- [Jump Statements](#jump-statements)
  - [break](#break)
  - [continue](#continue)
- [Output Methods](#output-methods)
  - [document.write()](#documentwrite)
  - [console.log()](#consolelog)

# JavaScript Functions
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

- [What is a Function?](#what-is-a-function)
- [Function Declaration](#1-function-declaration-function-definition)
- [Function with Multiple Statements](#2-function-with-multiple-statements)
- [Function Parameters](#3-function-parameters)
- [Function with Multiple Parameters](#4-function-with-multiple-parameters)
- [Return Statement](#5-return-statement)
- [Returning Strings](#6-returning-strings)
- [Function Expression](#7-function-expression)
- [Function Expression Example](#8-function-expression-example)
- [Arrow Functions (ES6)](#9-arrow-functions-es6)
- [Short Arrow Function](#10-short-arrow-function)
- [Comparison of Function Types](#comparison-of-function-types)
- [Function Flow](#function-flow)
- [Quick Revision](#quick-revision)
- [Summary](#summary)
- [Objects](#objects)
  - [Creating an Object](#creating-an-object)
  - [Accessing Object Properties](#accessing-object-properties)
  - [for...in Loop](#forin-loop)
  - [Object Methods](#object-methods)
- [Arrays](#arrays)
  - [Creating Arrays](#creating-arrays)
  - [Array Constructor](#array-constructor)
  - [Basic Array Methods](#basic-array-methods)
- [Array Iteration Methods](#array-iteration-methods)
  
  - [forEach()](#foreach)
  - [for...of Loop](#forof-loop)
- [Example: Sum of Array Elements](#example-sum-of-array-elements)

<<<<<<< HEAD
## 6.1. Introduction to JavaScript
=======
---

# Practice Sets

- [JavaScript & AngularJS Practice Set - 1](#javascript--angularjs-practice-set-1)
- [Answer Key - Set 1](#javascript--angularjs-question-bank--answer-key)
- [JavaScript & AngularJS Practice Set - 2](#javascript--angularjs-practice-set---2)
- [Answer Key - Set 2](#answer-key-q1q50)

## Introduction to JavaScript
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2
JavaScript is a lightweight, object-oriented programming language that is used to make web pages dynamic and interactive. With the help of JavaScript, we can create button clicks, form validation, popup messages, animations and many more interactive features.


### Real-Life Example:
 Ek Car ko imagine kariye:
* HTML = Car ki body (Structure)
* CSS = Car ka color aur design (Look & Feel)
* JavaScript = Car ka engine, brake aur steering (Functionality)

### Daily Life Examples
* Instagram par Like button click karna
* Amazon par Add to Cart karna
* YouTube par Video Play karna
* Login Form Validation
* Calculator me calculations karna




### Uses of JavaScript

* Form Validation
* Event Handling
* Dynamic Content Updates
* Calculations
* Games
* Web Applications

### Example

```javascript
document.write("Hello JavaScript");
```

---
<<<<<<< HEAD
## 6.2. Features of JavaScript
=======
# Features of Javascripts
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

### Light weight Language – 
* Kam memory use karti hai aur fast run hoti hai.
### Object-Oriented Language – 
* Real-world objects ko represent kar sakti hai.
### Interpreted Language – 
* Code line-by-line execute hota hai.
### Cross-Platform Language –
* Windows, Linux, macOS aur browsers par run karti hai.
### Case Sensitive Language –
* name aur Name alag variables hote hain.
### Client-Side Language –
* User ke browser me directly run karti hai.
### Dynamic Web Pages –
* Bina page refresh kiye content update kar sakti hai.
### Event Handling –
* User actions (click, key press, mouse move) par response deti hai.
### Easy to Learn –
* Simple syntax ki wajah se beginners ke liye aasaan hai.
### Web Development –
 Websites, web apps, games aur animations banane me use hoti hai.

<<<<<<< HEAD
## 6.3. Variables in JavaScript
=======
# Variables in JavaScript
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

A variable is the name of a memory location where we can store data. OR  Variables are used to store data values.

### Syntax

```javascript
let name = "Abhi";
```

---

<<<<<<< HEAD
## 6.3.1. var Keyword
=======
## var Keyword
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

### Features

* Function Scoped
* Redeclaration Allowed
* Reassignment Allowed

### Example

```javascript
var age = 25;

var age = 30;

document.write(age);
```

### Output

```text
30
```

---

<<<<<<< HEAD
## 6.3.2. let Keyword
=======
## let Keyword
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

### Features

* Block Scoped
* Redeclaration Not Allowed
* Reassignment Allowed

### Example

```javascript
let city = "Lucknow";

city = "Kanpur";

document.write(city);
```

### Output

```text
Kanpur
```

---

<<<<<<< HEAD
## 6.3.3. const Keyword
=======
## const Keyword
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

### Features

* Block Scoped
* Redeclaration Not Allowed
* Reassignment Not Allowed

### Example

```javascript
const PI = 3.14;

document.write(PI);
```

### Output

```text
3.14
```

---

<<<<<<< HEAD
## 6.3.4. Difference Between var, let and const
=======
# Difference Between var, let and const
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

| Feature       | var      | let         | const       |
| ------------- | -------- | ----------- | ----------- |
| Scope         | Function | Block       | Block       |
| Redeclaration | Allowed  | Not Allowed | Not Allowed |
| Reassignment  | Allowed  | Allowed     | Not Allowed |

---
<<<<<<< HEAD
## 6.4. Embedding JavaScript in an HTML Document
=======
# Embedding JavaScript in an HTML Document
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

There are three main ways to include JavaScript in an HTML document:

## 1. JavaScript Code Inside `<head>` Tag

JavaScript is placed within the `<head>` section using the `<script>` tag.

```html
<!DOCTYPE html>
<html>
<head>
    <title>JavaScript in Head</title>

    <script>
        function showMessage() {
            alert("Hello from the head section!");
        }
    </script>
</head>

<body>
    <button onclick="showMessage()">Click Me</button>
</body>
</html>
```

**Advantages:**

* Loads before the page content.
* Useful for functions and scripts needed throughout the page.

---

## 2. JavaScript Code Inside `<body>` Tag

JavaScript is written inside the `<body>` section, usually near the end.

```html
<!DOCTYPE html>
<html>
<head>
    <title>JavaScript in Body</title>
</head>

<body>
    <h1>Welcome</h1>

    <script>
        document.write("This message is generated by JavaScript.");
    </script>
</body>
</html>
```

**Advantages:**

* HTML content loads first, improving page performance.
* Commonly used for scripts that interact with page elements.

---

## 3. External JavaScript (Using External File)

JavaScript code is stored in a separate `.js` file and linked to the HTML document.

### HTML File (`index.html`)

```html
<!DOCTYPE html>
<html>
<head>
    <title>External JavaScript</title>
</head>

<body>
    <button onclick="showMessage()">Click Me</button>

    <script src="script.js"></script>
</body>
</html>
```

### JavaScript File (`script.js`)

```javascript
function showMessage() {
    alert("Hello from external JavaScript!");
}
```

**Advantages:**

* Keeps HTML and JavaScript separate.
* Easier to maintain and reuse.
* Improves code organization and caching.

## Summary

| Method                          | Location            | Best Use                                       |
| ------------------------------- | ------------------- | ---------------------------------------------- |
| Internal JavaScript in `<head>` | Inside `<head>`     | Functions and scripts needed before page loads |
| Internal JavaScript in `<body>` | Inside `<body>`     | Scripts that work with page content            |
| External JavaScript             | Separate `.js` file | Large projects, reusable and maintainable code |

**Recommended:** Use external JavaScript files for most real-world web development projects.



<<<<<<< HEAD
## 6.5. Data Types in JavaScript
=======
# Data Types in JavaScript
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

JavaScript supports different data types.

## Primitive Data Types

### Number 
* Stores numeric values (integers and decimals).

```javascript
let age = 25;
```

### String
* Stores text or characters.

```javascript
let name = "Abhi";
```

### Boolean
* Stores true or false.
```javascript
let isPassed = true;
```

### Undefined
* A variable declared but not assigned a value.

```javascript
let marks;

document.write(typeof marks);
```

Output:

```text
undefined
```

### Null
* Represents an intentionally empty value.
```javascript
let value = null;
```

### BigInt
* Stores very large integers.

Used for very large integer values.

```javascript
let population = 12345678901234567890n;
```

---
### Symbol –
* Creates unique identifiers.

```javascript
let id = Symbol("id");
```

---

<<<<<<< HEAD
## 6.6. typeof Operator
=======
# typeof Operator
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2
* 
Used to check the datatype of a variable.

### Example

```javascript
let name = "Abhi";

document.write(typeof name);
```

Output

```text
string
```

---

<<<<<<< HEAD
## 6.7. Dynamic Typing
=======
# Dynamic Typing
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

JavaScript is a dynamically typed language.

A variable can store different types of values.

```javascript
let data = 10;

data = "Abhi";

data = true;

data = null;
```

---

<<<<<<< HEAD
## 6.8. JavaScript Operators
=======
# JavaScript Operators
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

Operators are symbols used to perform operations on variables and values.

## 1. Arithmetic Operators

Used for mathematical calculations.

| Operator | Description         | Example        |
| -------- | ------------------- | -------------- |
| `+`      | Addition            | `5 + 3` → `8`  |
| `-`      | Subtraction         | `5 - 3` → `2`  |
| `*`      | Multiplication      | `5 * 3` → `15` |
| `/`      | Division            | `6 / 3` → `2`  |
| `%`      | Modulus (Remainder) | `5 % 2` → `1`  |
| `**`     | Exponentiation      | `2 ** 3` → `8` |

```javascript
let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);
```

## 2. Assignment Operators

Used to assign values to variables.

| Operator | Example  | Equivalent To |
| -------- | -------- | ------------- |
| `=`      | `x = 5`  | `x = 5`       |
| `+=`     | `x += 3` | `x = x + 3`   |
| `-=`     | `x -= 3` | `x = x - 3`   |
| `*=`     | `x *= 3` | `x = x * 3`   |
| `/=`     | `x /= 3` | `x = x / 3`   |

```javascript
let x = 10; 
x += 5;
console.log(x); // 15
x -= 3;
console.log(x); // 12
x *= 2; 
console.log(x); // 24
x /= 4; 
console.log(x); // 6
```

## 3. Comparison Operators

Used to compare values.

| Operator | Description              |
| -------- | ------------------------ |
| `==`     | Equal to                 |
| `===`    | Strict equal to          |
| `!=`     | Not equal to             |
| `!==`    | Strict not equal to      |
| `>`      | Greater than             |
| `<`      | Less than                |
| `>=`     | Greater than or equal to |
| `<=`     | Less than or equal to    |

```javascript
console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(5 != 10); // true
console.log(5 !== "5"); // true
console.log(10 > 5); // true 
console.log(5 < 10); // true 
console.log(10 >= 10); // true
console.log(5 <= 10); // true
```

## 4. Logical Operators

Used to combine conditions.

| Operator | Description |   |            |
| -------- | ----------- | - | ---------- |
| `&&`     | Logical AND |   |            |
| `\|\|`     | Logical OR  |   |            |
| `!`      | Logical NOT |   |            |

```javascript
console.log(true && true); // true
console.log(true && false); // false
console.log(true || false); // true 
console.log(false || false); // false
console.log(!true); // false
console.log(!false); // true
```
## 5. Increment and Decrement Operators

Increment (`++`) increases a variable's value by 1, while Decrement (`--`) decreases a variable's value by 1.

| Operator | Description    |
| -------- | -------------- |
| `++`     | Increment by 1 |
| `--`     | Decrement by 1 |

### Pre-Increment (`++x`)

The value is incremented **before** it is used.

```javascript id="y8r72s"
let x = 5;

console.log(++x); // 6
console.log(x);   // 6
```

### Post-Increment (`x++`)

The value is used first, then incremented.

```javascript id="mp88c4"
let x = 5;

console.log(x++); // 5
console.log(x);   // 6
```

### Pre-Decrement (`--x`)

The value is decremented **before** it is used.

```javascript id="7i1xt8"
let x = 5;

console.log(--x); // 4
console.log(x);   // 4
```

### Post-Decrement (`x--`)

The value is used first, then decremented.

```javascript id="k9yewm"
let x = 5;

console.log(x--); // 5
console.log(x);   // 4
```

### Comparison Example

```javascript id="h0jdoe"
let a = 5;
let b = 5;

console.log(++a); // 6 (increment first)
console.log(b++); // 5 (use first, increment later)

console.log(a);   // 6
console.log(b);   // 6
```


## 6. Bitwise Operators

Bitwise operators work on the binary representation of numbers.

| Operator | Description          | Example                   |                |
| -------- | -------------------- | ------------------------- | -------------- |
| `&`      | Bitwise AND          | `5 & 1` → `1`             |                |
| `        | `                    | Bitwise OR                | `5 \| 1` → `5` |
| `^`      | Bitwise XOR          | `5 ^ 1` → `4`             |                |
| `~`      | Bitwise NOT          | `~5` → `-6`               |                |
| `<<`     | Left Shift           | `5 << 1` → `10`           |                |
| `>>`     | Right Shift          | `5 >> 1` → `2`            |                |
<!-- | `>>>`    | Unsigned Right Shift | `-5 >>> 1` → `2147483645` |                | -->

### Example

```javascript
console.log((10 == 20) & (20 == 33)); // 0 (false)
console.log((10 == 20) | (20 == 33)); // 0 (false)
console.log((10 == 20) ^ (20 == 33)); // 0 (false) 
console.log(~10); // -11 
console.log(10 << 2); // 40
console.log(10 >> 2); // 2

```

```javascript
let a = 5; // Binary: 0101
let b = 1; // Binary: 0001

console.log(a & b);  // 1
console.log(a | b);  // 5
console.log(a ^ b);  // 4
console.log(~a);     // -6
console.log(a << 1); // 10
console.log(a >> 1); // 2
```



> Bitwise operators are commonly used in low-level programming, performance optimizations, flags, permissions, and binary data manipulation.


## 7. Ternary Operator

A shorthand for `if...else`.

```javascript
let age = 18;

let result = age >= 18 ? "eligible for vote" : "not eligible for vote";

console.log(result); // eligible for vote
```

## 7. Type Operators

| Operator     | Description        |
| ------------ | ------------------ |
| `typeof`     | Returns data type  |


```javascript
console.log(typeof "Hello"); // string
console.log(typeof 100);     // number
```




<<<<<<< HEAD
## 6.9. JavaScript Control Statements (Decision Making)
=======
# JavaScript Control Statements (Decision Making)
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

Control statements allow a program to make decisions and execute different blocks of code based on conditions.


---

## 1. if Statement

The `if` statement executes a block of code only if the specified condition is true.

### Syntax

```javascript
if (condition) {
    // code to execute
}
```

### Example

```javascript
let age = 20;

if (age >= 18) {
    console.log("You are eligible to vote.");
}
```

**Output:**

```text
You are eligible to vote.
```

---

## 2. if...else Statement

The `if...else` statement executes one block if the condition is true and another block if it is false.

### Syntax

```javascript
if (condition) {
    // code if true
} else {
    // code if false
}
```

### Example

```javascript
let age = 16;

if (age >= 18) {
    console.log("You can vote.");
} else {
    console.log("You cannot vote.");
}
```

**Output:**

```text
You cannot vote.
```

---

## 3. if...else if...else Statement

Used when multiple conditions need to be checked.

### Syntax

```javascript
if (condition1) {
    // code
} else if (condition2) {
    // code
} else {
    // code
}
```

### Example

```javascript
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
```

**Output:**

```text
Grade B
```

---

## 4. Nested if Statement

An `if` statement inside another `if` statement.

### Example

```javascript
let age = 20;
let hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        console.log("You can drive.");
    } else {
        console.log("Get a driving license first.");
    }
}
```

**Output:**

```text
You can drive.
```

---

## 5. switch Statement

The `switch` statement selects one block of code from multiple options.

### Syntax

```javascript
switch(expression) {
    case value1:
        // code
        break;

    case value2:
        // code
        break;

    default:
        // code
}
```

### Example

```javascript
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid Day");
}
```

**Output:**

```text
Wednesday
```

<<<<<<< HEAD
## 6.10. Loops in JavaScript
=======
# Loops in JavaScript
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

Loops are used to execute a block of code repeatedly.

---

## for Loop

Used when the number of iterations is known.

### Syntax

```javascript
for(initialization; condition; increment)
{
}
```

### Example

```javascript
for(let i = 1; i <= 5; i++)
{
    document.write(i + "<br>");
}
```

---

## while Loop

Used when execution depends on a condition.

### Example

```javascript
let i = 1;

while(i <= 5)
{
    document.write(i + "<br>");
    i++;
}
```

---

## do-while Loop

Executes at least one time.

### Example

```javascript
let i = 1;

do
{
    document.write(i + "<br>");
    i++;
}
while(i <= 5);
```

---

<<<<<<< HEAD
## 6.11. Difference Between Loops
=======
# Difference Between Loops
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

| Feature                | for              | while           | do-while                |
| ---------------------- | ---------------- | --------------- | ----------------------- |
| Condition Check        | Before           | Before          | After                   |
| Executes At Least Once | No               | No              | Yes                     |
| Best For               | Fixed Iterations | Condition Based | One Mandatory Execution |

---

<<<<<<< HEAD
## 6.12. Jump Statements
=======
# Jump Statements
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

## break

Terminates the loop immediately.

```javascript
for(let i=1; i<=5; i++)
{
    if(i == 3)
        break;

    document.write(i);
}
```

Output

```text
12
```

---

## continue

Skips the current iteration.

```javascript
for(let i=1; i<=5; i++)
{
    if(i == 3)
        continue;

    document.write(i);
}
```

Output

```text
1245
```

---

<<<<<<< HEAD
## 6.13. Output Methods
=======
# Output Methods
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

## document.write()

Displays output on the webpage.

```javascript
document.write("Hello");
```

## console.log()

Displays output in browser console.

```javascript
console.log("Hello");
```

<<<<<<< HEAD
## 6.14. JavaScript Functions
=======
# JavaScript Functions Notes
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

## What is a Function?

A function is a block of code designed to perform a specific task. Functions help make code reusable, organized, and easier to maintain.

---

# 1. Function Declaration (Function Definition)

A function is created using the `function` keyword.

### Syntax

```javascript
function functionName() {
    // code
}
```

### Example

```javascript
function sayMyName() {
    console.log("abhi");
}
```

### Function Call

```javascript
sayMyName();
```

### Output

```text
abhi
```

---

# 2. Function with Multiple Statements

Functions can contain loops, conditions, and other logic.

### Example

```javascript
function printCounting() {
    for(let i = 1; i <= 100; i++) {
        console.log(i);
    }
}

printCounting();
```

### Output

```text
1
2
3
...
100
```

---

# 3. Function Parameters

Parameters are variables that receive values when the function is called.

### Example

```javascript
function printNumber(num) {
    console.log("Printing Number:", num);
}

printNumber(5);
```

### Output

```text
Printing Number: 5
```

### Key Terms

| Term | Meaning |
|--------|---------|
| Parameter | Variable declared in function definition |
| Argument | Actual value passed during function call |

Example:

```javascript
printNumber(5);
```

- `num` → Parameter
- `5` → Argument

---

# 4. Function with Multiple Parameters

### Example

```javascript
function getAverage(num1, num2) {
    let avg = (num1 + num2) / 2;
    console.log("Average:", avg);
}

getAverage(3, 70);
```

### Output

```text
Average: 36.5
```

---

# 5. Return Statement

The `return` keyword sends a value back from the function.

### Example

```javascript
function getSum(a, b, c) {
    let sum = a + b + c;
    return sum;
}

let ans = getSum(1, 2, 3);
console.log(ans);
```

### Output

```text
6
```

### Important Points

- `return` immediately stops function execution.
- Any code after `return` is unreachable.

Example:

```javascript
function test() {
    return 10;

    console.log("Hello"); // Unreachable code
}
```

---

# 6. Returning Strings

### Example

```javascript
function getMyName(firstName, lastName) {
    let fullName = firstName + " " + lastName;
    return fullName;
}

let fullName = getMyName("abhi", "kumar");
console.log(fullName);
```

### Output

```text
abhi kumar
```

---

# 7. Function Expression

A function can be stored inside a variable.

### Syntax

```javascript
const variableName = function() {
    // code
};
```

### Example

```javascript
const getMultiplication = function(a, b) {
    return a * b;
};

let ans = getMultiplication(2, 20);
console.log(ans);
```

### Output

```text
40
```

### Characteristics

- Stored inside a variable.
- Can be passed as an argument.
- Useful in callbacks and event handling.

---

# 8. Function Expression Example

### Square of a Number

```javascript
let squareNumber = function(num) {
    return num ** 2;
};

let ans = squareNumber(5);
console.log(ans);
```

### Output

```text
25
```

---

# 9. Arrow Functions (ES6)

Arrow functions provide a shorter syntax for writing functions.

### Syntax

```javascript
const functionName = (parameters) => {
    // code
};
```

### Example

```javascript
let getExp = (x, y) => {
    let ans = x ** y;
    return ans;
};

console.log(getExp(2, 10));
```

### Output

```text
1024
```

---

# 10. Short Arrow Function

When there is only one statement, `return` and `{}` can be omitted.

### Example

```javascript
const square = num => num ** 2;

console.log(square(5));
```

### Output

```text
25
```

---

# Comparison of Function Types

| Feature | Function Declaration | Function Expression | Arrow Function |
|----------|---------------------|---------------------|----------------|
| Syntax | Traditional | Stored in variable | Short syntax |
| Hoisting | Yes | No | No |
| `this` keyword | Own `this` | Own `this` | Inherits parent `this` |
| ES6 Feature | No | No | Yes |

---

# Function Flow

```text
Function Definition
        ↓
Function Call
        ↓
Arguments Passed
        ↓
Function Executes
        ↓
Return Value (Optional)
        ↓
Output
```

---

# Quick Revision

### Function Declaration

```javascript
function greet() {
    console.log("Hello");
}
```

### Function with Parameters

```javascript
function greet(name) {
    console.log(name);
}
```

### Function Returning Value

```javascript
function add(a, b) {
    return a + b;
}
```

### Function Expression

```javascript
const add = function(a, b) {
    return a + b;
};
```

### Arrow Function

```javascript
const add = (a, b) => a + b;
```

---

# Summary

- Functions are reusable blocks of code.
- Parameters receive values from arguments.
- `return` sends a value back and ends function execution.
- Function Expressions store functions inside variables.
- Arrow Functions provide shorter syntax and were introduced in ES6.
- Functions improve code readability, reusability, and maintainability.

<<<<<<< HEAD
## 6.15. Creating Objects and Arrays in JavaScript
=======
# Creating Objects and Arrays in JavaScript
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2


# Objects

An object is a collection of key-value pairs used to store related data.

## Creating an Object

```javascript
let obj = {
    name: "abhi",
    age: 25,
    weight: 85,
    height: "6ft 1in"
};
```

### Output

```javascript
{
    name: "abhi",
    age: 25,
    weight: 85,
    height: "6ft 1in"
}
```

---

## Accessing Object Properties

```javascript
console.log(obj.name);
console.log(obj["age"]);
```

### Output

```text
abhi
25
```

---

## for...in Loop

Used to iterate over object properties.

```javascript
for(let key in obj) {
    console.log(key, obj[key]);
}
```

### Output

```text
name abhi
age 25
weight 85
height 6ft 1in
```

---

## Object Methods

Objects can contain functions called methods.

```javascript
let obj = {
    greet: function() {
        console.log("Hello");
    }
};

obj.greet();
```

### Output

```text
Hello
```

---

# Arrays

An array stores multiple values in a single variable.

## Creating Arrays

```javascript
let arr = [1, 2, 3, 4, 5];
```

---

## Array Constructor

```javascript
let brr = new Array("abhi", 100, true);
```

---

# Basic Array Methods

## push()

Adds element at the end.

```javascript
arr.push(10);
```

### Before

```javascript
[1,2,3]
```

### After

```javascript
[1,2,3,10]
```

---

## pop()

Removes last element.

```javascript
arr.pop();
```

---

## shift()

Removes first element.

```javascript
arr.shift();
```

---

## unshift()

Adds element at the beginning.

```javascript
arr.unshift("abhi");
```

---

## splice()

Adds, removes, or replaces elements.

### Syntax

```javascript
array.splice(startIndex, deleteCount, newElement);
```

### Example

```javascript
brr.splice(1, 0, "Kunal");
```

### Result

```javascript
["abhi Kumar", "Kunal", 100, true]
```

---

## slice()

Returns a portion of an array.

```javascript
arr.slice(1, 3);
```

### Example

```javascript
[10,20,30,40]
```

### Output

```javascript
[20,30]
```

---


## forEach()

Executes a function for every element.

```javascript
arr.forEach((value, index) => {
    console.log(value, index);
});
```

### Output

```text
10 0
20 1
30 2
```

---

## for...of Loop

Used to iterate over iterable objects like arrays and strings.

### Array Example

```javascript
let arr = [10,20,30,40];

for(let value of arr) {
    console.log(value);
}
```

### Output

```text
10
20
30
40
```

---

### String Example

```javascript
let fullName = "Kumar";

for(let char of fullName) {
    console.log(char);
}
```

### Output

```text
b
a
b
b
a
r
```

---

# Example: Sum of Array Elements

```javascript
let arr = [10,20,30,40,50];

let getSum = (arr) => {
    let sum = 0;

    arr.forEach((value) => {
        sum = sum + value;
    });

    return sum;
}

let totalSum = getSum(arr);

console.log(totalSum);
```

### Output

```text
150
```

---
<<<<<<< HEAD
## 6.16. JavaScript Popup Boxes
=======
# JavaScript Popup Boxes
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2

JavaScript Popup Boxes are small dialog boxes used to interact with users.

**Hinglish:** JavaScript Popup Boxes chhote dialog boxes hote hain jo user ke saath interaction karne ke liye use kiye jaate hain.

There are **three types of Popup Boxes** in JavaScript:

1. Alert Box
2. Confirm Box
3. Prompt Box

---

# 1. Alert Box

### English

An Alert Box displays a message to the user.

### Hinglish

Alert Box user ko sirf ek message dikhata hai.

### Syntax

```javascript
alert("Welcome to JavaScript!");
```

### Example

```javascript
alert("Welcome to JavaScript!");
```

### Real-Life Example

**English:** After successful login, a message is displayed.

**Hinglish:** Login successful hone ke baad ek message show hota hai.

```javascript
alert("Login Successful!");
```

---

# 2. Confirm Box

### English

A Confirm Box asks the user to confirm an action.

### Hinglish

Confirm Box user se kisi action ki confirmation leta hai.

### Syntax

```javascript
confirm("Do you want to continue?");
```

### Example

```javascript
let result = confirm("Do you want to continue?");
console.log(result);
```

### Output

* OK → true
* Cancel → false

### Real-Life Example

**English:** Before submitting an exam form, confirmation is requested.

**Hinglish:** Exam form submit karne se pehle confirmation li jaati hai.

```javascript
let submitForm = confirm("Are you sure you want to submit?");
```

---

# 3. Prompt Box

### English

A Prompt Box allows the user to enter data.

### Hinglish

Prompt Box user se input lene ke liye use hota hai.

### Syntax

```javascript
prompt("Enter your name:");
```

### Example

```javascript
let name = prompt("Enter your name");

console.log("Welcome " + name);
```

### Real-Life Example

**English:** During student registration, the user enters their name.

**Hinglish:** Student registration ke time user apna naam enter karta hai.

```javascript
let studentName = prompt("Enter Your Name");
alert("Welcome " + studentName);
```

---

# Complete Example

```javascript
alert("Welcome to Student Portal");

let name = prompt("Enter Your Name");

let confirmLogin = confirm("Do you want to Login?");

console.log("Name:", name);
console.log("Login Status:", confirmLogin);
```

---

# Flow Diagram

```text
Alert Box
    ↓
Prompt Box
    ↓
Confirm Box
    ↓
Result
```

---


# Quick Summary

| Popup Box | English Purpose      | Hinglish Purpose   |
| --------- | -------------------- | ------------------ |
| Alert     | Display a message    | Message dikhana    |
| Confirm   | Ask for confirmation | Confirmation lena  |
| Prompt    | Take user input      | User se input lena |
<<<<<<< HEAD
=======




# JavaScript & AngularJS Practice SET-1

## JavaScript Questions

### Q1. Variable Declaration

**Hindi:**
अगर आपको लगता है कि वेरिएबल का मान बदल सकता है तो कौन सा कीवर्ड इस्तेमाल किया जाता है?

**English:**
If you think the value of the variable can change then which keyword is used?

* (A) Var
* (B) Const
* (C) Let
* (D) Nothing

---

### Q2. Local Variable

**Hindi:**
निम्नलिखित में से किस प्रकार का वेरिएबल केवल एक फंक्शन के भीतर दिखाई देता है जहां इसे परिभाषित किया गया है?

**English:**
Which of the following type of variable is visible only within a function where it is defined?

* (A) Global variable
* (B) Local variable
* (C) Both (A) and (B)
* (D) None of the above

---

### Q3. This Keyword

**Hindi:**
"This" एक ___________ है।

**English:**
"This" is a:

* (A) Keyword
* (B) Function
* (C) Declaration Statement
* (D) Data Type

---

### Q4. alert() Function

**Hindi:**
जावास्क्रिप्ट में alert() फंक्शन का उपयोग किया जाता है:

**English:**
The alert() function in JavaScript is used for:

* (A) To display a virtual alert box
* (B) To display output on console
* (C) To evaluate the expression
* (D) Both (A) and (C)

---

### Q5. Document Object Model (DOM)

**Hindi:**
डॉक्यूमेंट ऑब्जेक्ट मॉडल प्रतिनिधित्व करता है:

**English:**
Document Object Model represents:

* (A) Whole HTML Document
* (B) Only `<title>` element
* (C) `<body>...</body>` element
* (D) None of the above

---

### Q6. Empty Statement

**Hindi:**
एक खाली स्टेटमेंट मिलने पर इंटरप्रेटर करेगा।

**English:**
On encountering an empty statement the interpreter will:

* (A) Encounter an error
* (B) Ignore the statement
* (C) Throw exception
* (D) None of these

---

### Q7. Confirm() Method

**Hindi:**
जावास्क्रिप्ट में Confirm() method किस से संबंधित है?

**English:**
Confirm() method in JavaScript belongs to:

* (A) document
* (B) window
* (C) frame
* (D) method

---

### Q8. SCRIPT Tag

**Hindi:**
आप जावास्क्रिप्ट में निम्न में से किस तरीके से एक SCRIPT टैग डाल सकते हैं?

**English:**
In which of the following ways can you insert a SCRIPT tag in JavaScript?

* (A) Between BODY tags
* (B) Between HEAD tags
* (C) As an external file link in HEAD section
* (D) All of the above

---

### Q9. Variable Naming

**Hindi:**
जावास्क्रिप्ट में निम्नलिखित में से कौन सा वेरिएबल्स का सही सिंटेक्स है?

**English:**
Which of the following is the correct syntax of variables in JavaScript?

* (A) 2number
* (B) my phone number
* (C) my_phone_number
* (D) None of these

---

### Q10. Program Output

**Hindi:**
निम्न प्रोग्राम का आउटपुट बताइए:

```html
<html>
<body>
<script>
var number=50;
function a(){
    alert(number);
}
function b(){
    alert(number);
}
a();
</script>
</body>
</html>
```

**English:**
What will be the output of the following program?

* (A) 50
* (B) Error
* (C) Number
* (D) None of the above

---

### Q11. Arrays in JavaScript

**Hindi:**
निम्नलिखित में से कौन सा कथन JavaScript Arrays को परिभाषित करता है?

**English:**
Which of the following statements define Arrays in JavaScript?

* (A) It is an ordered list of values
* (B) It is an ordered list of objects
* (C) It is an ordered list of strings
* (D) It is an ordered list of functions

---

### Q12. Output of Code

**Hindi:**
निम्न JavaScript कोड का आउटपुट क्या होगा?

```html
<script>
var a;
document.getElementById("demo").innerHTML = a+1;
</script>
```

**English:**
What will be the output of the following JavaScript code?

* (A) 0
* (B) undefined
* (C) 1
* (D) NaN

---

### Q13. Error Handling

**Hindi:**
निम्नलिखित में से किसे त्रुटि नहीं माना जाता है?

**English:**
Which one of the following is not considered as an error?

* (A) Division by zero
* (B) Missing bracket
* (C) Syntax error
* (D) Missing semicolon

---

### Q14. DOM Paragraph Text Update

**Hindi:**
यदि params एक पैराग्राफ का DOM ऑब्जेक्ट है, तो टेक्स्ट बदलने के लिए सही सिंटैक्स कौन सा है?

**English:**
If params is a DOM object for a paragraph, which syntax is correct to change the text?

* (A) params.value = "Updated Text"
* (B) params.content = "Updated Text"
* (C) params.nodeValue = "Updated Text"
* (D) params.firstChild.nodeValue = "Updated Text"

---

### Q15. External JavaScript File

**Hindi:**
वर्तमान HTML दस्तावेज़ में बाहरी JavaScript फाइल को कॉल करने के लिए सही सिंटैक्स कौन सा है?

**English:**
Which is the correct syntax to call an external JavaScript file in the current HTML document?

* (A) `<script src="test.js"></script>`
* (B) `<script href="test.js"></script>`
* (C) `<import src="test.js"></import>`
* (D) `<script link="test.js"></script>`

---

### Q16. var vs let

**Hindi:**
var और let कीवर्ड के बीच सही अंतर कौन सा है?

**English:**
Which statement specifies the correct difference between var and let?

* (A) var defines a variable while let defines a constant
* (B) No major difference
* (C) var can change, let cannot
* (D) var is function scoped, let is block scoped

---

### Q17. Mouse Event

**Hindi:**
निम्नलिखित में से कौन सा Mouse Event नहीं है?

**English:**
Which of the following is not a mouse event?

* (A) onclick
* (B) onmousescroller
* (C) onmouseover
* (D) onmousemove

---

### Q18. document.write()

**Hindi:**
JavaScript में "Sky is blue" लिखने का सही सिंटैक्स क्या है?

**English:**
What is the correct syntax to write "Sky is blue" in JavaScript?

* (A) jscript.write("Sky is blue")
* (B) document.write("Sky is blue")
* (C) print("Sky is blue")
* (D) jscript.print("Sky is blue")

## JavaScript Questions (Continued)

### Q19. Output of JavaScript Code

**Hindi:**
निम्नलिखित JavaScript कोड का आउटपुट क्या होगा?

```html
<p id="demo"></p>

<script>
var js = 10;
js *= 5;
document.getElementById("demo").innerHTML = js;
</script>
```

**English:**
What will be the output of the following JavaScript code?

* (A) 10
* (B) 15
* (C) 5
* (D) 50

---

### Q20. Purpose of JavaScript

**Hindi:**
निम्नलिखित में से किस उद्देश्य के लिए JavaScript डिज़ाइन की गई है?

**English:**
For which of the following purposes JavaScript is designed?

* (A) To style HTML pages
* (B) To perform server-side scripting operations
* (C) To execute database queries on server
* (D) To add interactivity to HTML pages

---

### Q21. Efficient Code

**Hindi:**
निम्नलिखित में से कौन सा कोड सबसे कार्यक्षम है?

**Code 1**

```javascript
for(var number=10; number>=1; number--) {
    document.writeln(number);
}
```

**Code 2**

```javascript
var number=10;

while(number>=1) {
    document.writeln(number);
    number++;
}
```

**English:**
Which of the following code is most efficient?

* (A) Code 1
* (B) Code 2
* (C) Both Code 1 and Code 2
* (D) Cannot compare

---

### Q22. String and Number Addition

**Hindi:**
यदि हम निम्नलिखित दो वेरिएबल्स को जोड़ते हैं तो किस प्रकार का मान प्रिंट होगा?

```javascript
var a = "10";
var b = 50;
```

**English:**
What type of value gets printed if we add the following variables?

* (A) Long
* (B) Text
* (C) Integer
* (D) Number

---

### Q23. JavaScript Can Change

**Hindi:**
JavaScript ________ को बदल सकता है।

**English:**
JavaScript can change:

* (A) HTML Content
* (B) HTML Attribute Values
* (C) HTML Styles
* (D) All of the above

---

### Q24. Role of JavaScript

**Hindi:**
वेब डिज़ाइन में JavaScript की क्या भूमिका है?

**English:**
What is the role of JavaScript in web design?

* (A) Define content of webpages
* (B) Specify layout of webpages
* (C) Program behavior of webpages
* (D) None of the above

---

### Q25. Equality Operator

**Hindi:**
किस comparison operator का उपयोग type और content दोनों की समानता जांचने के लिए किया जाता है?

**English:**
Which comparison operator is used to find equality of type as well as content?

* (A) ==
* (B) ===
* (C) ====
* (D) None of the above

---

### Q26. Variable Declaration

**Hindi:**
JavaScript में वेरिएबल को ___________ का प्रयोग करके घोषित नहीं किया जा सकता।

**English:**
Variables in JavaScript cannot be declared using:

* (A) var
* (B) let
* (C) nothing
* (D) set

---

### Q27. Older Browser Support

**Hindi:**
पुराने ब्राउज़र में JavaScript कोड चलाने के लिए किस keyword का उपयोग आवश्यक है?

**English:**
Which keyword is a must to use when JavaScript code is to run in older browsers?

* (A) var
* (B) let
* (C) const
* (D) None of the above

---

### Q28. else if Statement

**Hindi:**
पहली condition गलत होने पर नई condition निर्दिष्ट करने के लिए किसका उपयोग किया जाता है?

**English:**
Which statement is used to specify a new condition if the first condition is false?

* (A) if
* (B) else
* (C) else if
* (D) None of the above

---

### Q29. Exponential Operator

**Hindi:**
JavaScript में exponential operator कौन सा है?

**English:**
Which is the exponential operator in JavaScript?

* (A) ^
* (B) %
* (C) **
* (D) None of the above

---

### Q30. Switch Statement

**Hindi:**
Switch block से बाहर आने के लिए किस statement का प्रयोग किया जाता है?

**English:**
Which statement is used to come out of a switch block?

* (A) exit
* (B) break
* (C) default
* (D) out

---

### Q31. Different Actions Based on Conditions

**Hindi:**
विभिन्न स्थितियों के आधार पर विभिन्न क्रियाएं करने के लिए किस statement का उपयोग किया जाता है?

**English:**
Which JavaScript statement is used to perform different actions based on different conditions?

* (A) if
* (B) for
* (C) while
* (D) switch

---

### Q32. Datatype Operator

**Hindi:**
JavaScript में किसी variable का datatype प्राप्त करने के लिए किस operator का उपयोग किया जाता है?

**English:**
Which operator is used to get datatype of a variable in JavaScript?

* (A) instanceof
* (B) gettype
* (C) typeof
* (D) None of the above

---

### Q33. Event Handlers

**Hindi:**
यूजर इनपुट, यूजर एक्शन और ब्राउज़र एक्शन की पहचान करने के लिए किसका उपयोग किया जाता है?

**English:**
What is used to identify user input, user action and browser actions?

* (A) Input Handler
* (B) Event Handler
* (C) Document Handler
* (D) Action Handler

---

### Q34. Accessing Elements

**Hindi:**
JavaScript में किसी element को ___________ का उपयोग करके access किया जा सकता है।

**English:**
An element can be accessed in JavaScript using:

* (A) getElementsByName
* (B) getElementsById
* (C) getElementsByClassName
* (D) All of the above

---

# AngularJS Questions

### Q35. AngularJS Module Creation

**Hindi:**
AngularJS में निम्न का उपयोग करके एक module बनाया जा सकता है।

**English:**
A module in AngularJS can be created using:

* (A) angularjs.module
* (B) module.angular
* (C) angular.modules
* (D) angular.module

---

### Q36. AngularJS Developer

**Hindi:**
AngularJS ___________ द्वारा विकसित और ___________ का अनुसरण करता है।

**English:**
AngularJS developed by ___________ and follows ___________.

* (A) Misko Hevery, Model View Controller
* (B) Elon Musk, Model View Data
* (C) Bill Gates, Spiral Model
* (D) Amazon, Model View System

### Q37. AngularJS Directives

**Hindi:**
एंगुलरजेएस में निम्नलिखित में से कौन से निर्देश उपयोग किए जाते हैं?

**English:**
Which of the following directives are used in AngularJS?

* (A) ng-app
* (B) nc-init
* (C) Both (A) and (B)
* (D) None of the above

---

### Q38. ng-model Directive

**Hindi:**
AngularJS में ng-model निर्देश क्या प्रदान करता है?

**English:**
The ng-model directive in AngularJS provides:

* (A) Type validation for application data
* (B) Status for application data
* (C) CSS classes for HTML elements
* (D) All of the above

---

### Q39. AngularJS Filter Symbol

**Hindi:**
AngularJS में filter के लिए कौन सा symbol उपयोग किया जाता है?

**English:**
Which symbol is used for filters in AngularJS?

* (A) ||
* (B) |
* (C) ^^
* (D) &&

---

### Q40. AngularJS Expressions

**Hindi:**
AngularJS में expressions किस प्रकार लिखे जा सकते हैं?

**English:**
Expressions in AngularJS can be written as:

* (A) {{expression}}
* (B) ng-bind="expression"
* (C) Both (A) and (B)
* (D) None of the above

---

### Q41. Creating a Directive

**Hindi:**
AngularJS में नया directive बनाने के लिए किसका उपयोग किया जाता है?

**English:**
A new directive in AngularJS is created using:

* (A) .directive
* (B) .directives
* (C) function.directive
* (D) angular.directives

---

### Q42. AngularJS Syntax

**Hindi:**
AngularJS का सही syntax कौन सा है?

**English:**
Which of the following is the correct AngularJS syntax?

* (A) `<div ng-app=""> ... </div>`
* (B) `<div nk-app=""> ... </div>`
* (C) `<div nc-init=""> ... </div>`
* (D) None of the above

---

### Q43. Angular Module Syntax

**Hindi:**
Angular Module के लिए सही syntax कौन सा है?

**English:**
Which is the correct syntax for Angular Module?

* (A) `var app = angular.module("app_name", []);`
* (B) `var app = angular.modules("app_name");`
* (C) `var app = angular.module();`
* (D) `var app = new module();`

---

### Q44. AngularJS Expressions

**Hindi:**
AngularJS Expressions के बारे में निम्नलिखित में से कौन सही है?

**English:**
Which of the following is true about AngularJS expressions?

* (A) Expressions behave like ng-bind directive
* (B) Expressions bind application data to HTML
* (C) Expressions are written inside {{expression}}
* (D) All of these

---

### Q45. Printing UserName

**Hindi:**
नीचे दिए गए code में UserName का मान कैसे print करेंगे?

```html
<div ng-app="" ng-init="firstName='John'">
    <p>Input something in the input box:</p>
    <p>Name: <input type="text" ng-model="UserName"></p>
    <p>You wrote: ________ </p>
</div>
```

**English:**
How will you print the value of UserName?

* (A) UserName
* (B) {{UserName}}
* (C) {UserName}
* (D) {_UserName}

---

### Q46. Form Directive

**Hindi:**
निम्न में से कौन सा directive form का उपयोग करने की अनुमति देता है?

**English:**
Which directive allows one to use a form?

* (A) ng-app
* (B) ng-form
* (C) ng-controller
* (D) ng-bind

---

### Q47. Correct Expression

**Hindi:**
निम्नलिखित में से कौन सा expression सही है?

**English:**
Which of the following expressions is correct?

* (A) { expression }
* (B) [{ expression }]
* (C) _expression
* (D) {{ expression }}

---

### Q48. AngularJS Framework

**Hindi:**
AngularJS एक ________ है।

**English:**
AngularJS is a ________.

* (A) HTML Framework
* (B) .NET Framework
* (C) JavaScript Framework
* (D) Oracle Framework

---

### Q49. AngularJS Module

**Hindi:**
AngularJS में Module क्या है?

**English:**
What is a module in AngularJS?

* (A) Expression
* (B) Application
* (C) Element
* (D) None of the above

---

### Q50. Starting AngularJS Application

**Hindi:**
AngularJS Application को प्रारंभ करने के लिए किस directive का उपयोग किया जाता है?

**English:**
Which directive is used to start an AngularJS application?

* (A) ng-repeat
* (B) ng-init
* (C) ng-app
* (D) ng-model

---

### Q51. Directive Prefix

**Hindi:**
निम्नलिखित में से किसका प्रयोग directives के prefix के रूप में किया जा सकता है?

**English:**
Which of the following can be used as a prefix for directives?

* (A) data
* (B) ng-
* (C) Both (A) and (B)
* (D) None of the above

---

### Q52. Data Binding Directive

**Hindi:**
________ HTML controls के values को application data से bind करता है।

**English:**
________ binds the value of HTML controls to application data.

* (A) ng-app
* (B) ng-init
* (C) ng-model
* (D) ng-controller

---

### Q53. Invalid Statement About AngularJS Expressions

**Hindi:**
AngularJS Expressions के बारे में अमान्य कथन की पहचान करें।

**English:**
Identify the invalid statement about AngularJS Expressions.

* (A) Written inside double braces {{expression}}
* (B) Written inside a directive ng-bind="expression"
* (C) Returns result exactly where expression is written
* (D) AngularJS expressions are different from JavaScript expressions

---

### Q54. ng-repeat Directive

**Hindi:**
AngularJS में ng-repeat directive के बारे में क्या सही नहीं है?

**English:**
What is NOT true about ng-repeat directive in AngularJS?

* (A) Repeats an HTML element
* (B) Clones HTML elements once for each item in a collection
* (C) Used on an array of objects
* (D) Defines initial values for an AngularJS application

# JavaScript & AngularJS Question Bank – Answer Key


```text
1-C   2-B   3-A   4-A   5-A
6-B   7-B   8-D   9-C   10-A
11-A  12-D  13-A  14-D  15-A
16-D  17-B  18-B  19-D  20-D
21-A  22-B  23-D  24-C  25-B
26-D  27-A  28-C  29-C  30-B
31-D  32-C  33-B  34-D

35-D  36-A  37-A  38-D  39-B
40-C  41-A  42-A  43-A  44-D
45-B  46-B  47-D  48-C  49-B
50-C  51-C  52-C  53-D  54-D
```



# JavaScript & AngularJS Practice Set - 2

## Total Questions: 50

---

# JavaScript Questions

### Q1. Constant Variable

**Hindi:**
JavaScript में स्थिर (Constant) वेरिएबल घोषित करने के लिए किस कीवर्ड का उपयोग किया जाता है?

**English:**
Which keyword is used to declare a constant variable in JavaScript?

* (A) let
* (B) var
* (C) const
* (D) static



---

### Q2. Data Type

**Hindi:**
निम्नलिखित में से कौन सा JavaScript का वैध डेटा टाइप है?

**English:**
Which of the following is a valid JavaScript data type?

* (A) float
* (B) character
* (C) boolean
* (D) decimal



---

### Q3. typeof Operator

**Hindi:**
निम्न कोड का आउटपुट क्या होगा?

```javascript
console.log(typeof "Hello");
```

**English:**
What will be the output?

* (A) text
* (B) string
* (C) object
* (D) char



---

### Q4. Assignment Operator

**Hindi:**
Assignment के लिए किस ऑपरेटर का उपयोग किया जाता है?

**English:**
Which operator is used for assignment?

* (A) ==
* (B) ===
* (C) =
* (D) !=



---

### Q5. Console Output

**Hindi:**
ब्राउज़र के Console में आउटपुट दिखाने के लिए किस method का उपयोग किया जाता है?

**English:**
Which method displays output in browser console?

* (A) document.write()
* (B) alert()
* (C) console.log()
* (D) print()



---

### Q6. Loop

**Hindi:**
निम्नलिखित में से कौन सा loop कम से कम एक बार execute होता है?

**English:**
Which loop executes at least once?

* (A) for
* (B) while
* (C) do...while
* (D) foreach



---

### Q7. Comments

**Hindi:**
Single-line comment के लिए किस symbol का उपयोग किया जाता है?

**English:**
Which symbol is used for single-line comments?

* (A) <!-- -->
* (B) //
* (C) /*
* (D) #



---

### Q8. JavaScript

**Hindi:**
JavaScript क्या है?

**English:**
JavaScript is a:

* (A) Markup Language
* (B) Programming Language
* (C) Database
* (D) Operating System



---

### Q9. parseInt()

**Hindi:**
String को Integer में बदलने के लिए किस function का उपयोग किया जाता है?

**English:**
Which function converts string to integer?

* (A) parseInt()
* (B) toString()
* (C) parseFloat()
* (D) Integer()



---

### Q10. Document Object

**Hindi:**
वर्तमान वेब पेज को कौन सा object represent करता है?

**English:**
Which object represents the current webpage?

* (A) navigator
* (B) window
* (C) document
* (D) history



---

### Q11. Click Event

**Hindi:**
किस event का उपयोग mouse click पहचानने के लिए किया जाता है?

**English:**
Which event occurs when user clicks an element?

* (A) onload
* (B) onchange
* (C) onclick
* (D) onsubmit



---

### Q12. Equality Operator

**Hindi:**
निम्न कोड का आउटपुट क्या होगा?

```javascript
var x = 5;
var y = "5";
console.log(x == y);
```

**English:**
What is the output?

* (A) true
* (B) false
* (C) error
* (D) undefined



---

### Q13. Array Method

**Hindi:**
Array के अंतिम element को हटाने के लिए किस method का उपयोग किया जाता है?

**English:**
Which method removes last element from an array?

* (A) shift()
* (B) pop()
* (C) push()
* (D) delete()



---

### Q14. Array Method

**Hindi:**
Array के अंत में element जोड़ने के लिए किस method का उपयोग किया जाता है?

**English:**
Which method adds element at end of array?

* (A) push()
* (B) pop()
* (C) shift()
* (D) splice()



---

### Q15. String Concatenation

**Hindi:**
निम्न कोड का आउटपुट क्या होगा?

```javascript
console.log(10 + "5");
```

**English:**
What will be the output?

* (A) 15
* (B) 105
* (C) Error
* (D) 10



---

### Q16.

**Hindi:**
Function बनाने के लिए कौन सा keyword उपयोग किया जाता है?

**English:**
Which keyword is used to define a function?

* (A) method
* (B) define
* (C) function
* (D) func



---

### Q17.

**Hindi:**
Loop को रोकने के लिए किस statement का उपयोग किया जाता है?

**English:**
Which statement is used to stop loop execution?

* (A) continue
* (B) stop
* (C) break
* (D) return



---

### Q18.

**Hindi:**
ID द्वारा element प्राप्त करने के लिए कौन सा method उपयोग किया जाता है?

**English:**
Which method is used to select element by ID?

* (A) getElementById()
* (B) queryById()
* (C) getId()
* (D) getElements()



---

### Q19.

**Hindi:**
`typeof null` का परिणाम क्या होगा?

**English:**
What is the result of `typeof null`?

* (A) null
* (B) object
* (C) undefined
* (D) string



---

### Q20.

**Hindi:**
JSON String को Object में बदलने के लिए किस method का उपयोग किया जाता है?

**English:**
Which method converts JSON string into object?

* (A) JSON.parse()
* (B) JSON.stringify()
* (C) parseJSON()
* (D) objectJSON()



---

### Q21.

**Hindi:**
Object को JSON String में बदलने के लिए किस method का उपयोग किया जाता है?

**English:**
Which method converts object into JSON string?

* (A) JSON.object()
* (B) JSON.parse()
* (C) JSON.stringify()
* (D) stringify()



---

### Q22.

**Hindi:**
कौन सा operator value और datatype दोनों की तुलना करता है?

**English:**
Which operator checks both value and type?

* (A) ==
* (B) =
* (C) ===
* (D) !=



---

### Q23.

**Hindi:**
Array elements को String में जोड़ने के लिए किस method का उपयोग किया जाता है?

**English:**
Which array method joins elements into string?

* (A) split()
* (B) join()
* (C) concat()
* (D) merge()



---

### Q24.

**Hindi:**
Block-scoped variable बनाने के लिए किस keyword का उपयोग किया जाता है?

**English:**
Which keyword creates block-scoped variable?

* (A) var
* (B) let
* (C) global
* (D) static



---

### Q25.

**Hindi:**
OK और Cancel बटन वाला popup दिखाने के लिए कौन सा method उपयोग किया जाता है?

**English:**
Which method displays popup with OK and Cancel buttons?

* (A) alert()
* (B) prompt()
* (C) confirm()
* (D) popup()



### Q26. Navigator Object

**Hindi:**
ब्राउज़र की जानकारी किस object में संग्रहित होती है?

**English:**
Which object contains browser information?

* (A) navigator
* (B) history
* (C) screen
* (D) document



---

### Q27. Boolean Conversion

**Hindi:**
निम्न का आउटपुट क्या होगा?

```javascript
Boolean(1)
```

**English:**
What is the output of:

```javascript
Boolean(1)
```

* (A) false
* (B) true
* (C) 1
* (D) Error



---

### Q28. Page Load Event

**Hindi:**
जब वेब पेज पूरी तरह लोड हो जाता है तब कौन सा event execute होता है?

**English:**
Which event occurs when page finishes loading?

* (A) onclick
* (B) onload
* (C) onchange
* (D) onsubmit



---

### Q29. Array Method

**Hindi:**
Array के पहले element को हटाने के लिए किस method का उपयोग किया जाता है?

**English:**
Which method removes the first array element?

* (A) pop()
* (B) shift()
* (C) splice()
* (D) push()



---

### Q30. Script Tag

**Hindi:**
JavaScript कोड किस tag के अंदर लिखा जाता है?

**English:**
JavaScript code can be written inside:

* (A) `<script>`
* (B) `<javascript>`
* (C) `<js>`
* (D) `<code>`



---

# AngularJS Questions

### Q31. AngularJS Organization

**Hindi:**
AngularJS का विकास किस कंपनी द्वारा किया गया?

**English:**
AngularJS is maintained by:

* (A) Facebook
* (B) Google
* (C) Microsoft
* (D) Oracle



---

### Q32. ng-app Directive

**Hindi:**
AngularJS Application प्रारंभ करने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive initializes AngularJS application?

* (A) ng-model
* (B) ng-repeat
* (C) ng-app
* (D) ng-bind



---

### Q33. ng-model Directive

**Hindi:**
HTML controls को application data से bind करने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive binds data to HTML controls?

* (A) ng-model
* (B) ng-app
* (C) ng-repeat
* (D) ng-init



---

### Q34. ng-repeat Directive

**Hindi:**
HTML elements को बार-बार प्रदर्शित करने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive repeats HTML elements?

* (A) ng-model
* (B) ng-repeat
* (C) ng-bind
* (D) ng-app



---

### Q35. AngularJS Expression

**Hindi:**
AngularJS Expressions किसके अंदर लिखे जाते हैं?

**English:**
AngularJS expressions are written inside:

* (A) (( ))
* (B) {{ }}
* (C) [[ ]]
* (D) << >>



---

### Q36. ng-init Directive

**Hindi:**
Application data को initialize करने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive initializes application data?

* (A) ng-init
* (B) ng-app
* (C) ng-repeat
* (D) ng-view



---

### Q37. Uppercase Filter

**Hindi:**
Text को uppercase में बदलने के लिए कौन सा filter उपयोग किया जाता है?

**English:**
Which filter converts text to uppercase?

* (A) uppercase
* (B) upper
* (C) capital
* (D) textUpper



---

### Q38. ng-bind Directive

**Hindi:**
HTML content को bind करने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive binds HTML content?

* (A) ng-model
* (B) ng-bind
* (C) ng-repeat
* (D) ng-form



---

### Q39. MVC Architecture

**Hindi:**
AngularJS किस architecture को follow करता है?

**English:**
AngularJS follows:

* (A) MVC
* (B) Waterfall
* (C) Spiral
* (D) RAD



---

### Q40. HTTP Service

**Hindi:**
HTTP Requests भेजने के लिए कौन सी service उपयोग की जाती है?

**English:**
Which service is used for HTTP requests?

* (A) $route
* (B) $scope
* (C) $http
* (D) $window



---

### Q41. Form Directive

**Hindi:**
Form बनाने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive is used for forms?

* (A) ng-form
* (B) ng-repeat
* (C) ng-view
* (D) ng-switch



---

### Q42. Filter Symbol

**Hindi:**
AngularJS में filter के लिए कौन सा symbol उपयोग किया जाता है?

**English:**
Which symbol is used for filters?

* (A) |
* (B) ||
* (C) &
* (D) %



---

### Q43. Scope Object

**Hindi:**
Controller और View के बीच data share करने के लिए कौन सा object उपयोग किया जाता है?

**English:**
Which object connects controller and view?

* (A) $scope
* (B) $http
* (C) $route
* (D) $window



---

### Q44. ng-show Directive

**Hindi:**
HTML elements को show/hide करने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive shows/hides elements?

* (A) ng-show
* (B) ng-repeat
* (C) ng-model
* (D) ng-bind



---

### Q45. Angular Module

**Hindi:**
AngularJS में module बनाने के लिए कौन सा method उपयोग किया जाता है?

**English:**
Which method is used to create AngularJS module?

* (A) createModule()
* (B) angular.module()
* (C) module.create()
* (D) ng-module()



---

### Q46. Angular Controller

**Hindi:**
AngularJS में Controller को define करने के लिए कौन सा method उपयोग किया जाता है?

**English:**
Which method is used to define a controller?

* (A) angular.scope()
* (B) app.controller()
* (C) app.module()
* (D) ng-controller()



---

### Q47. Lowercase Filter

**Hindi:**
Text को lowercase में बदलने के लिए कौन सा filter उपयोग किया जाता है?

**English:**
Which filter converts text to lowercase?

* (A) uppercase
* (B) currency
* (C) lowercase
* (D) number



---

### Q48. Data Binding

**Hindi:**
AngularJS की सबसे महत्वपूर्ण विशेषता क्या है?

**English:**
Which is a key feature of AngularJS?

* (A) File Handling
* (B) Two-Way Data Binding
* (C) Database Creation
* (D) Networking



---

### Q49. ng-controller Directive

**Hindi:**
Controller को HTML element से जोड़ने के लिए कौन सा directive उपयोग किया जाता है?

**English:**
Which directive attaches controller to HTML element?

* (A) ng-controller
* (B) ng-app
* (C) ng-init
* (D) ng-bind



---

### Q50. Currency Filter

**Hindi:**
Currency format में value दिखाने के लिए कौन सा filter उपयोग किया जाता है?

**English:**
Which filter is used to display currency values?

* (A) uppercase
* (B) lowercase
* (C) currency
* (D) date



---

# Answer Key (Q1–Q50)

```text
1-C   2-C   3-B   4-C   5-C
6-C   7-B   8-B   9-A   10-C
11-C  12-A  13-B  14-A  15-B
16-C  17-C  18-A  19-B  20-A
21-C  22-C  23-B  24-B  25-C
26-A  27-B  28-B  29-B  30-A

31-B  32-C  33-A  34-B  35-B
36-A  37-A  38-B  39-A  40-C
41-A  42-A  43-A  44-A  45-B
46-B  47-C  48-B  49-A  50-C
```



---
>>>>>>> 9dcb0bb487c355d07f6e580f2e73146cfb6242b2
