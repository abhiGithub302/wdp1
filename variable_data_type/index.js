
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
// 8. LARGE NUMBERS IN JAVASCRIPT
// ==========================================================

// JavaScript Number datatype has limitations.
// Very large numbers lose precision.

// let bigNumber =
// 923691643589612956198435971349858734895674398175698173971389678913768917638965718936789173598671893768917368973896718976891378917;

// document.write("Large Number:", bigNumber);






// ==========================================================
// 9. BIGINT DATATYPE
// ==========================================================

// Use 'n' at the end to create a BigInt.

// let bigIntNumber =
// 923691643589612956198435971349858734895674398175698173971389678913768917638965718936789173598671893768917368973896718976891378917n;


//bigint declare using BigInt() 
// let bigIntNumber =BigInt(923691643589612956198435971349858734895674398175698173971389678913768917638965718936789173598671893768917368973896718976891378917);
// document.write("BigInt Number:", bigIntNumber);



// ==========================================================
// 10. UNDEFINED DATATYPE
// ==========================================================

// Variable declared but value not assigned

// let mark;

// document.write("Value of mark:", mark);
// document.write("Type of mark:", typeof mark);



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
// document.write(typeof salary);    // object (JavaScript quirk)





