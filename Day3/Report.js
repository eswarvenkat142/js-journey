const students = [
  { name: "Ravi", marks: 72 },
  { name: "Sita", marks: 35 },
  { name: "Arun", marks: 90 },
  { name: "Meena", marks: 58 },
  { name: "Kiran", marks: 81 }
];

function totalMarks(students) {
  return students.reduce((sum, student) => sum + student.marks, 0);
}
console.log("Total Marks:", totalMarks(students));

function average(students) {
  if (students.length === 0) return 0;
  return totalMarks(students) / students.length;
}
console.log("Average:", average(students));

function topper(students) {
  if (students.length === 0) return null;
  return students.reduce((big, student) => student.marks > big.marks ? student : big);
}
console.log("Topper:", topper(students));

function passedStudents(students) {
  if (students.length === 0) return [];
  return students.filter(student => student.marks >= 40);
}
console.log("Passed Students:", passedStudents(students));

function allPassed(students) {
  return students.every(student => student.marks >= 40);
}
console.log("All Passed:", allPassed(students));

function anyFailed(students) {
  return students.some(student => student.marks < 40);
}
console.log("Any Failed:", anyFailed(students));

function gradeCounts(students) {
  const counts = { A: 0, B: 0, C: 0, F: 0 };

  for (const student of students) {
    if (student.marks >= 80) {
      counts.A++;
    } else if (student.marks >= 60) {
      counts.B++;
    } else if (student.marks >= 40) {
      counts.C++;
    } else {
      counts.F++;
    }
  }

  return counts;
}

const summary = gradeCounts(students);

console.log("Grade Counts:");
for (const [grade, count] of Object.entries(summary)) {
  console.log(`${grade}: ${count}`);
}
