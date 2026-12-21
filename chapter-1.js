// Chapter 1: Student Marks Management

const students = [
  { name: "Rahul", marks: 85 },
  { name: "Amit", marks: 45 },
  { name: "Priya", marks: 92 },
  { name: "Neha", marks: 30 },
];

// Calculate average marks
function calculateAverage(students) {
  let total = 0;

  for (let i = 0; i <= students.length; i++) {
    total += students[i].marks;
  }

  return total / students.length;
}

// Find students who passed
function getPassedStudents(students) {
  return students.filter((student) => {
    return student.marks >= 40;
  });
}

// Find student by name
function findStudent(students, name) {
  return students.find((student) => {
    return student.name.toLowerCase() === name.toLowerCase();
  });
}

// Update student marks
function updateMarks(student, marks) {
  student.marks = marks;
  return student;
}

console.log("Average:", calculateAverage(students));
console.log("Passed:", getPassedStudents(students));
console.log("Find Rahul:", findStudent(students, "Rahul"));
