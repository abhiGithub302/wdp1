/*****************************************************************
 * JAVASCRIPT OBJECTS & ARRAYS BASICS (Easy Examples)
 *****************************************************************/


// ==========================================================
// OBJECT
// ==========================================================

// Object stores data in key-value pairs.

let student = {
    name: "Abhi",
    age: 30,
    city: "Gorakhpur"
};

console.log(student);


// ==========================================================
// ACCESSING OBJECT VALUES
// ==========================================================

// Dot Notation

console.log(student.name); // Abhi

// Bracket Notation

console.log(student["age"]); // 30


// ==========================================================
// OBJECT METHOD
// ==========================================================

// A function inside an object is called a method.

let person = {
    name: "Abhi",

    greet: function() {
        console.log("Hello Friends");
    }
};

person.greet();


// ==========================================================
// FOR...IN LOOP
// ==========================================================

// Used to print all keys and values of an object.

for(let key in student) {
    console.log(key + " : " + student[key]);
}

/*
Output:

name : Abhi
age : 30
city : Gorakhpur
*/


// ==========================================================
// ARRAY
// ==========================================================

// Array stores multiple values in a single variable.

let fruits = ["Apple", "Mango", "Banana"];

console.log(fruits);


// ==========================================================
// ACCESSING ARRAY ELEMENTS
// ==========================================================

// Array index starts from 0.

console.log(fruits[0]); // Apple
console.log(fruits[1]); // Mango
console.log(fruits[2]); // Banana


// ==========================================================
// ARRAY LENGTH
// ==========================================================

// Returns total number of elements.

console.log(fruits.length); // 3


// ==========================================================
// PUSH METHOD
// ==========================================================

// Adds an element at the end.

fruits.push("Orange");

console.log(fruits);

// Output:
// ["Apple", "Mango", "Banana", "Orange"]


// ==========================================================
// POP METHOD
// ==========================================================

// Removes the last element.

fruits.pop();

console.log(fruits);

// Output:
// ["Apple", "Mango", "Banana"]


// ==========================================================
// UNSHIFT METHOD
// ==========================================================

// Adds an element at the beginning.

fruits.unshift("Grapes");

console.log(fruits);

// Output:
// ["Grapes", "Apple", "Mango", "Banana"]


// ==========================================================
// SHIFT METHOD
// ==========================================================

// Removes the first element.

fruits.shift();

console.log(fruits);

// Output:
// ["Apple", "Mango", "Banana"]


// ==========================================================
// FOR LOOP
// ==========================================================

// Print all array elements.

for(let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


// ==========================================================
// FOR...OF LOOP
// ==========================================================

// Easier way to print array values.

for(let fruit of fruits) {
    console.log(fruit);
}


// ==========================================================
// QUICK REVISION
// ==========================================================

// Object → Stores data as key-value pairs
// Array → Stores multiple values in one variable
// obj.key → Access object value
// obj["key"] → Access object value
// for...in → Loop through object
// arr[index] → Access array element
// length → Total elements
// push() → Add at end
// pop() → Remove from end
// unshift() → Add at beginning
// shift() → Remove from beginning
// for loop → Iterate array
// for...of → Iterate array