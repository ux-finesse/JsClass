let firstName = 'Peter';
let lastName = 'Olugbenga'; 

//1.Arithmetic Operators
let x = 200;
let y = 859;

console.log(x + y);
//Incremental
console.log(x++);
console.log(x);

//Decremental
console.log(x--);
console.log(x);

//2.Assignment Operators
let p = 10;
p += 5;

//3.Comparison Operators

let u = 8;

//Relational Operators
console.log(u > 0);
console.log(u < 0);
console.log(u >= 1);
console.log(u <= 1);

//Equality
console.log(u === 1);
console.log(u !== 1);

//4.Equality Operators
//Strict Equality (Type + Value)
console.log(1 === 1);
console.log('1' === 1); 

//Lose Equality (Type = Value)
console.log(u == 1);

//5.Ternary Operators
// If a customer has more than 100 points, they are a 'gold' customer, otherwise, they are a 'silver' customer

let  points = 110;
let type = points > 100 ? 'Gold' : 'Silver';

console.log(type);

//6. Logical Operators
//The AND Operator (&&)
let goodCreditScore = true; 
let highIncome = true;
let eligibleForLoan = highIncome && goodCreditScore;

console.log(eligibleForLoan);

//The OR Operator (||)

let highIncome1 = false;
let goodCreditScore1 = false;
let eligibleForLoan1 = highIncome || goodCreditScore;

console.log(eligibleForLoan);

//The NOT Operator (!)

let highIncome2 = false;
let goodCreditScore2 = false;
let eligibleForLoan2 = highIncome2 || goodCreditScore2;
console.log('Eligible', eligibleForLoan2);

let applicationRefused = !eligibleForLoan2
console.log('Refused', applicationRefused);
 

//7. Logical Operators for Non-boolean
//Falsy 
// Undefined
// null
// 0
// false
// ''
// NaN 

//Anything not Falsy is Truthy

//Short-circuiting

let userColor = 'purple';
let defaultColor = 'green';
let currentColor = userColor || defaultColor;

console.log(currentColor);

//8. Bitwise Operators 

// 1 = 00000001
// 2 = 00000010
// R = 00000011 if you convert to decimal numbers the result would be 3


// ( '|' ) Bitwise OR
// ( '&' ) Bitwise AND

// console.log(1 | 2); 
// console.log(1 & 2); 

//Read, Write, Execute
// 00000100
// 00000010
// 00000001

const readPermission = 4;
const writePermission = 2;
const executePermission = 1;

let myPermission = 0;
myPermission = myPermission | readPermission | writePermission;
console.log(myPermission);

let message = (myPermission & readPermission) ? 'yes' : 'no';
 
console.log(message)

//9. Operators precedence
// When working on complex expression. one thing you need to count for is the precedence of operators.

let m = 2 + 3 * 4;

console.log(m); // This gives us 14 because the multiplication precedes the addition.

// When working with complex expression, you can use parentheses () to determine how operators are applied

let b = (2 + 3) * 4
console.log(b); // This give us 20 because the values in the the parenthesis was added first, before multiplying.














 