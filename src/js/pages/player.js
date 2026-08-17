document.addEventListener("DOMContentLoaded", () => {

    initializePlayer();

});

function initializePlayer() {

    const currentLesson = {
        title: "Introduction to Full Stack Development",
        duration: "15 min"
    };

    document.getElementById("lessonTitle") &&
        (document.getElementById("lessonTitle").textContent =
            currentLesson.title);

}

function markLessonCompleted() {

    alert("Lesson completed!");

}