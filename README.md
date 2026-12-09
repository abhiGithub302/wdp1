## Unit 6 — JavaScript and Angular JS

### Table of Contents

- [6.1. Introduction to JavaScript](#61-introduction-to-javascript)
  - [Real-Life Examples](#real-life-example)
  - [Daily Life Examples](#daily-life-examples)
  - [Uses of JavaScript](#uses-of-javascript)
- [6.2. Features of JavaScript](#62-features-of-javascript)
- [6.3. Variables in JavaScript](#63-variables-in-javascript)
  - [6.3.1. var Keyword](#631-var-keyword)
  - [6.3.2. let Keyword](#632-let-keyword)
  - [6.3.3. const Keyword](#633-const-keyword)
  - [6.3.4. Difference Between var, let and const](#634-difference-between-var-let-and-const)
  - [6.3.5. Variable Naming Conventions in JavaScript](#635-variable-naming-conventions-in-javascript)
  - [6.3.6. Comments in JavaScript](#636-comments-in-javascript)
  - [6.3.7. Identifiers in JavaScript](#637-identifiers-in-javascript)
  - [6.3.8. JavaScript Keywords](#638-javascript-keywords)
- [6.4. Embedding JavaScript in an HTML Document](#64-embedding-javascript-in-an-html-document)
  - [6.4.1. JavaScript Code Inside the head Tag](#641-javascript-code-inside-head-tag)
  - [6.4.2. JavaScript Code Inside the body Tag](#642-javascript-code-inside-body-tag)
  - [6.4.3. External JavaScript](#643-external-javascript-using-external-file)
- [6.5. Data Types in JavaScript](#65-data-types-in-javascript)
  - [Primitive Data Types](#primitive-data-types)
- [6.6. typeof Operator](#66-typeof-operator)
- [6.7. Dynamic Typing](#67-dynamic-typing)
- [6.8. JavaScript Operators](#68-javascript-operators)
  - [6.8.1. Arithmetic Operators](#681-arithmetic-operators)
  - [6.8.2. Assignment Operators](#682-assignment-operators)
  - [6.8.3. Comparison Operators](#683-comparison-operators)
  - [6.8.4. Logical Operators](#684-logical-operators)
    - [Logical Operators Summary](#logical-operators-summary)
  - [6.8.5. Increment and Decrement Operators](#685-increment-and-decrement-operators)
  - [6.8.6. Bitwise Operators](#686-bitwise-operators)
    - [Bitwise Operators Summary](#bitwise-operators-summary)
  - [6.8.7. Ternary Operator](#687-ternary-operator)
  - [6.8.8. Type Operators](#688-type-operators)
- [6.9. JavaScript Control Statements](#69-javascript-control-statements)
  - [6.9.1. if Statement](#691-if-statement)
  - [6.9.2. if...else Statement](#692-ifelse-statement)
  - [6.9.3. if...else if...else Statement](#693-ifelse-ifelse-statement)
  - [6.9.4. Nested if Statement](#694-nested-if-statement)
  - [6.9.5. switch Statement](#695-switch-statement)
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
  - [Function Declaration](#1-function-declaration-function-definition)
  - [Function Parameters](#3-function-parameters)
  - [Return Statement](#5-return-statement)
  - [Function Expression](#7-function-expression)
  - [Arrow Functions](#9-arrow-functions-es6)
- [6.15. Objects and Arrays](#615-objects-and-arrays)
  - [6.15.1. Objects](#6151-objects)
  - [6.15.2. Arrays](#6152-arrays)
  - [Array Methods](#basic-array-methods)
- [6.16. JavaScript Popup Boxes](#616-javascript-popup-boxes)
  - [6.16.1. Alert Box](#6161-alert-box)
  - [6.16.2. Confirm Box](#6162-confirm-box)
  - [6.16.3. Prompt Box](#6163-prompt-box)

---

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

## 6.3.1 `var` Keyword

The `var` keyword is used to declare a variable. It allows **redeclaration** and **reassignment** of the same variable.

### Features
- Function scoped
- Redeclaration allowed
- Reassignment allowed

### Example
```javascript
var age = 25;
document.write("Initial Age: " + age + "<br>");

var age = 30;  // Redeclaration
document.write("After Redeclaration: " + age + "<br>");

age = 35;       // Reassignment
document.write("After Reassignment: " + age);
```

### Output:
```
Initial Age: 25
After Redeclaration: 30
After Reassignment: 35
```

---

## 6.3.2 `let` Keyword

The `let` keyword is used to declare variables whose values **can be changed later**. It **does not allow redeclaration** within the same scope.

### Features
- Block scoped
- Redeclaration not allowed in the same scope
- Reassignment allowed

### Example
```javascript
let city = "Lucknow";
document.write("Initial City: " + city + "<br>");

city = "Kanpur";  // Reassignment
document.write("Updated City: " + city);

//redeclaration not allow --->throw error
let city="gkp"
document.write(city);
```

### Output:
```
Initial City: Lucknow
Updated City: Kanpur
```

---

## 6.3.3 `const` Keyword

The `const` keyword is used to declare a variable whose value **cannot be reassigned** after declaration. It must be **initialized at the time of declaration**.

### Features
- Block scoped
- Redeclaration not allowed in the same scope
- Reassignment not allowed

### Example
```javascript
const PI = 3.14;
document.write("Value of PI: " + PI + "<br>");

const days = 7;
document.write("Days in a Week: " + days);
```

### Output:
```
Value of PI: 3.14
Days in a Week: 7
```

---

## 6.3.4. Difference Between var, let and const

| Feature       | var      | let         | const       |
| ------------- | -------- | ----------- | ----------- |
| Scope         | Function | Block       | Block       |
| Redeclaration | Allowed  | Not Allowed | Not Allowed |
| Reassignment  | Allowed  | Allowed     | Not Allowed |


## 6.3.5 Variable Naming Conventions in JavaScript

**Variable naming conventions** are rules and guidelines used to give **meaningful names** to variables. Good variable names make code **easier to read, understand, and maintain**.

---

### Rules for Naming Variables

1. A variable name can contain **letters, digits, underscores (`_`), and dollar signs (`$`)**.
2. A variable name **cannot start with a digit**.
3. **Spaces are not allowed** in variable names.
4. **JavaScript keywords** such as `let`, `var`, `if`, and `return` cannot be used as variable names.
5. Variable names are **case-sensitive**. For example, `age` and `Age` are different variables.
6. Use **meaningful names** that describe the stored value.
7. Use **camelCase** for variable names containing multiple words.

---

### Examples

```javascript
// Valid variable names
let age = 25;
let studentName = "Abhi";
let totalMarks = 450;
let _count = 10;
let $price = 500;

// Invalid variable names
// let 2name = "Abhi";       // Starts with a digit
// let student name = "Abhi"; // Contains space
// let let = 10;              // Reserved keyword
```

---

## 6.3.6. Comments in JavaScript

Comments are used to explain code, provide information, or make code easier to understand. Comments are ignored by the JavaScript interpreter and do not affect program execution.

JavaScript supports two types of comments.

### 1. Single-Line Comment

A single-line comment starts with `//`. It is used to write a comment on one line.

**Example:**

```javascript
// Store student name
let name = "Abhi";

document.write(name);
```

### 2. Multi-Line Comment

A multi-line comment starts with `/*` and ends with `*/`. It is used to write comments across multiple lines.

**Example:**

```javascript
/*
This program stores student details
and displays the student's name.
*/
let name = "Abhi";

document.write(name);
```

---

## 6.3.7. Identifiers in JavaScript

An **identifier** is the name given to a variable, function, object, or other programming element to identify it in a JavaScript program.

For example, in `let studentName = "Abhi";`, `studentName` is an identifier.

---

## 6.3.8. JavaScript Keywords

JavaScript keywords are reserved words that have predefined meanings in the language. They are used to perform specific operations and cannot be used as identifiers.

### List of JavaScript Keywords

| Keyword | Keyword | Keyword | Keyword |
| --- | --- | --- | --- |
| `var` | `let` | `const` | `if` |
| `else` | `switch` | `case` | `default` |
| `for` | `while` | `do` | `break` |
| `continue` | `function` | `return` | `try` |
| `catch` | `finally` | `throw` | `new` |
| `class` | `extends` | `super` | `this` |
| `import` | `export` | `from` | `as` |
| `in` | `of` | `instanceof` | `typeof` |
| `void` | `delete` | `with` | `yield` |
| `async` | `await` | `static` | `get` |
| `set` | `true` | `false` | `null` |
| `debugger` | `enum` | `implements` | `interface` |
| `package` | `private` | `protected` | `public` |

---

## 6.4. Embedding JavaScript in an HTML Document

There are three main ways to include JavaScript in an HTML document:

## 6.4.1. JavaScript Code Inside `<head>` Tag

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

## 6.4.2. JavaScript Code Inside `<body>` Tag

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

## 6.4.3. External JavaScript (Using External File)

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



# 6.5 Data Types in JavaScript

A **data type** defines the type of value a variable stores. JavaScript supports different data types to store numbers, text, true/false values, and other kinds of data.

---

## Primitive Data Types(it is used to  store single value)

### 1. Number
Used to store numeric values, including **integers** and **decimal numbers**.

```javascript
let age = 25;
let price = 99.50;

document.write(age + "<br>");
document.write(price);
```

**Output:**
```
25
99.5
```

---

### 2. String
Used to store text. Strings are written inside **single quotes** or **double quotes**.

```javascript
let name = "Abhi";
let city = 'Gorakhpur';

document.write(name + "<br>");
document.write(city);
```

**Output:**
```
Abhi
Gorakhpur
```

---

### 3. Boolean
Stores only two values: **true** or **false**. It is commonly used in conditions.

```javascript
let isPassed = true;
let isAdult = false;

document.write(isPassed + "<br>");
document.write(isAdult);
```

**Output:**
```
true
false
```

---

### 4. Undefined
Occurs when a variable is **declared but no value is assigned** to it.

```javascript
let marks;

document.write(marks);
document.write("<br>");
document.write(typeof marks);
```

**Output:**
```
undefined
undefined
```

---

### 5. Null
Represents an **intentionally empty value**. It is used when we want to indicate that a variable has no value.

```javascript
let result = null;

document.write(result);
document.write("<br>");
document.write(typeof result);
```

**Output:**
```
null
object
```

> **Note:** In JavaScript, `typeof null` returns `"object"`. This is a historical behavior of JavaScript.

---

### 6. BigInt
Used to store **very large integer values** that exceed the safe range of the `Number` data type. A number is written with `n` at the end to create a BigInt.

```javascript
let population = 12345678901234567890n;

document.write(population);
document.write("<br>");
document.write(typeof population);
```

**Output:**
```
12345678901234567890
bigint
```

---

### 7. Symbol
Used to create **unique identifiers**. Even if two symbols have the same description, they are **different values**.

```javascript
let id1 = Symbol("id");
let id2 = Symbol("id");

document.write(id1 === id2);
```

**Output:**
```
false
```

---
## 6.5.2 Non-Primitive Data Types

**Non-primitive data types** are used to store **collections of values** or **structured data**. They can contain multiple values or properties in a single variable.

**Examples:**
- Object
- Array
- Function

---

# 6.6 `typeof` Operator

The `typeof` operator is used to determine the **data type** of a value or variable. It returns the data type as a string.

### Example
```javascript
let name = "Abhi";
let age = 25;
let isPassed = true;

document.write(typeof name + "<br>");
document.write(typeof age + "<br>");
document.write(typeof isPassed);
```

**Output:**
```
string
number
boolean
```

---

## Common `typeof` Results
```
| Value             | `typeof` Result |
|-------------------|-----------------|
| `25`             | `number`        |
| `"Hello"`        | `string`        |
| `true`           | `boolean`       |
| `undefined`       | `undefined`     |
| `null`           | `object`        |
| `123n`            | `bigint`        |
| `Symbol("id")`    | `symbol`        |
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

## 6.8.1. Arithmetic Operators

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

## 6.8.2. Assignment Operators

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

## 6.8.3. Comparison Operators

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

## 6.8.4. Logical Operators

Used to combine two or more boolean expression or conditions.

| Operator | Description |   |            |
| -------- | ----------- | - | ---------- |
| `&&`     | Logical AND |   |            |
| `\|\|`     | Logical OR  |   |            |
| `!`      | Logical NOT |   |            |

### Logical Operators Summary

- **AND (`&&`):** Sabhi conditions true hone par hi result `true` aata hai. Agar ek bhi condition false ho, to result `false` hota hai.
- **OR (`||`):** Kisi bhi ek condition ke true hone par result `true` aata hai. Sabhi conditions false hone par hi result `false` hota hai.
- **NOT (`!`):** Condition ke result ko reverse kar deta hai. Agar result `true` hai to `false` ho jayega, aur agar `false` hai to `true` ho jayega.

```javascript
console.log(true && true); // true
console.log(true && false); // false
console.log(true || false); // true 
console.log(false || false); // false
console.log(!true); // false
console.log(!false); // true
```

---
## 6.8.5 JavaScript Truthy and Falsy Values

JavaScript automatically converts **non-Boolean values** into Boolean values when evaluating a condition. This conversion is called **truthy and falsy conversion**.

---

## 1. Truthy and Falsy Values

### Falsy Values

These values behave like `false` in logical operations:
```
| Value                | Boolean Conversion |
|----------------------|------------------|
|  false               |  false           |
|   0                  |  false           |
| " "  (empty string)  |  false           |
|  null                |  false           |
|  undefined            | false           |
|  NaN                  | false           |
```
> **Everything else is generally Truthy**,

---

## 2. How `&&` works with non-Boolean values

The `&&` operator checks the **first value**.

- If the first value is **Falsy**, it returns the **first value** without checking the second.
- If the first value is **Truthy**, it returns the **second value**.

```javascript
console.log("Hello" && 100);
console.log(0 && "Hello");
console.log(true && "JavaScript");
```

**Output:**
```
100
0
JavaScript
```

### Why?
- `"Hello"` is **truthy**, so it returns the **second value** `100`.
- `0` is **falsy**, so it returns `0` immediately.
- `true` is **truthy**, so it returns `"JavaScript"`.
## 6.8.5. Increment and Decrement Operators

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


## 6.8.6. Bitwise Operators

Bitwise operators work on the binary representation of numbers.

| Operator | Description | Example |
| -------- | ----------- | ------- |
| `&` | Bitwise AND | `true & false` → `0` |
| `\|` | Bitwise OR | `true \| false` → `1` |
| `^` | Bitwise XOR | `true ^ false` → `1` |
| `~` | Bitwise NOT | `~false` → `-1` |
| `<<` | Left Shift | `true << 2` → `4` |
| `>>` | Right Shift | `true >> 1` → `0` |
| `>>>` | Unsigned Right Shift | `false >>> 1` → `0` |

### Bitwise Operators Summary

- **Bitwise AND (`&`):** Dono bits `1` hone par hi result `1` aata hai; otherwise `0`.
- **Bitwise OR (`|`):** Kisi bhi ek bit ke `1` hone par result `1` aata hai; dono `0` hone par `0`.
- **Bitwise XOR (`^`):** Dono bits different hone par result `1` aata hai; same hone par `0`.
- **Bitwise NOT (`~`):** Sabhi bits ko reverse kar deta hai, yani `1` ko `0` aur `0` ko `1`.
- **Left Shift (`<<`):** Bits ko left side shift karta hai, right side mein zeros add hote hain.
- **Right Shift (`>>`):** Bits ko right side shift karta hai, left side mein sign bit preserve hoti hai.
- **Unsigned Right Shift (`>>>`):** Bits ko right side shift karta hai aur left side mein zeros add karta hai.

### Example

```javascript
document.write((((10 == 20) & (20 == 33)) === 0) + "<br>");
document.write((((10 == 20) | (20 == 33)) === 0) + "<br>");
document.write((((10 == 20) ^ (20 == 33)) === 0) + "<br>");
document.write((~10) + "<br>");
document.write((10 << 2) + "<br>");
document.write((10 >> 2) + "<br>");
document.write((10 >>> 2) + "<br>");
```

**Output:**

```text
false
false
false
-11
40
2
2
```

> Bitwise operators are commonly used in low-level programming, performance optimizations, flags, permissions, and binary data manipulation.


## 6.8.7. Ternary Operator

A shorthand for `if...else`.

```javascript
let age = 18;

let result = age >= 18 ? "eligible for vote" : "not eligible for vote";

console.log(result); // eligible for vote
```

## 6.8.8. Type Operators

| Operator     | Description        |
| ------------ | ------------------ |
| `typeof`     | Returns data type  |


```javascript
console.log(typeof "Hello"); // string
console.log(typeof 100);     // number
```




## 6.9. JavaScript Control Statements

Control statements allow a program to make decisions and execute different blocks of code based on conditions.


---

## 6.9.1. if Statement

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

## 6.9.2. if...else Statement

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

## 6.9.3. if...else if...else Statement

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

## 6.9.4. Nested if Statement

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

## 6.9.5. switch Statement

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

# Three Parts of a `for` Loop

1. **Initialization:** Sets the starting value of the loop variable.
2. **Condition:** Checks whether the loop should continue.
3. **Update:** Increases or decreases the loop variable after each iteration.

---

### Example

```javascript
for(let i = 1; i <= 5; i++)
{
    document.write(i + "<br>");
}
```

---

## while Loop

The while loop is used to execute a block of code repeatedly as long as the given condition is true.

It is useful when we do not know in advance how many times the loop will execute.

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

## 1. Introduction to Functions

A **Function** is a block or group of statements that performs a **specific task**. It allows us to write code once and execute it whenever required.

Functions make the program:
- **Reusable:** We can use the same code multiple times.
- **Easy to Maintain:** Changes can be made in one place.
- **Less Repetitive:** Avoids writing the same code again and again.
- **Easy to Understand:** Divides a large program into smaller parts.

### Real-Life Example:

Suppose we have a **washing machine**. Whenever we press the **Start** button, it performs several tasks like filling water, washing clothes and rinsing.

Similarly, a JavaScript function contains a group of statements that execute when we **call** that function.

---

## 2. Defining and Calling a Function

- **Defining a Function:** Creating a function with a name and writing the statements inside it is called defining a function.
- **Calling a Function:** Executing a function by using its name followed by parentheses `()` is called calling a function.

### Syntax:
```javascript
function functionName() {
    // Code to be executed
}
```

### Example:
```javascript
// Defining function
function sayHello() {
    document.write("Hello, Welcome!");
}

// Calling function
sayHello();
```

### Output:
```
Hello, Welcome!
```

### Explanation:
- `function` – Keyword used to define a function.
- `sayHello` – Name of the function.
- `()` – Parentheses used for parameters.
- `{ }` – Contains the function body.
- `sayHello()` – Calls or executes the function.

> **Important:** Function definition alone **does not execute** the code. We must **call** the function to execute it.

---

## 3. Calling a Function Using a Button

We can also call a JavaScript function when a user clicks an HTML button.

### Example:
```html
<html>
<body>

<script>
function msg() {
    alert("Hello! This is a message");
}
</script>

<input type="button" onclick="msg()" value="Call Function">

</body>
</html>
```

### Explanation:
- `msg()` – Defines a function named `msg`.
- `alert()` – Displays a popup message.
- `onclick` – Event that executes when the button is clicked.
- `msg()` inside `onclick` – Calls the function.

---

## 4. JavaScript Function Arguments

**Arguments** are the actual values passed to a function when calling it.

They allow us to provide different input values to the same function.

### Syntax:
```javascript
function functionName(parameter) {
    // Code to be executed
}

functionName(argument);
```

### Example:
```javascript
function getCube(number) {
    alert(number * number * number);
}

getCube(4);
```

### Output:
```
64
```

### Explanation:
- `number` – Parameter that receives the value.
- `4` – Argument passed while calling the function.
- `number * number * number` – Calculates the cube.
- `getCube(4)` – Calls the function with argument `4`.

> **Remember:**
> - **Parameter:** Variable written during function definition.
> - **Argument:** Actual value passed during function calling.

---

## 5. Function with Return Value

A function can return a value using the `return` keyword.

The returned value can be stored in a variable or used directly in another statement.

### Syntax:
```javascript
function functionName() {
    return value;
}
```

### Example:
```javascript
function getInfo() {
    return "JavaScript is a programming language";
}

document.write(getInfo());
```

### Output:
```
JavaScript is a programming language
```

### Explanation:
- `return` – Keyword used to send a value back from a function.
- `getInfo()` – Calls the function.
- `document.write()` – Displays the returned value on the webpage.

### Important Points:
- `return` sends a value back to the calling statement.
- After executing `return`, the function **stops**.
- A function can return numbers, strings, Boolean values, etc.

---

## 6. Adding Parameters to Functions

**Parameters** are variables specified inside the parentheses during function definition.

They are used to accept input values when a function is called.

### Example:
```javascript
function addition(a, b) {
    let sum = a + b;
    document.write(sum);
}

addition(10, 20);
```

### Output:
```
30
```

### Explanation:
- `a` and `b` are parameters.
- `10` and `20` are arguments.
- The function receives these values and performs addition.

We can call the same function with different arguments:
```javascript
addition(5, 3);
addition(10, 20);
addition(50, 50);
```

### Output:
```
8
30
100
```

---

## 7. Difference Between Parameter and Argument

| Parameter | Argument |
|---|---|
| Defined during function declaration. | Passed during function calling. |
| Acts as a variable. | Acts as an actual value. |
| Receives the input value. | Provides the input value. |
| Example: `a, b` | Example: `10, 20` |

---

## 8. Arrow Function in JavaScript (ES6)

An **Arrow Function** is a shorter and simpler way of writing a function in JavaScript. It was introduced in **ES6** (ECMAScript 2015).

Arrow functions use the **arrow symbol `=>`** instead of the `function` keyword.

### Syntax:
```javascript
const functionName = (parameters) => {
    // Code to be executed
};
```

### Example 1: Arrow Function Without Parameters
```javascript
const sayHello = () => {
    document.write("Hello, Welcome to JavaScript!");
};

sayHello();
```

### Output:
```
Hello, Welcome to JavaScript!
```

### Example 2: Arrow Function With Parameters
```javascript
const addition = (a, b) => {
    let sum = a + b;
    document.write(sum);
};

addition(10, 20);
```

### Output:
```
30
```

### Example 3: Arrow Function With Return Value
```javascript
const square = (number) => {
    return number * number;
};

document.write(square(5));
```

### Output:
```
25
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

## 6.15. Objects and Arrays


## 6.15.1. Objects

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

## 6.15.2. Arrays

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

## 6.16.1. Alert Box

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

## 6.16.2. Confirm Box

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

## 6.16.3. Prompt Box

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

---


