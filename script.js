function calculateGrade() {
    // Get values from inputs
    const studentName = document.getElementById("studentName").value;
    const assignment1 = parseFloat(document.getElementById("assignment1").value);
    const assignment2 = parseFloat(document.getElementById("assignment2").value);
    const finalExam = parseFloat(document.getElementById("finalExam").value);

   // Perform arithmetic operations
const assignmentAverage = (assignment1 + assignment2) / 2;
const finalGrade = (assignmentAverage * 0.4) + (finalExam * 0.6);

// Perform comparison
const hasPassed = finalGrade >= 70;

// Perform logical operation
const isExcellent = hasPassed && finalExam > 90;


// Display results in console
console.log("Student Name:", studentName);
console.log("Final Grade:", finalGrade); 
console.log("Passed:", hasPassed);
console.log("Excellent Performance:", isExcellent); 
}
