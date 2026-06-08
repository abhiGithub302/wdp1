/*****************************************************************
 * JAVASCRIPT POPUP BOXES
 *****************************************************************/


// ==========================================================
// ALERT BOX
// ==========================================================

// Definition:
// alert() is used to display a message to the user.

// Example:
// alert("Welcome!");


// ==========================================================
// CONFIRM BOX
// ==========================================================

// Definition:
// confirm() is used to ask the user a question.
// It returns true (OK) or false (Cancel).

// Example:
// let result = confirm("Are you ready?");


// ==========================================================
// PROMPT BOX
// ==========================================================

// Definition:
// prompt() is used to take input from the user.
// It returns the entered value.

// Example:
// let name = prompt("Enter your name:");


// ==========================================================
// PROGRAM USING ALERT, CONFIRM & PROMPT
// ==========================================================

alert("Welcome to JavaScript Popup Demo!");

let isReady = confirm("Are you ready to continue?");

if(isReady) {

    let name = prompt("Enter your name:");

    alert("Hello " + name + "! Welcome to JavaScript.");

}
else {

    alert("You cancelled the operation.");

}


/*
Execution Flow:

1. alert() displays a welcome message.

2. confirm() asks:
   "Are you ready to continue?"

   OK     -> true
   Cancel -> false

3. If user clicks OK:
   prompt() asks for name.

4. Final alert() displays:
   "Hello Abhi! Welcome to JavaScript."

5. If user clicks Cancel:
   "You cancelled the operation."
*/


// ==========================================================
// QUICK REVISION
// ==========================================================

// alert()  -> Displays a message.
// confirm() -> Asks a question (OK/Cancel).
// prompt() -> Takes input from the user.