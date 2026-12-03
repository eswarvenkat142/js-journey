const student = { name: "Ravi", marks: [70, 80, 90] };

// 1. Original Code (With Error)
function buggyAverage(marks) {
  let total = 0;
  for (let i = 0; i <= marks.length; i++) {
    console.log(i, marks[i]);
    total += marks[i];
  }
  return total / marks.length;
}

console.log(buggyAverage(student.marks));


// 2. Corrected Code
function average(marks) {
  if (marks.length === 0) return 0; // Added: handles empty array

  let total = 0;
  for (let i = 0; i < marks.length; i++) { // Changed: <= to <
    total += marks[i];
  }
  return total / marks.length;
}

console.log(average(student.marks));
console.log(average([]));


/*
Questions & Answers:

Q1: What does it print?
A1: It prints NaN (Not a Number).

Q2: What happens in the last round of the loop?
A2: It prints "3 undefined" because index 3 does not exist, and number + undefined = NaN.

Q3: What is the bug in one sentence?
A3: Using <= reads one step past the array end, adding undefined to total.

Q4: What does average([]) print, and what should it do instead?
A4: It prints NaN (0 / 0), which is bad for users—it should return 0 instead.
*/
