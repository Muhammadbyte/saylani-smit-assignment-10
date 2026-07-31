 
function calculateGrade() {
    let scoreInput = document.getElementById("marksBox").value;
    let score = parseFloat(scoreInput);
    let grade;
    if (score >= 90) {
        grade = "A+";
    } else if (score >= 80) {
        grade = "a";    
    } else if (score >= 60) {
        grade = "b";
    } else if (score >= 50) {
        grade = "c";
    } else if (score >= 40) {
        grade = "d";    
    } else {
        grade = "Fail";
    }
     document.getElementById("resultText").innerText = "Your final grade is: " + grade;
}