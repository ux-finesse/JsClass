// Exercise 1
// Write a function that takes two numbers and returns the maximum of the two.

let num = maxNumber(77, 77.8);
console.log(num);

function maxNumber(a, b) {
  if (a > b) return a;
  return b;

  return a > b ? a : b;
}

// Exercise 2

// Write a function that shows 'true' if the width is bigger than height else 'false'

let dimension = isLandscape(765, 345);
console.log(dimension);

function isLandscape(width, height) {
  // if (width > height)
  //     return true;
  //     return false;

  return width > height ? true : false;
}

// Shorter Way

let dimension1 = isLandscape(800, 600);

function isLandscape(width, height) {
  return width > height;
}

console.log(dimension1);

// Exercise 3
// This next exercise I want you to work on is a very popular interview question called the fizzBuzz Algorithm
// We give it an input and it returns a string.

// Divisible by 3 => Fizz
// Divisible by 3 => Buzz
// Divisible not by 3 and 5 => FizzBuzz
// Not divisible not by 3 and 5 => input
// Not a number => 'Not a number'

const output1 = fizzBuzz(6);

function fizzBuzz(input1) {
  if (input1 / 3) return "Fizz";
  if (input1 / 5) return "Buzz";
  else if (input1 === "") return "Not a number";
}

console.log(output1);

//The above solution is wrong
// Correction below

const output = fizzBuzz();

function fizzBuzz(input) {
  //First we check if our input is a number or not.
  if (typeof input !== "number") return NaN;

  // Divisible by 3 and 5
  if (input % 3 === 0 && input % 5 === 0) return "FizzBuzz";

  // Divisible by 3
  if (input % 3 === 0) return "Fizz";

  // Divisible by 3
  if (input % 5 === 0) return "Buzz";

  // Not divisible by 3 and 5
  return input;
}

console.log(output);

// Exercise 4

// Speed Limit = 70km
// For every 5km - 1 point
// Math.floor(1.3)
// If a driver get more than 12 points -> suspended

function checkSpeed0(speed) {
  const speed0 = checkSpeed0(74);
  const speedLimit0 = 70;

  if (speed0 === 180) return "License suspended";

  if (speed0 === speedLimit0) return "Ok";

  if (speed0 < speedLimit0) return "Ok";

  if (speed0 >= 80) return "Point: 2";

  if (speed0 <= speedLimit0 + Math.floor(1.3 * 3)) return "Point: 1";

  if (points >= 12) return "License suspended";
  console.log(speed0);
}

//The above solution is wrong
// Correction below

checkSpeed(99);

function checkSpeed(speed) {
  // Declare the speedLimit
  const speedLimit = 70;
  const kmPerPoint = 5;

  if (speed < speedLimit + kmPerPoint) {
    console.log("Ok");
    return;
  } else {
    const points = Math.floor((speed - speedLimit) / kmPerPoint);
    if (points >= 12) console.log("License suspended");
    else console.log("Point", points);
  }
}

// Exercise 5
// Write a function call 'showNumbers' thats takes a parameter limit, it should also show if the number is 'even' or 'odd'

showNumbers0(10);

function showNumbers0(limit) {
  const maxNumber = 10;

  for (let i = 0; i <= maxNumber; i++) {
    if (i % 2 === 0) console.log(i, "EVEN");
    if (i % 2 !== 0) console.log(i, "ODD");
  }
}

// Correct, but below is what he did, more professional and simplified

showNumbers(10);

function showNumbers(limit) {
  const maxNumber = 10;
  for (i = 0; i <= maxNumber; i++) {
    const result = i % 2 === 0 ? "EVEN" : "ODD";
    console.log(i, result);
  }
}

// Exercise 6
//Create a function called 'countTruthy' which takes an array and returns the number of truthy elements in the array.

const values0 = [0, null, NaN, false, "", undefined, 3, 5, 8, 9, "Peter"];

console.log(countTruthy(values0));

function countTruthy(values0) {
  let count = 0;

  for (i = 0; i < values0.length; i++) {
    if (values0);
    return count;
  }
}

//The above solution is wrong
// Correction below by Tutor

const array = [0, null, NaN, false, "", undefined, 3, 5, 8, 9, "Peter"];

console.log(countTruthy(array));

function countTruthy(array) {
  let count = 0;

  for (let value of array) if (value) count++;
  return count;
}

//Another solution by research, kinda close to my attempt.

const array1 = [0, null, NaN, false, "", undefined, 3, 5, 8, 9, "Peter"];

console.log(countTruthy(array1));

function countTruthy(array1) {
  let count = 0;

  for (i = 0; i < array1.length; i++) {
    if (array1[i]) count++;
  }
  return count;
}

// Exercise 7

// Your job is to create a function called 'showProperties' passing an object as props, showing all the properties of the object that are of type string.

const movie = {
  name: "lol your day is now",
  releaseYear: 2020,
  hours: "3hours",
  region: "NorthWest",
  rating: 5,
};

showProperties(movie);

function showProperties(object) {
  for (let key in object)
    if (typeof object[key] === "string") console.log(key, object[key]);
}

// Exercise 8

// Create a function called "Sum" and it'll have a limit, its will return a sum of all the multiples of 3 and 5 from zero to the limit started.

console.log(sum(10));

function sum(limit) {
  let sum = 0;

  for (let i = 0; i <= limit; i++) if (i % 3 === 0 || i % 5 === 0) sum += 1;

  return sum;
}

// Exercise 9

// Calculate the grade of a student.

const marks = [10, 20, 20];

console.log(calculateGrade(marks));

function calculateGrade(marks) {
  let sum = 0;

  for (let mark of marks) sum += mark;

  // Getting the average of the array
  let average = sum / marks.length;

  if (average < 30) return "F";
  if (average < 40) return "E";
  if (average < 50) return "D";
  if (average < 60) return "C";
  if (average < 70) return "B";
  return "A";
}

// Exercise 10

// Print the number of starts

showStars(3);

function showStars(rows) {
  for (let row = 1; row <= rows; row++) {
    let pattern = "";
    for (let col = 0; col < row; col++) pattern += "*";
    console.log(pattern);
  }
}

// Exercise 11

// Print all the prime numbers

showPrime(20);

function showPrime(limit) {
  for (let num = 2; num <= limit; num++)
    if (isPrime(num)) 
      console.log(num);
}

function isPrime(num) {
  for (let factor = 2; factor < num; factor++)
    if (num % factor === 0)
      return false;
  return true;
}
