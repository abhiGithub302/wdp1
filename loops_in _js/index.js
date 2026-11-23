
/*****************************************************************
 * JavaScript Loops
 * Purpose: Understanding for, while and do-while loops
 *****************************************************************/


// ==========================================================
// 1. FOR LOOP
// ==========================================================


for(; ;)
{
    document.write("hello")
}
// Used when the number of iterations is known.

// Syntax:
// for(initialization; condition; increment/decrement)
// {
//      code
// }

// for(let i = 1; i <= 10; i++)
// {
//     // console.log(i);
//     if(i==4)
//         break
//     else
//     document.write(i + "<br>");
//     // console.log(i)
// }

// for(let i = 1; i <= 10; i++)
// {
//     // console.log(i);
//     if(i==4)
//         continue;
//     else
//     document.write(i + "<br>");
//     // console.log(i)
// }




/*
Explanation:

Initialization : let i = 1
Condition      : i <= 10
Increment      : i++

Output:
1
2
3
4
5
6
7
8
9
10
*/


// ==========================================================
// 2. WHILE LOOP
// ==========================================================

// Used when execution depends on a condition.

// let i = 1;

// while(i <= 5)
// {
//     // console.log(i);
//     document.write(i + "<br>");

//     i++;
// }

/*
Explanation:

Step 1:
i = 1

Step 2:
Condition checked

i <= 5

If true:
Execute code

Step 3:
Increment

i++

Output:
1
2
3
4
5
*/


// ==========================================================
// 3. PASSWORD VALIDATION USING WHILE LOOP
// ==========================================================

// Real-world example

// let password = "";

// while(password != "123")
// {
//     password = prompt("Enter Password");
// }

// document.write("Login Successful");

/*
Explanation:

User enters password.

If password is wrong:
Prompt appears again.

If password is correct:
Loop stops.
*/


// ==========================================================
// 4. DO-WHILE LOOP
// ==========================================================

// Executes at least one time.

// let j = 1;

// do
// {
//     // console.log(j);
//     document.write(j + "<br>");

//     j++;
// }
// while(j <= 5);

/*
Output:
1
2
3
4
5
*/


// ==========================================================
// Difference Between While and Do-While
// ==========================================================

/*
WHILE

Condition checked first

while(condition)
{
}


DO-WHILE

Code executes first

do
{
}
while(condition);

Do-while always executes at least once.
*/


// ==========================================================
// 5. REVERSE COUNTING USING FOR LOOP
// ==========================================================

// for(let k = 5; k > 0; k--)
// {
//     // console.log(k);
//     document.write(k + "<br>");
// }

/*
Output:
5
4
3
2
1
*/


// ==========================================================
// 6. BREAK STATEMENT
// ==========================================================

// break immediately exits the loop

// for(let m = 1; m <= 6; m++)
// {
//     if(m == 4)
//     {
//         break;
//     }

//     document.write(m + "<br>");
// }

/*
Output:
1
2
3

Loop stops at 4
*/


// ==========================================================
// 7. CONTINUE STATEMENT
// ==========================================================

// continue skips current iteration

// for(let n = 1; n <= 4; n++)
// {
//     if(n == 3)
//     {
//         continue;
//     }

//     document.write(n + "<br>");
// }

/*
Output:
1
2
4

3 is skipped
*/


// ==========================================================
// 8. CONTINUE IN WHILE LOOP
// ==========================================================

// let p = 1;

// while(p < 5)
// {
//     if(p == 3)
//     {
//         p++;
//         continue;
//     }

//     document.write(p + "<br>");

//     p++;
// }

/*
Output:
1
2
4

3 is skipped
*/


