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
  - [1. Arithmetic Operators](#1-arithmetic-operators)
  - [2. Assignment Operators](#2-assignment-operators)
  - [3. Comparison Operators](#3-comparison-operators)
  - [4. Logical Operators](#4-logical-operators)
  - [5. Increment and Decrement Operators](#5-increment-and-decrement-operators)
  - [6. Bitwise Operators](#6-bitwise-operators)
  - [7. Ternary Operator](#7-ternary-operator)
  - [8. Type Operators](#8-type-operators)
* [6.9. JavaScript Control Statements (Decision Making)](#69-javascript-control-statements-decision-making)

  * [if Statement](#1-if-statement)
  * [if...else Statement](#2-ifelse-statement)
  * [if...else if...else Statement](#3-ifelse-ifelse-statement)
  * [Nested if...else Statement](#4-nested-ifelse-statement)
  * [if...else if Ladder](#5-ifelse-if-ladder)
  * [switch Statement](#6-switch-statement)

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

## 6.1. Introduction to JavaScript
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
## 6.2. Features of JavaScript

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

## 6.3. Variables in JavaScript

A variable is the name of a memory location where we can store data. OR  Variables are used to store data values.

### Syntax

```javascript
let name = "Abhi";
```

---

## 6.3.1. var Keyword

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

## 6.3.2. let Keyword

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

## 6.3.3. const Keyword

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

## 6.3.4. Difference Between var, let and const

| Feature       | var      | let         | const       |
| ------------- | -------- | ----------- | ----------- |
| Scope         | Function | Block       | Block       |
| Redeclaration | Allowed  | Not Allowed | Not Allowed |
| Reassignment  | Allowed  | Allowed     | Not Allowed |

---
## 6.4. Embedding JavaScript in an HTML Document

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



## 6.5. Data Types in JavaScript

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

## 6.6. typeof Operator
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

## 6.7. Dynamic Typing

JavaScript is a dynamically typed language.

A variable can store different types of values.

```javascript
let data = 10;

data = "Abhi";

data = true;

data = null;
```

---

## 6.8. JavaScript Operators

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




## 6.9. JavaScript Control Statements (Decision Making)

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

## 6.10. Loops in JavaScript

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

## 6.11. Difference Between Loops

| Feature                | for              | while           | do-while                |
| ---------------------- | ---------------- | --------------- | ----------------------- |
| Condition Check        | Before           | Before          | After                   |
| Executes At Least Once | No               | No              | Yes                     |
| Best For               | Fixed Iterations | Condition Based | One Mandatory Execution |

---

## 6.12. Jump Statements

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

## 6.13. Output Methods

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

## 6.14. JavaScript Functions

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

## 6.15. Creating Objects and Arrays in JavaScript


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
## 6.16. JavaScript Popup Boxes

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
