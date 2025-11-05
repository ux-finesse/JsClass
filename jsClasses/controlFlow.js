// 1. CONDITIONAL STATEMENTS

//i. If....else

//Let's assume we wanna display the time of the day.
// Hour
// If hour is between 6am tp 12pm: Good morning!
// If hour is between 12pm to 6pm: Good evening!
// Otherwise: Good evening!

// If else structure

// if (condition){
//    statement
// }
// else if (anotherCondition){
//     statement
// }
// else if (yetAnotherCondition){
//     statement
// }
// else
//     statement

// Example

//Using 24 hours time format
let hour = 19;

if (hour >= 6 && hour < 12) console.log("Good Morning!");
else if (hour >= 12 && hour < 18) console.log("Good Afternoon!");
else console.log("Good Evening!");

//ii. Switch Case

//Let's assume this represent the role of the current user, we want to see if the guest is a guest, moderator or an administrator; we can actually use if else, but lets use switch and case

let role = "administrator";

switch (role) {
  case "guest":
    console.log("Guest User");
    break;

  case "moderator":
    console.log("Moderator User");
    break;

  case "administrator":
    console.log("Administrator User");
    break;

  default:
    console.log("Unknown User");
}

//Using if..else

if (role === "guest") console.log("Guest User");
else if (role === "moderator") console.log("Moderator User");
else if (role === "administrator") console.log("Administrator User");
else console.log("Unknown User");

//2. LOOPS
// To repeat an action a number of times

//i. For Loop

//Structure
//for (initialization; condition; increment){
//statement;
//}

//Lets assume we want to print 'Hello World!' 5 times.

for (let i = 0; i < 5; i++) {
  console.log("Hello World!", i);
}

//Lets say we wanna display the odd numbers between 1-5

for (let i = 1; i <= 5; i++) {
  if (i % 2 !== 0)
    //if the remainder of the value of i divided by 2 is not 0.
    console.log(i);
}

// in the reverse order
for (let i = 5; i >= 1; i--) {
  if (i % 2 !== 0) console.log(i);
}

//ii. While Loop

//Structure
// let i = 0; // Declaring a variable
// while (Condition){
//     statement;
//     i++
// }

let i = 0;
while (i <= 5) {
  if (i % 2 !== 0) console.log(i);
  i++;
}

// The conditions are evaluated first before executing the statement.

//iii. Do While Loop
// Do while loop are very similar to the while loop, but they are slightly different.

//Structure
// let i = 0;
//do{
//statement;
//}
//while (Condition);

// Do while loops are always executed at least once even if the conditions evaluate to false.
// The statement is executed at least once before the conditions are evaluated.

let m = 0;
do {
  if (m % 2 !== 0);
  console.log(m);
  m++;
} while (m <= 5);

//iv. Infinite Loop

// Examples

// let p = 0;

// while (p < 5){
//   console.log(p);
// }

//Another example

// while (true){
// }

// let l = 0;
// do {
// } while (true)

// for (let i = 0; i < 5; );

// This happens if you don't add the increment (i++), you'll cause a loop.

//v. For... in Loop

// The For...In Loop is used to iterate over the properties for an object or an element in an Array.
// It uses the keyword "in".

// Example

const person = {
  name: "Peter",
  age: 31,
};

for (let key in person) console.log(key);

// To display the value we do this

for (let key in person) console.log(key, person[key]);

//vi. For...Of Loop

// This loop was introduced in the ES6.
// It uses the keyword "for".

//Example

const colorArray = ["peach", "lilac", "green"];

for (let color of colorArray) console.log(color);

// In summary on the For..In and For..Of, we use the For..In to iterate the properties of an Object.
// While the For..Of is used to iterate the elements in an Array.

//vi. Break and Continue

//  In  all the loops we've learned so far, there are two keywords 'Break' and 'Continue', that can
// change how the loop behave.

// Example using the while loop

let y = 0;

while (y <= 10) {
  console.log(y);
  y++;
}

// lets break this loop using the "break" keyword with a condition.

let r = 0;
while (r <= 10){
  if (r === 6)
    break;
  console.log(r);
  r++;
}


// lets see how "continue" works

let z = 0
while (z <= 15){
  if (z % 2 === 0){
    z++;
    continue;
  }
  console.log(z);
  z++
}

// The continue is not something that is commonly used in real world projects
// its one of those old legacy things in JavaScript Language.
