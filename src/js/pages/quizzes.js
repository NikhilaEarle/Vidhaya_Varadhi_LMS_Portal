document.addEventListener("DOMContentLoaded", () => {

    loadQuizzes();

});

function loadQuizzes() {

    const quizzes = [
        {
            title: "HTML Fundamentals",
            questions: 20
        },
        {
            title: "JavaScript Basics",
            questions: 25
        }
    ];

    console.log(quizzes);

}

function startQuiz(id) {

    console.log("Starting quiz:", id);

}