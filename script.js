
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

    const radioName = "correct-" + questionCount;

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
    const cards = document.querySelectorAll(".question-card");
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
    if (!container) return;

    container.innerHTML = "";

    quizzes.forEach(quiz => {
        const card = document.createElement("div");
        card.className = "quiz-card";

        const title = document.createElement("h2");
        title.textContent = quiz.title;

        const details = document.createElement("p");
        details.textContent = quiz.questions.length + " questions";

        card.appendChild(title);
        card.appendChild(details);
        container.appendChild(card);
    });
}

displayQuizzes();

console.log("QuizForge Creator is ready!");

