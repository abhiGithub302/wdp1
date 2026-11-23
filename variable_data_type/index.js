
/*
 JavaScript Variables and Data Types Examples
 
 Purpose: Understanding var, let, const and Data Types
 */


// ==========================================================
// 1. VAR KEYWORD
// ==========================================================
// var is function scoped.
// It can be redeclared and reassigned.




// var age = 25;

// Accessible because age is declared globally
// console.log("Global Age:", age);
// document.write("Global Age",age);
// console.log("globl age ",age);



// function showAge() {
//     var localAge = 30; // Function scope variable
//     document.write("Local Age:", localAge);
// }

// showAge();

// ==========================================================
// Uncommenting the line below will generate an error
// because localAge is available only inside the function.
// ==========================================================


// document.write(localAge);



// ==========================================================
// 2. VAR REDECLARATION
// ==========================================================

// var allows redeclaration

// var x = 10;
// var x = 20;

// document.write("Value of x:", x);



// ==========================================================
// 3. LET KEYWORD (BLOCK SCOPE)
// ==========================================================

// let is block scoped

// {
//     let studentMarks = 85;

//     document.write("Marks inside block:", studentMarks);
// }


// ==========================================================
// Uncommenting the line below will generate an error
// because studentMarks exists only inside the block.
// ==========================================================


// document.write(studentMarks);



// ==========================================================
// 4. LET REASSIGNMENT
// ==========================================================


// ==========================================================
// let allows reassignment
// ==========================================================


// let city = "Lucknow";

// document.write("Before Reassignment:", city);

// city = "Kanpur";

// document.write("After Reassignment:", city);



// ==========================================================
// 5. LET REDECLARATION (NOT ALLOWED)
// ==========================================================

// Uncomment the code below to see the error


// let a = 20;
// let a = 30; // SyntaxError

// Note:-
// Redeclaration:-

// Redeclaration means declaring a variable again with the same name in the same scope.

// Reassignment:-

// Reassignment means changing the value of an already declared variable.



// ==========================================================
// 6. DYNAMIC TYPING IN JAVASCRIPT
// ==========================================================

// JavaScript is dynamically typed.
// Same variable can store different data types.

// let data = 10;          // Number
// data = "Abhi";          // String
// data = true;            // Boolean
// data = null;            // Null

// document.write("Current Value:", data);



// ==========================================================
// 7. CONST KEYWORD
// ==========================================================

// const variables cannot be reassigned.

// const PI = 3.14;

// document.write("Value of PI:", PI);

// Uncommenting the line below will generate an error

// PI = 3.14159;



// ==========================================================
// 12. JAVASCRIPT DATA TYPES
// ==========================================================

// JavaScript Data Types

// 1. String
// let studentName = "Abhi";
// document.write("String Value: " + studentName + "<br>");
// document.write("Type: " + typeof studentName + "<br><br>");


// 2. Number
// let marks = 95;
// document.write("Number Value: " + marks + "<br>");
// document.write("Type: " + typeof marks + "<br><br>");


// 3. Boolean
// let isPassed = true;
// document.write("Boolean Value: " + isPassed + "<br>");
// document.write("Type: " + typeof isPassed + "<br><br>");


// 4. Undefined
// let address;
// document.write("Undefined Value: " + address + "<br>");
// document.write("Type: " + typeof address + "<br><br>");


// 5. Null
// let salary = null;
// document.write("Null Value: " + salary + "<br>");
// document.write("Type: " + typeof salary + "<br>");
// document.write("(JavaScript Bug: null returns object)<br><br>");


// 6. BigInt
// let population = 123456789123456789123456789n;
// document.write("BigInt Value: " + population + "<br>");
// document.write("Type: " + typeof population + "<br><br>");


// 7. Symbol
// let uniqueId = Symbol("id");
// document.write("Type of Symbol: " + typeof uniqueId + "<br><br>");


// ==========================================================
// NON-PRIMITIVE DATA TYPES
// ==========================================================


// ==========================================================
// 11. TYPEOF OPERATOR
// ==========================================================

// typeof returns the datatype of a variable

// let name = "Abhi";
// let score = 95;
// let isPassed = true;
// let salary = null;

// document.write(typeof name);      // string
// document.write(typeof score);     // number
// document.write(typeof isPassed);  // boolean
// document.write(typeof salary);    // object (JavaScript quick)

// let city='lko';
// let city='gkp';
// document.write(city);
// let a=3
// document.write(a++)
// document.write(a)

// let a=5;
// document.write(++a);
// document.write(a++,'<br>')

// document.write(a)

// document.write(a--,'<br>')

document.write((++2) + (3--))






