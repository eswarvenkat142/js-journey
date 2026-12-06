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

/*
1. .reduce() INITIAL VALUE RULE
-> Summing objects   -> MUST pass 0 (otherwise sum starts as an object)
-> Finding max/topper -> OMIT 0 (0 beats negative numbers; guard [] with if length === 0)
-> Always return acc -> if using {} in .reduce(), you must write return acc

2. OBJECTS IN .reduce() & .filter()
-> Access property   -> add student.marks, not student
-> Return full item  -> in topper(), return student or big (not student.marks)
-> .filter() rule    -> expects true/false only; chain .map() if you only want names

3. KEY SHORTCUTS
-> .every()          -> true if ALL pass (safe on [])
-> .some()           -> true if AT LEAST ONE passes (safe on [])
-> Object.entries()  -> turns { A: 2 } into [["A", 2]] so you can loop with [key, val]
*/