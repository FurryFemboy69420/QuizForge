console.log("QuizForge is running!");

// Store created quizzes
let quizzes = [];

// CREATE A QUIZ
function createQuiz() {
    const title = prompt("What is your quiz title?");

    if (!title || title.trim() === "") {
        alert("Please enter a quiz title!");
        return;
    }

    const question = prompt("Enter your first question:");

    if (!question || question.trim() === "") {
        alert("Please enter a question!");
        return;
    }

    const answers = [];

    for (let i = 0; i < 4; i++) {
        const answer = prompt("Enter answer " + (i + 1) + ":");

        if (!answer || answer.trim() === "") {
            alert("Please enter all four answers!");
            return;
        }

        answers.push(answer);
    }

    const correct = prompt(
        "Which answer is correct? Enter 1, 2, 3, or 4:"
    );

    if (!["1", "2", "3", "4"].includes(correct)) {
        alert("Please choose a number from 1 to 4!");
        return;
    }

    const quiz = {
        title: title,
        questions: [{
            question: question,
            answers: answers,
            correct: Number(correct) - 1
        }]
    };

    quizzes.push(quiz);

    alert("Your quiz '" + title + "' was created!");

    displayQuizzes();
}

// DISPLAY CREATED QUIZZES
function displayQuizzes() {
    const container = document.getElementById("quiz-list");

    if (!container) return;

    container.innerHTML = "";

    quizzes.forEach((quiz, index) => {
        const card = document.createElement("div");
        card.className = "feature-card";

        const heading = document.createElement("h2");
        heading.textContent = quiz.title;

        const description = document.createElement("p");
        description.textContent =
            quiz.questions.length + " question(s)";

        const button = document.createElement("button");
        button.textContent = "Take Quiz";
        button.className = "primary-btn";
        button.style.marginTop = "20px";
        button.onclick = () => takeQuiz(index);

        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(button);
