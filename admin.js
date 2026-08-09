let questions = [];

function addQuestion() {

    let question = document.getElementById("question").value;
    let option1 = document.getElementById("option1").value;
    let option2 = document.getElementById("option2").value;
    let option3 = document.getElementById("option3").value;
    let option4 = document.getElementById("option4").value;
    let correctAnswer = document.getElementById("correctAnswer").value;

    if (
        question === "" ||
        option1 === "" ||
        option2 === "" ||
        option3 === "" ||
        option4 === "" ||
        correctAnswer === ""
    ) {
        document.getElementById("message").innerText =
            "Please fill all fields";

        return;
    }

    let newQuestion = {
        question: question,
        options: [option1, option2, option3, option4],
        correctAnswer: Number(correctAnswer)
    };

    questions.push(newQuestion);

    document.getElementById("message").innerText =
        "Question added successfully";

    displayQuestions();

    document.getElementById("question").value = "";
    document.getElementById("option1").value = "";
    document.getElementById("option2").value = "";
    document.getElementById("option3").value = "";
    document.getElementById("option4").value = "";
    document.getElementById("correctAnswer").value = "";
}

function displayQuestions() {

    let list = document.getElementById("questionList");

    list.innerHTML = "";

    for (let i = 0; i < questions.length; i++) {

        list.innerHTML += `
            <div>
                <h3>${i + 1}. ${questions[i].question}</h3>

                <p>1. ${questions[i].options[0]}</p>
                <p>2. ${questions[i].options[1]}</p>
                <p>3. ${questions[i].options[2]}</p>
                <p>4. ${questions[i].options[3]}</p>

                <button onclick="deleteQuestion(${i})">
                    Delete
                </button>

                <hr>
            </div>
        `;
    }
}

function deleteQuestion(index) {

    questions.splice(index, 1);

    displayQuestions();
}