// list of subjects
const subjects = [
  "English",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Geography",
];

function calculateGrade() {
  //initialize sum as 0
  let sum = 0;

  // iterate through subjects and ask the user for the marks
  for (let i = 0; i < subjects.length; i++) {
    let mark = parseFloat(prompt(`Enter marks for ${subjects[i]}:`));
    sum += mark;
  }

  // calculate average and determine grade
  let average = sum / subjects.length;
  let grade;

  // determine grade based on average
  if (average >= 70) grade = "A";
  else if (average >= 60) grade = "B";
  else if (average >= 50) grade = "C";
  else if (average >= 40) grade = "D";
  else grade = "F";

  // log results to console
  console.log(`Total: ${sum}`);
  console.log(`Average: ${average.toFixed(2)}`);
  console.log(`Grade: ${grade}`);
}

calculateGrade();
