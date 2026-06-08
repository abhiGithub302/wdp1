
/*****************************************************************
 * JAVASCRIPT FUNCTIONS NOTES
 *****************************************************************/


// ==========================================================
// WHAT IS A FUNCTION?
// ==========================================================

// A function is a reusable block of code that performs
// a specific task.

// Function executes only when it is called.


// ==========================================================
// FUNCTION DEFINITION
// ==========================================================

// Function Definition means creating a function.

// Syntax:

// function functionName()
// {
//      code
// }


// Example:

// function sayMyName()
// {
//      document.write("abhi");
// }
// sayMyName();


// ==========================================================
// FUNCTION CALL
// ==========================================================

// Function Call means executing a function.

// Syntax:

// functionName();


// Example:

// sayMyName();


// ==========================================================
// ADVANTAGES OF FUNCTIONS
// ==========================================================

// 1. Code Reusability
// 2. Better Code Organization
// 3. Easy Maintenance
// 4. Reduces Code Duplication


// ==========================================================
// FUNCTION WITHOUT PARAMETERS
// ==========================================================

// A function that does not receive any value.

// Example:

// function printCounting()
// {
//      for(let i = 1; i <= 10; i++)
//      {
//           document.write(i + "<br>");
//      }
// }

// printCounting();

function getAverage(num1, num2) {
    let avg = (num1 + num2) / 2;
    console.log("Average:", avg);
}

getAverage(3, 70);
// ==========================================================
// PARAMETERS
// ==========================================================

// Parameters are variables that receive values
// inside the function definition.

// Example:

// function printNumber(num)
// {
//      document.write(num);
// }

// Here 'num' is a parameter.


// ==========================================================
// ARGUMENTS
// ==========================================================

// Arguments are actual values passed during
// function call.

// Example:

// printNumber(5);

// Here 5 is an argument.


// ==========================================================
// FUNCTION WITH PARAMETERS
// ==========================================================

// function getAverage(num1, num2)
// {
//      let avg = (num1 + num2) / 2;

//      document.write(avg);
// }

// getAverage(30,70);


// ==========================================================
// RETURN KEYWORD
// ==========================================================

// return keyword sends a value back
// from a function.

// Syntax:

// return value;


// Example:

// function getSum(a,b,c)
// {
//      let sum = a + b + c;

//      return sum;
// }


// ==========================================================
// FUNCTION RETURN VALUE
// ==========================================================

// function getSum(a,b,c)
// {
//      return a+b+c;
// }

// let ans = getSum(1,2,3);

// document.write(ans);


// ==========================================================
// IMPORTANT NOTE ABOUT RETURN
// ==========================================================

// Any code written after return statement
// will never execute.

// Example:

// function test()
// {
//      return 10;

//      document.write("Hello");
// }

// document.write("Hello") is unreachable code.


// ==========================================================
// FUNCTION RETURNING STRING
// ==========================================================

// function getMyName(firstName,lastName)
// {
//      return firstName + " " + lastName;
// }

// let fullName = getMyName("Love","Babbar");

// document.write(fullName);


// ==========================================================
// FUNCTION EXPRESSION
// ==========================================================

// A function can be stored inside a variable.

// Example:

// const getMultiplication = function(a,b)
// {
//      return a*b;
// };

// document.write(getMultiplication(2,20));


// ==========================================================
// ANONYMOUS FUNCTION
// ==========================================================

// A function without a name is called
// an Anonymous Function.

// Example:

// const squareNumber = function(num)
// {
//      return num ** 2;
// };


// ==========================================================
// ARROW FUNCTION
// ==========================================================

// Arrow Function is a shorter way
// to write functions.

// Syntax:

// () => {}


// Example:

// let getExp = (x,y) =>
// {
//      return x ** y;
// };

// document.write(getExp(2,10));


// ==========================================================
// SHORT ARROW FUNCTION
// ==========================================================

// If function has only one statement,
// return keyword and curly braces can be removed.

// Example:

// let square = num => num ** 2;

// document.write(square(5));


// ==========================================================
// DIFFERENCE BETWEEN FUNCTION AND LOOP
// ==========================================================

// Function:
// Defines WHAT work should be done.

// Loop:
// Defines HOW MANY TIMES work should be repeated.


// Example:

// function greet()
// {
//      document.write("Hello");
// }

// for(let i=1; i<=5; i++)
// {
//      greet();
// }


// ==========================================================
// INTERVIEW QUESTIONS
// ==========================================================

// Q1. What is a Function?

// A Function is a reusable block of code
// that performs a specific task.


// Q2. What is the difference between
// Parameter and Argument?

// Parameter:
// Variable written in function definition.

// Argument:
// Actual value passed during function call.


// Example:

// function add(a,b)
// {
//      return a+b;
// }

// add(10,20);

// a,b = Parameters
// 10,20 = Arguments


// ==========================================================
// QUICK REVISION
// ==========================================================

// Function Definition
// Function Call
// Parameters
// Arguments
// Return Statement
// Function Expression
// Anonymous Function
// Arrow Function
// Short Arrow Function

