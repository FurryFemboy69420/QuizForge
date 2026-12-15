
// QUIZFORGE - QUIZ CREATOR

let quizzes = JSON.parse(
    localStorage.getItem("quizforge-quizzes") || "[]"
);

let questionCount = 0;

function openCreateModal() {
    document.getElementById("create-modal").hidden = false;
    document.getElementById("quiz-form").reset();
    document.getElementById("questions-container").innerHTML = "";
    questionCount = 0;
    addQuestion();
}

function closeCreateModal() {
    document.getElementById("create-modal").hidden = true;
}

function addQuestion() {
    questionCount++;

    const container = document.getElementById("questions-container");
    const card = document.createElement("div");
    card.className = "question-card";

    const heading = document.createElement("h3");
heading.textContent = "Question " + questionCount;

// Create delete button
const deleteButton = document.createElement("button");
deleteButton.type = "button";
deleteButton.textContent = "Delete Question";
deleteButton.className = "delete-question-btn";

// Make button delete the question
deleteButton.addEventListener("click", function() {
    card.remove();

    // Renumber remaining questions
    const remainingCards = container.querySelectorAll(".question-card");

    remainingCards.forEach((card, index) => {
    card.querySelector("h3").textContent = "Question " + (index + 1);
});

questionCount = remainingCards.length;
});

// Put heading and button together
const cardHeader = document.createElement("div");
cardHeader.className = "question-card-header";
cardHeader.appendChild(heading);
cardHeader.appendChild(deleteButton);

card.appendChild(cardHeader);

    const questionLabel = document.createElement("label");
    questionLabel.textContent = "Your question";
    card.appendChild(questionLabel);

    const questionInput = document.createElement("input");
    questionInput.type = "text";
    questionInput.className = "question-input";
    questionInput.placeholder = "Enter your question...";
    questionInput.required = true;
    questionInput.maxLength = 300;
    card.appendChild(questionInput);

    const radioName = "correct-" + Date.now() + "-" + questionCount;

    const answersContainer = document.createElement("div");
card.appendChild(answersContainer);

function updateAnswers() {
    const options = answersContainer.querySelectorAll(".answer-option");

    options.forEach((option, index) => {
        option.querySelector('input[type="radio"]').value = index;
        option.querySelector(".answer-input").placeholder = "Answer " + (index + 1);

        // Keep at least two answers
        option.querySelector(".delete-answer-btn").disabled = options.length <= 2;
    });
}

function addAnswer() {
    const option = document.createElement("div");
    option.className = "answer-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = radioName;
    radio.required = true;

    const answer = document.createElement("input");
    answer.type = "text";
    answer.className = "answer-input";
    answer.placeholder = "Answer";
    answer.required = true;
    answer.maxLength = 200;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.className = "delete-answer-btn";
    deleteButton.title = "Delete answer";

    deleteButton.addEventListener("click", function() {
        const wasCorrect = radio.checked;

        option.remove();

        if (wasCorrect) {
            const firstRadio = answersContainer.querySelector('input[type="radio"]');
            if (firstRadio) firstRadio.checked = true;
        }

        updateAnswers();
    });

    option.appendChild(radio);
    option.appendChild(answer);
    option.appendChild(deleteButton);

    answersContainer.appendChild(option);
    updateAnswers();
}

// Start with four answers
for (let i = 0; i < 4; i++) {
    addAnswer();
}

// Add Answer button
const addAnswerButton = document.createElement("button");
addAnswerButton.type = "button";
addAnswerButton.textContent = "+ Add Answer";
addAnswerButton.className = "secondary-btn add-answer-btn";
addAnswerButton.addEventListener("click", addAnswer);

card.appendChild(addAnswerButton);

    const note = document.createElement("p");
    note.textContent = "Select the circle beside the correct answer.";
    card.appendChild(note);

    container.appendChild(card);
}

document.getElementById("quiz-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("quiz-title").value.trim();
    const cards = document.getElementById("questions-container")
    .querySelectorAll(".question-card");
        if (cards.length === 0) {
        alert("Your quiz needs at least one question!");
        return;
    }
    const questions = [];

    for (const card of cards) {
        const question = card.querySelector(".question-input").value.trim();

        const answers = Array.from(
            card.querySelectorAll(".answer-input")
        ).map(input => input.value.trim());

        const selected = card.querySelector(
            'input[type="radio"]:checked'
        );

        if (!selected) {
            alert("Please select a correct answer.");
            return;
        }

        questions.push({
            question: question,
            answers: answers,
            correct: Number(selected.value)
        });
    }

    const quiz = {
        id: Date.now(),
        title: title,
        questions: questions
    };

    quizzes.push(quiz);

    try {
        localStorage.setItem("quizforge-quizzes", JSON.stringify(quizzes));
    } catch (error) {
        quizzes.pop();
        alert("Could not save your quiz.");
        return;
    }

    closeCreateModal();
    displayQuizzes();
    alert("Your quiz was successfully published!");
}

);

function displayQuizzes() {
    const container = document.getElementById("quiz-list");

    container.innerHTML = "";

    quizzes.forEach(quiz => {
        const card = document.createElement("div");
        card.className = "quiz-card";

        const title = document.createElement("h2");
        title.textContent = quiz.title;

        const details = document.createElement("p");
        details.textContent = quiz.questions.length + " questions";

        const button = document.createElement("button");
        button.textContent = "Take Quiz →";
        button.className = "primary-btn";

        button.addEventListener("click", function() {
            showQuiz(quiz);
        });

        card.appendChild(title);
        card.appendChild(details);
        card.appendChild(button);

        container.appendChild(card);
    });
}
displayQuizzes();
function showQuiz(quiz) {
    const container = document.getElementById("quiz-list");

    container.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = quiz.title;
    container.appendChild(title);

    const form = document.createElement("form");

    quiz.questions.forEach((question, index) => {
        const questionBox = document.createElement("div");
        questionBox.className = "question-card";

        const heading = document.createElement("h3");
        heading.textContent = "Question " + (index + 1);

        const questionText = document.createElement("p");
        questionText.textContent = question.question;

        questionBox.appendChild(heading);
        questionBox.appendChild(questionText);

        question.answers.forEach((answer, answerIndex) => {
            const label = document.createElement("label");
            label.className = "answer-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "question-" + index;
            radio.value = answerIndex;
            radio.required = true;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(answer));

            questionBox.appendChild(label);
        });

        form.appendChild(questionBox);
    });

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Submit Quiz";
    submitButton.className = "primary-btn";

    form.appendChild(submitButton);

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let score = 0;

        quiz.questions.forEach((question, index) => {
            const selected = form.querySelector(
                'input[name="question-' + index + '"]:checked'
            );

            if (selected && Number(selected.value) === question.correct) {
    score++;}
            
        });

        container.innerHTML = "";

        const result = document.createElement("h2");
        result.textContent = "Quiz Complete!";

        const scoreText = document.createElement("p");
        scoreText.textContent =
            "You scored " + score + " out of " + quiz.questions.length + "!";

        const backButton = document.createElement("button");
        backButton.textContent = "Back to Quizzes";
        backButton.className = "primary-btn";
        backButton.addEventListener("click", displayQuizzes);

        container.appendChild(result);
        container.appendChild(scoreText);
        container.appendChild(backButton);
    });

    const backButton = document.createElement("button");
    backButton.type = "button";
    backButton.textContent = "← Back to Quizzes";
    backButton.className = "secondary-btn";
    backButton.addEventListener("click", displayQuizzes);

    container.appendChild(form);
    container.appendChild(backButton);
}
console.log("QuizForge Creator is ready!");

