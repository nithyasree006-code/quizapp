import { db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


let questions = [

    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 1
    },

    {
        question: "Which is a programming language?",
        options: ["HTML", "Java", "CSS", "SQL"],
        correctAnswer: 1
    },

    {
        question: "Which keyword is used to create an object in Java?",
        options: ["class", "new", "this", "static"],
        correctAnswer: 1
    }

];


let time = 300;


// Display questions
function displayQuestions() {

    let container = document.getElementById("questionContainer");

    for (let i = 0; i < questions.length; i++) {

        let questionHTML = `
            <div class="question">

                <h3>
                    ${i + 1}. ${questions[i].question}
                </h3>

                <label>
                    <input
                        type="radio"
                        name="question${i}"
                        value="0">
                    ${questions[i].options[0]}
                </label>

                <br>

                <label>
                    <input
                        type="radio"
                        name="question${i}"
                        value="1">
                    ${questions[i].options[1]}
                </label>

                <br>

                <label>
                    <input
                        type="radio"
                        name="question${i}"
                        value="2">
                    ${questions[i].options[2]}
                </label>

                <br>

                <label>
                    <input
                        type="radio"
                        name="question${i}"
                        value="3">
                    ${questions[i].options[3]}
                </label>

            </div>
        `;

        container.innerHTML += questionHTML;
    }
}


// Submit exam
async function submitExam() {

    let score = 0;

    for (let i = 0; i < questions.length; i++) {

        let selected = document.querySelector(
            `input[name="question${i}"]:checked`
        );

        if (
            selected &&
            Number(selected.value) === questions[i].correctAnswer
        ) {
            score++;
        }
    }


    let total = questions.length;

    let percentage = (score / total) * 100;


    // Save for result page
    localStorage.setItem("score", score);
    localStorage.setItem("total", total);


    try {

        // Save result to Firebase
        await addDoc(
            collection(db, "examResults"),
            {
                score: score,
                total: total,
                percentage: percentage,
                date: new Date()
            }
        );

        console.log("Result saved to Firebase");

        window.location.href = "result.html";

    }

    catch (error) {

        console.error("Firebase error:", error);

        alert("Could not save result to Firebase.");

    }
}


// Timer
function startTimer() {

    let timer = setInterval(function () {

        let minutes = Math.floor(time / 60);

        let seconds = time % 60;

        document.getElementById("timer").innerText =
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

        time--;

        if (time < 0) {

            clearInterval(timer);

            submitExam();

        }

    }, 1000);
}


// Start exam
displayQuestions();

startTimer();


// Submit button
document.getElementById("submitButton")
    .addEventListener("click", submitExam);