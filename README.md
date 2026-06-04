# JavaScript Basics Notes

## Introduction to JavaScript

JavaScript is a client-side scripting language used to make web pages interactive and dynamic.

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

# Variables in JavaScript

Variables are used to store data values.

### Syntax

```javascript
let name = "Abhi";
```

---

## var Keyword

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

## let Keyword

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

## const Keyword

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

# Difference Between var, let and const

| Feature       | var      | let         | const       |
| ------------- | -------- | ----------- | ----------- |
| Scope         | Function | Block       | Block       |
| Redeclaration | Allowed  | Not Allowed | Not Allowed |
| Reassignment  | Allowed  | Allowed     | Not Allowed |

---

# Data Types in JavaScript

JavaScript supports different data types.

## Primitive Data Types

### Number

```javascript
let age = 25;
```

### String

```javascript
let name = "Abhi";
```

### Boolean

```javascript
let isPassed = true;
```

### Undefined

```javascript
let marks;

document.write(typeof marks);
```

Output:

```text
undefined
```

### Null

```javascript
let value = null;
```

### BigInt

Used for very large integer values.

```javascript
let population = 12345678901234567890n;
```

---

# typeof Operator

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

# Dynamic Typing

JavaScript is a dynamically typed language.

A variable can store different types of values.

```javascript
let data = 10;

data = "Abhi";

data = true;

data = null;
```

---

# Operators in JavaScript

Operators are symbols used to perform operations on operands.

---

## Arithmetic Operators

| Operator | Meaning        |
| -------- | -------------- |
| +        | Addition       |
| -        | Subtraction    |
| *        | Multiplication |
| /        | Division       |
| %        | Modulus        |
| **       | Exponentiation |

### Example

```javascript
let a = 10;
let b = 5;

document.write(a + b);
```

---

## Assignment Operators

| Operator | Example |
| -------- | ------- |
| =        | x = 10  |
| +=       | x += 5  |
| -=       | x -= 5  |
| *=       | x *= 5  |
| /=       | x /= 5  |

---

## Comparison Operators

| Operator | Meaning              |
| -------- | -------------------- |
| ==       | Equal Value          |
| ===      | Equal Value and Type |
| !=       | Not Equal            |
| >        | Greater Than         |
| <        | Less Than            |

### Example

```javascript
document.write(5 == "5");
```

Output

```text
true
```

```javascript
document.write(5 === "5");
```

Output

```text
false
```

---

## Logical Operators

| Operator | Meaning |   |    |
| -------- | ------- | - | -- |
| &&       | AND     |   |    |
|          |         |   | OR |
| !        | NOT     |   |    |

### Example

```javascript
document.write(true && false);
```

Output

```text
false
```

---

## Ternary Operator

Short form of if-else.

### Syntax

```javascript
condition ? truePart : falsePart
```

### Example

```javascript
let age = 20;

let result =
(age >= 18)
? "Can Vote"
: "Cannot Vote";

document.write(result);
```

---

# Control Statements

Control statements are used to control the flow of execution.

---

## if Statement

```javascript
let age = 20;

if(age >= 18)
{
    document.write("Can Vote");
}
```

---

## if-else Statement

```javascript
if(age >= 18)
{
    document.write("Can Vote");
}
else
{
    document.write("Cannot Vote");
}
```

---

## else-if Ladder

```javascript
let marks = 75;

if(marks >= 90)
{
    document.write("A");
}
else if(marks >= 70)
{
    document.write("B");
}
else
{
    document.write("C");
}
```

---

## switch Statement

```javascript
let day = 2;

switch(day)
{
    case 1:
        document.write("Monday");
        break;

    case 2:
        document.write("Tuesday");
        break;

    default:
        document.write("Invalid Day");
}
```

---

# Loops in JavaScript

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

# Difference Between Loops

| Feature                | for              | while           | do-while                |
| ---------------------- | ---------------- | --------------- | ----------------------- |
| Condition Check        | Before           | Before          | After                   |
| Executes At Least Once | No               | No              | Yes                     |
| Best For               | Fixed Iterations | Condition Based | One Mandatory Execution |

---

# Jump Statements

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

# Output Methods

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

---



```
```
