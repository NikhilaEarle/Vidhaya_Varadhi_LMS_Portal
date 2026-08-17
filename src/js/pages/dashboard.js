document.addEventListener("DOMContentLoaded", () => {

    loadDashboardStats();
    loadRecentCourses();

});

function loadDashboardStats() {

    const stats = {
        courses: 12,
        assignments: 8,
        quizzes: 15,
        certificates: 4
    };

    document.getElementById("coursesCount") &&
        (document.getElementById("coursesCount").textContent = stats.courses);

    document.getElementById("assignmentsCount") &&
        (document.getElementById("assignmentsCount").textContent = stats.assignments);

    document.getElementById("quizzesCount") &&
        (document.getElementById("quizzesCount").textContent = stats.quizzes);

    document.getElementById("certificatesCount") &&
        (document.getElementById("certificatesCount").textContent = stats.certificates);
}

function loadRecentCourses() {
    console.log("Loading enrolled courses...");
}