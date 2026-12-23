## Unit 6 — JavaScript and Angular JS

### Table of Contents

- [6.1. Introduction to JavaScript](#61-introduction-to-javascript)
  - [Real-Life Example](#real-life-example)
  - [Daily Life Examples](#daily-life-examples)
  - [Uses of JavaScript](#uses-of-javascript)
- [6.2. Features of JavaScript](#62-features-of-javascript)
- [6.3. Variables in JavaScript](#63-variables-in-javascript)
  - [6.3.1. `var` Keyword](#631-var-keyword)
  - [6.3.2. `let` Keyword](#632-let-keyword)
  - [6.3.3. `const` Keyword](#633-const-keyword)
  - [6.3.4. Difference Between var, let and const](#634-difference-between-var-let-and-const)
  - [6.3.5. Variable Naming Conventions in JavaScript](#635-variable-naming-conventions-in-javascript)
  - [6.3.6. Comments in JavaScript](#636-comments-in-javascript)
  - [6.3.7. Identifiers in JavaScript](#637-identifiers-in-javascript)
  - [6.3.8. JavaScript Keywords](#638-javascript-keywords)
- [6.4. Embedding JavaScript in an HTML Document](#64-embedding-javascript-in-an-html-document)
  - [6.4.1. JavaScript Code Inside the `<head>` Tag](#641-javascript-code-inside-head-tag)
  - [6.4.2. JavaScript Code Inside the `<body>` Tag](#642-javascript-code-inside-body-tag)
  - [6.4.3. External JavaScript](#643-external-javascript-using-external-file)
- [6.5. Data Types in JavaScript](#65-data-types-in-javascript)
  - [Primitive Data Types](#651-primitive-data-types)
  - [Non-Primitive Data Types](#652-non-primitive-data-types)
- [6.6. typeof Operator](#66-typeof-operator)
- [6.7. Dynamic Typing](#67-dynamic-typing)
- [6.8. JavaScript Operators](#68-javascript-operators)
  - [6.8.1. Arithmetic Operators](#681-arithmetic-operators)
  - [6.8.2. Assignment Operators](#682-assignment-operators)
  - [6.8.3. Comparison Operators](#683-comparison-operators)
  - [6.8.4. Logical Operators](#684-logical-operators)
  - [6.8.5. Truthy and Falsy Values](#685-javascript-truthy-and-falsy-values)
  - [6.8.5. Increment and Decrement Operators](#685-increment-and-decrement-operators)
  - [6.8.6. Bitwise Operators](#686-bitwise-operators)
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
  - [Introduction to Functions](#1-introduction-to-functions)
  - [Defining and Calling a Function](#2-defining-and-calling-a-function)
  - [Calling a Function Using a Button](#3-calling-a-function-using-a-button)
  - [Function Arguments](#4-javascript-function-arguments)
  - [Function with Return Value](#5-function-with-return-value)
  - [Adding Parameters to Functions](#6-adding-parameters-to-functions)
  - [Parameter and Argument](#7-difference-between-parameter-and-argument)
  - [Arrow Functions](#8-arrow-function-in-javascript-es6)
- [6.15. Objects and Arrays](#615-objects-and-arrays)
  - [6.15.1. Objects](#6151-objects)
  - [6.15.2. Arrays](#6152-arrays)
- [6.16. JavaScript Popup Boxes](#616-javascript-popup-boxes)
  - [6.16.1. Alert Box](#6161-alert-box)
  - [6.16.2. Confirm Box](#6162-confirm-box)
  - [6.16.3. Prompt Box](#6163-prompt-box)
- [7.0. Browser Object Model (BOM)](#70-browser-object-model-bom)
  - [7.1. Introduction to BOM](#71-introduction-to-bom)
  - [7.2. Window Object](#72-window-object)
  - [7.3. Methods of Window Object](#73-methods-of-window-object)
  - [7.4. Document Object Model (DOM)](#74-document-object-model-dom)
    - [7.4.1. Introduction to DOM](#741-introduction-to-dom)
    - [7.4.2. Methods of Document Object](#742-methods-of-document-object)
    - [7.4.3. Accessing Form Field Values](#743-accessing-form-field-values)
    - [7.4.4. `getElementById()` Method](#744-getelementbyid-method)
    - [7.4.5. `getElementsByName()` Method](#745-getelementsbyname-method)
    - [7.4.6. `innerHTML` Property](#746-innerhtml-property)
    - [7.4.7. Difference Between BOM and DOM](#747-difference-between-bom-and-dom)
- [8.0. JavaScript Events](#80-javascript-events)
  - [8.1. Introduction to Events](#81-introduction-to-events)
  - [8.2. Types of JavaScript Events](#82-types-of-javascript-events)
    - [8.2.1. Mouse Events](#821-mouse-events)
    - [8.2.2. Form Events](#822-form-events)
    - [8.2.3. Window and Document Events](#823-window-and-document-events)
  - [8.3. Important Points to Remember](#83-important-points-to-remember)
  - [8.4. JavaScript Form Validation](#84-javascript-form-validation)
    - [8.4.1. Introduction to Form Validation](#841-introduction-to-form-validation)
    - [8.4.2. Basic Form Validation](#842-basic-form-validation)
    - [8.4.3. Confirm Password Validation](#843-confirm-password-validation)
    - [8.4.4. Number Validation](#844-number-validation)
    - [8.4.5. Email Validation](#845-email-validation)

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

## 6.5.1. Primitive Data Types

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

An Array is a special type of object in JavaScript used to store multiple values in a single variable.

For example, instead of creating separate variables for five student names, we can store all names in one array.

```javascript
let students = ["Amit", "Rahul", "Priya", "Neha"];

document.write(students);
```

### Output

```text
Amit,Rahul,Priya,Neha
```

---

# Creating Arrays in JavaScript

There are three ways to create an array in JavaScript.

## 1. Using Array Literal

An array can be created by using square brackets `[]`. Values are separated by commas.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

document.write(fruits);
```

### Output

```text
Apple,Mango,Banana
```

---

## 2. Using Array Instance (new Array())

An array can also be created using the `new` keyword with the `Array()` object.

```javascript
let colors = new Array("Red", "Green", "Blue");

document.write(colors);
```

### Output

```text
Red,Green,Blue
```

---

## 3. Using Array Constructor

An array can be created by calling the `Array` constructor with the `new` keyword.

```javascript
let numbers = new Array(10, 20, 30, 40);

document.write(numbers);
```

### Output

```text
10,20,30,40
```

### Note

The second and third methods use the same `new Array()` syntax; they are not technically different creation methods. For beginners, the array literal method (`[]`) is generally recommended.

---

# Accessing Array Elements

Each value in an array is called an element. Elements are accessed using their index number. Array indexing starts from `0`.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

document.write(fruits[0] + "<br>");
document.write(fruits[1] + "<br>");
document.write(fruits[2]);
```

### Output

```text
Apple
Mango
Banana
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

## 7.0. Browser Object Model (BOM)

## 7.1 Introduction to BOM

The Browser Object Model (BOM) allows JavaScript to interact with the web browser.

The `window` object is the main object of BOM. It represents the browser window and is automatically created by the browser.

Using BOM, JavaScript can display messages, open new windows, access browser information and perform other browser-related operations.

### Main BOM Objects
```
| Object       | Description                                      |
|--------------|--------------------------------------------------|
| `window`     | Represents the browser window.                  |
| `document`   | Represents the HTML document.                    |
| `history`    | Provides access to browser history.             |
| `location`   | Provides information about the current URL.     |
| `navigator`  | Provides information about the browser.         |
| `screen`     | Provides information about the user's screen.   |
```
---

## 7.2 Window Object

The `window` object is the top-level object of BOM. It provides several methods to perform operations on the browser window.

**Important:** Writing `window.` before a window method is optional.

```javascript
window.alert("Welcome to NIELIT!");
```

The above statement can also be written as:

```javascript
alert("Welcome to NIELIT!");
```

Both statements perform the same operation.

---

## 7.3 Methods of Window Object
```
| Method           | Description                                                        |
|------------------|--------------------------------------------------------------------|
| `alert()`        | Displays a message box with an OK button.                          |
| `confirm()`      | Displays a message box with OK and Cancel buttons.                 |
| `prompt()`       | Displays a dialog box to accept user input.                        |
| `open()`         | Opens a new browser window or tab.                                 |
| `close()`        | Closes the current window, subject to browser restrictions.        |
| `setTimeout()`   | Executes a function once after a specified time.                   |
```
### Example: Using Window Methods

```html
<!DOCTYPE html>
<html>
<head>
    <title>BOM Example</title>

    <script>
        // Display message after 2 seconds
        function msg() {
            setTimeout(function() {
                alert("Welcome to NIELIT!");
            }, 2000);
        }

        // Open NIELIT website
        function openPage() {
            window.open("https://www.nielit.gov.in");
        }
    </script>
</head>
<body>

    <input type="button" value="Timer" onclick="msg()">

    <input type="button" value="Open Website" onclick="openPage()">

</body>
</html>
```

### Explanation

- `msg()` calls the `setTimeout()` method.
- `2000` represents 2000 milliseconds (2 seconds).
- The alert message appears after 2 seconds.
- `openPage()` opens the NIELIT website in a new window or tab.

---

## 7.4 Document Object Model (DOM)

### 7.4.1 Introduction to DOM

The Document Object Model (DOM) is a programming interface that represents an HTML document as a tree of objects.

JavaScript uses DOM to access and modify HTML elements, content, attributes and styles dynamically.

In simple words, DOM allows JavaScript to change the content and appearance of a webpage without manually editing the HTML code.

Example: Changing a heading when a user clicks a button.

---

### 7.4.2 Methods of Document Object

The `document` object provides different methods to access and modify HTML elements.
```
| Method                    | Description                                      |
|---------------------------|--------------------------------------------------|
| `write()`                 | Writes content directly into the document.      |
| `writeln()`               | Writes content followed by a newline character. |
| `getElementById()`        | Selects an element using its ID.                 |
| `getElementsByName()`     | Selects elements using their name.               |
| `getElementsByTagName()`  | Selects elements using their HTML tag name.      |
| `getElementsByClassName()`| Selects elements using their class name.         |
```
---

### 7.4.3 Accessing Form Field Values

JavaScript can access the value entered by a user in an HTML form.

#### Syntax

```javascript
document.formName.fieldName.value;
```

#### Example

```html
<!DOCTYPE html>
<html>
<body>

<script>
    function printvalue() {
        var name = document.form1.name.value;

        alert("Welcome: " + name);
    }
</script>

<form name="form1">
    Enter Name:
    <input type="text" name="name">

    <input type="button" value="Print Name"
           onclick="printvalue()">
</form>

</body>
</html>
```

#### Explanation

- `document` represents the HTML document.
- `form1` is the name of the form.
- `name` is the name of the input field.
- `value` retrieves the text entered by the user.
- `alert()` displays the entered name.

---

### 7.4.4 getElementById() Method

The `getElementById()` method selects an HTML element using its unique ID.

#### Syntax

```javascript
document.getElementById("elementID");
```

#### Example: Calculate the Square of a Number

```html
<!DOCTYPE html>
<html>
<body>

<script>
    function getsquare() {
        var n = document.getElementById("number").value;

        alert("Square = " + (n * n));
    }
</script>

Enter Number:
<input type="text" id="number">

<input type="button" value="Calculate Square"
       onclick="getsquare()">

</body>
</html>
```

#### Explanation

1. The user enters a number.
2. `getElementById("number")` selects the input field.
3. `.value` retrieves the entered number.
4. `n * n` calculates its square.
5. `alert()` displays the result.

---

### 7.4.5 getElementsByName() Method

The `getElementsByName()` method selects all HTML elements having the specified name.

#### Syntax

```javascript
document.getElementsByName("elementName");
```

#### Example: Count Radio Buttons

```html
<!DOCTYPE html>
<html>
<body>

<script>
    function totalelements() {
        var allgenders =
            document.getElementsByName("gender");

        alert("Total Genders: " + allgenders.length);
    }
</script>

Male:
<input type="radio" name="gender" value="male">

Female:
<input type="radio" name="gender" value="female">

<input type="button" value="Count"
       onclick="totalelements()">

</body>
</html>
```

#### Output

```text
Total Genders: 2
```

#### Explanation

- `getElementsByName("gender")` selects both radio buttons.
- `.length` returns the total number of selected elements.
- Therefore, the output is `2`.

---

### 7.4.6 innerHTML Property

The `innerHTML` property is used to get or change the HTML content inside an element.

#### Example: Change Paragraph Content

```html
<!DOCTYPE html>
<html>
<body>

<p id="demo">Old Text</p>

<script>
    document.getElementById("demo").innerHTML =
        "<b>New Text</b>";
</script>

</body>
</html>
```

#### Output

```text
New Text
```

#### Explanation

- `getElementById("demo")` selects the paragraph.
- `innerHTML` accesses its content.
- The old text is replaced with the new text.
- The `b` tag displays the new text in bold.

---

### 7.4.7 Difference Between BOM and DOM
```
| BOM (Browser Object Model)       | DOM (Document Object Model)          |
|----------------------------------|--------------------------------------|
| Browser Object Model             | Document Object Model                |
| Used to interact with the browser. | Used to interact with the webpage. |
| Main object is `window`.         | Main object is `document`.           |
| Provides browser-related features. | Provides document-related features. |
| Example: `alert()`               | Example: `getElementById()`          |
```
---


## 8.0. JavaScript Events

## 8.1 Introduction to Events

An event is an action or occurrence that happens in the browser due to user interaction or browser activity.

For example:

- Clicking a button.
- Moving the mouse over an element.
- Entering text in an input field.
- Submitting a form.
- Loading a webpage.

An event handler is a JavaScript instruction or function that executes when a particular event occurs.

### Example

```html
<input type="button" value="Click Me"
       onclick="alert('Welcome to NIELIT!')">
```

### Explanation

- `onclick` is an event handler.
- It executes when the user clicks the button.
- `alert()` displays a message.

---

## 8.2 Types of JavaScript Events

JavaScript events can be grouped into three main categories.

### 8.2.1 Mouse Events

Mouse events occur when the user performs an action using the mouse.
```
| Event       | Event Handler  | Description                                                |
|-------------|----------------|------------------------------------------------------------|
| Click       | `onclick`      | Occurs when the mouse is clicked on an element.            |
| Mouse Over  | `onmouseover`  | Occurs when the mouse pointer moves over an element.       |
| Mouse Out   | `onmouseout`   | Occurs when the mouse pointer leaves an element.           |
| Mouse Down  | `onmousedown`  | Occurs when a mouse button is pressed.                     |
| Mouse Up    | `onmouseup`    | Occurs when a mouse button is released.                    |
| Mouse Move  | `onmousemove`  | Occurs when the mouse pointer moves.                       |
```
#### Example: Mouse Events

```html
<!DOCTYPE html>
<html>
<body>

<!-- Click Event -->
<input type="button" value="Click Me"
       onclick="alert('Button Clicked!')">

<!-- Mouse Over Event -->
<p onmouseover="this.style.color='red'">
    Move the mouse over this text.
</p>

<!-- Mouse Out Event -->
<p onmouseout="this.style.color='blue'">
    Move the mouse away from this text.
</p>

</body>
</html>
```

#### Explanation

- `onclick` displays a message when the button is clicked.
- `onmouseover` changes the text colour to red.
- `onmouseout` changes the text colour to blue when the pointer leaves.

---

### 8.2.2 Form Events

Form events occur when a user interacts with HTML form elements such as input fields, buttons and forms.
```
| Event   | Event Handler | Description                                                   |
|---------|---------------|---------------------------------------------------------------|
| Focus   | `onfocus`     | Occurs when an input element receives focus.                  |
| Blur    | `onblur`      | Occurs when an input element loses focus.                     |
| Change  | `onchange`    | Occurs when the value of an element is changed and committed. |
| Submit  | `onsubmit`    | Occurs when a form is submitted.                              |
```
#### Example: Form Events

```html
<!DOCTYPE html>
<html>
<body>

Enter Name:
<input type="text"
       onfocus="this.style.background='aqua'"
       onblur="this.style.background='white'"
       onchange="alert('Name Changed!')">

</body>
</html>
```

#### Explanation

- `onfocus` changes the input background to aqua when the user selects the field.
- `onblur` changes the background to white when the user leaves the field.
- `onchange` displays a message when the input value is changed and committed.

---

### 8.2.3 Window and Document Events

These events occur due to browser or webpage activities.
```
| Event  | Event Handler | Description                                                       |
|--------|---------------|-------------------------------------------------------------------|
| Load   | `onload`      | Occurs when the page and its dependent resources finish loading.  |
| Unload | `onunload`    | Occurs when the document is being unloaded.                       |
| Resize | `onresize`    | Occurs when the browser window is resized.                        |
```
#### Example: Window Events

```html
<!DOCTYPE html>
<html>
<body onload="alert('Page Successfully Loaded')"
      onresize="console.log('Window Resized')">

<h2>Welcome to NIELIT!</h2>

</body>
</html>
```

#### Explanation

- `onload` displays a message after the page finishes loading.
- `onresize` runs when the browser window size changes.
- The resize message appears in the browser console.

---

## 8.3 Important Points to Remember

- An event is an action or occurrence in the browser.
- An event handler executes code when an event occurs.
- `onclick` is used for mouse clicks.
- `onmouseover` occurs when the pointer enters an element.
- `onfocus` occurs when an input field receives focus.
- `onchange` occurs when an input value is changed and committed.
- `onsubmit` occurs when a form is submitted.
- `onload` occurs when the page finishes loading.

---

## 8.4 JavaScript Form Validation

### 8.4.1 Introduction to Form Validation

Form Validation is the process of checking user-entered data before submitting a form.

JavaScript validation helps ensure that users enter correct and complete information.

For example:

- Name should not be empty.
- Password should contain at least 6 characters.
- Confirm password should match the original password.
- Mobile number should contain numeric values.
- Email address should follow an acceptable format.

#### Why is Form Validation Required?

1. To prevent empty or incorrect data.
2. To improve data accuracy.
3. To provide immediate feedback to users.
4. To reduce unnecessary requests to the server.

**Important:** Client-side validation improves user experience, but server-side validation is also necessary because JavaScript validation can be bypassed.

---

### 8.4.2 Basic Form Validation

This example checks whether the name field is empty and whether the password contains at least 6 characters.

#### Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Form Validation</title>

    <script>
        function validateform() {

            var name = document.myform.name.value;
            var password = document.myform.password.value;

            if (name == null || name == "") {
                alert("Name can't be blank");
                return false;
            }
            else if (password.length < 6) {
                alert("Password must be at least 6 characters long.");
                return false;
            }

            return true;
        }
    </script>
</head>

<body>

<form name="myform" onsubmit="return validateform()">

    Name:
    <input type="text" name="name"><br><br>

    Password:
    <input type="password" name="password"><br><br>

    <input type="submit" value="Register">

</form>

</body>
</html>
```

#### Explanation

1. `document.myform.name.value` retrieves the entered name.
2. `document.myform.password.value` retrieves the password.
3. `name == ""` checks whether the name is empty.
4. `password.length` returns the number of characters in the password.
5. `return false` stops form submission.
6. `return true` allows form submission.

#### Remember

- `return false` → Stops form submission.
- `return true` → Allows form submission.

---

### 8.4.3 Confirm Password Validation

Confirm password validation checks whether the password and re-entered password are the same.

#### Example

```html
<!DOCTYPE html>
<html>
<body>

<script>
    function matchpass() {

        var p1 = document.f1.password.value;
        var p2 = document.f1.password2.value;

        if (p1 == p2) {
            return true;
        }

        alert("Password must be same!");
        return false;
    }
</script>

<form name="f1" onsubmit="return matchpass()">

    Password:
    <input type="password" name="password"><br><br>

    Confirm Password:
    <input type="password" name="password2"><br><br>

    <input type="submit" value="Register">

</form>

</body>
</html>
```

#### Explanation

- `p1` stores the original password.
- `p2` stores the confirm password.
- `p1 == p2` compares both passwords.
- If both match, the form is submitted.
- Otherwise, an alert message is displayed and submission is stopped.

---

### 8.4.4 Number Validation

Number validation checks whether the entered value is numeric.

JavaScript provides the `isNaN()` function to check whether a value is Not-a-Number.

#### Syntax

```javascript
isNaN(value);
```

- Returns `true` if the value is not a valid number.
- Returns `false` if the value can be converted to a number.

#### Example

```html
<!DOCTYPE html>
<html>
<body>

<script>
    function validate() {

        var num = document.myform.num.value;

        if (num.trim() == "" || isNaN(num)) {
            document.getElementById("numloc").innerHTML =
                "Enter numeric value only";

            return false;
        }

        return true;
    }
</script>

<form name="myform" onsubmit="return validate()">

    Enter Number:
    <input type="text" name="num">

    <span id="numloc"></span><br><br>

    <input type="submit" value="Submit">

</form>

</body>
</html>
```

#### Explanation

- `isNaN(num)` checks whether the entered value is non-numeric.
- `getElementById("numloc")` selects the span element.
- `innerHTML` displays the validation message.
- `return false` prevents form submission.

---

### 8.4.5 Email Validation

Email validation checks whether an entered email address follows a basic acceptable format.

#### Basic Rules (as used in this example)

1. Email must contain `@`.
2. At least one character must appear before `@`.
3. A dot (`.`) must appear after `@`.
4. At least two characters must appear after the last dot.

#### Example

```html
<!DOCTYPE html>
<html>
<body>

<script>
    function validateemail() {

        var x = document.myform.email.value;

        var atposition = x.indexOf("@");
        var dotposition = x.lastIndexOf(".");

        if (atposition < 1 ||
            dotposition < atposition + 2 ||
            dotposition + 2 >= x.length) {

            alert("Please enter a valid e-mail address");
            return false;
        }

        return true;
    }
</script>

<form name="myform" onsubmit="return validateemail()">

    Enter Email:
    <input type="text" name="email"><br><br>

    <input type="submit" value="Submit">

</form>

</body>
</html>
```

#### Explanation

- `indexOf("@")` returns the position of the first `@`.
- `lastIndexOf(".")` returns the position of the last dot.
- `atposition < 1` checks that at least one character appears before `@`.
- `dotposition < atposition + 2` checks that the dot is sufficiently after `@`.
- `dotposition + 2 >= x.length` checks that at least two characters appear after the last dot.
- If any condition is true, the email is rejected.

**Note:** This is a basic educational email check, not a complete email validation standard. In real applications, use appropriate HTML validation and verify the email on the server.

---
