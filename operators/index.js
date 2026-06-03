
/*
 JavaScript Operators and Conditional Statements Examples

 Purpose: Understanding Operators and Decision Making
 */


// ==========================================================
// 1. ARITHMETIC OPERATORS
// ==========================================================

// Arithmetic operators are used to perform mathematical operations.

let a = 2;
let b = 5;

// document.write("Addition: ", a + b);
// document.write("Subtraction: ", a - b);
// document.write("Multiplication: ", a * b);
// document.write("Division: ", a / b);
// document.write("Modulus: ", a % b);
// document.write("Exponentiation: ", a ** b);


// ==========================================================
// 2. ASSIGNMENT OPERATORS
// ==========================================================

// Assignment operators are used to assign values.

// let x = 10;

// x += 10;      // x = x + 10
// document.write("After += : ", x);

// x -= 2;       // x = x - 2
// document.write("After -= : ", x);

// x *= 2;       // x = x * 2
// document.write("After *= : ", x);

// x /= 2;       // x = x / 2
// document.write("After /= : ", x);


// ==========================================================
// 3. COMPARISON OPERATORS
// ==========================================================

// Comparison operators compare two values.

// document.write(5 == '5');     // true
// document.write("<br>");

// document.write(5 === '5');    // false
// document.write("<br>");

// document.write(10 > 5);       // true
// document.write("<br>");

// document.write(10 < 5);       // false


// ==========================================================
// Difference Between == and ===
// ==========================================================

// ==  -> compares value only
// === -> compares value and datatype


// ==========================================================
// 4. TERNARY OPERATOR
// ==========================================================

// Syntax:
// condition ? true statement : false statement

// let age = 20;

// let status = (age >= 18)
// ? "I Can Vote"
// : "I Cannot Vote";

// document.write(status);


// ==========================================================
// 5. LOGICAL OPERATORS
// ==========================================================

// Logical operators are used to combine conditions.


// AND (&&)

// let ans = (true && false && true);
// document.write(ans);


// OR (||)

// let ans = (false || false || true);
// document.write(ans);


// NOT (!)

// let ans = !(false);
// document.write(ans);


// ==========================================================
// 6. SHORT CIRCUITING
// ==========================================================

// JavaScript returns first truthy value.

// document.write(false || 7 || 11 || 18);

// Output: 7


// ==========================================================
// 7. BITWISE OPERATORS
// ==========================================================

// Bitwise XOR (^)

// document.write(2 ^ 2);


// Left Shift Operator (<<)

// document.write(10 << 1);


// ==========================================================
// 8. IF STATEMENT
// ==========================================================

// Executes block when condition is true.

// let age = 30;

// if(age >= 18) {
//     document.write("Can Vote");
// }


// ==========================================================
// 9. IF ELSE IF LADDER
// ==========================================================

// Used when multiple conditions are checked.

// let number = 3;

// if(number == 1) {
//     document.write("A");
// }
// else if(number == 2) {
//     document.write("B");
// }
// else if(number == 3) {
//     document.write("C");
// }
// else if(number == 4) {
//     document.write("D");
// }
// else {
//     document.write("F");
// }


// ==========================================================
// 10. SWITCH STATEMENT
// ==========================================================

// Switch is used when multiple fixed values are compared.

let num = 3;

switch(num) {

    case 1:
        document.write("A");
        break;

    case 2:
        document.write("B");
        break;

    case 3:
        document.write("C");
        break;

    case 4:
        document.write("D");
        break;

    default:
        document.write("F");
}


// ==========================================================
// QUICK REVISION TABLE
// ==========================================================

// Arithmetic Operator  -> + - * / % **
// Assignment Operator  -> = += -= *= /=
// Comparison Operator  -> == === > < >= <=
// Logical Operator     -> && || !
// Bitwise Operator     -> ^ << >>
// Conditional          -> if, if-else, switch

