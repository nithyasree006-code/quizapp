let score = localStorage.getItem("score");
let total = localStorage.getItem("total");

let percentage = (score / total) * 100;

document.getElementById("score").innerText =
    "Your Score: " + score + " / " + total;

document.getElementById("percentage").innerText =
    "Percentage: " + percentage.toFixed(2) + "%";


function goToStudentDashboard() {
    window.location.href = "student.html";
}