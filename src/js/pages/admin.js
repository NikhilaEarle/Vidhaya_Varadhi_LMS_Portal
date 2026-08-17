document.addEventListener("DOMContentLoaded", () => {

    loadAdminDashboard();

});

function loadAdminDashboard() {

    const analytics = {

        totalUsers: 1250,
        totalCourses: 35,
        totalRevenue: 450000,
        certificates: 450

    };

    updateAdminCards(analytics);

}

function updateAdminCards(data) {

    document.getElementById("totalUsers") &&
        (document.getElementById("totalUsers").textContent =
            data.totalUsers);

    document.getElementById("totalCourses") &&
        (document.getElementById("totalCourses").textContent =
            data.totalCourses);

    document.getElementById("totalRevenue") &&
        (document.getElementById("totalRevenue").textContent =
            `₹${data.totalRevenue}`);

    document.getElementById("certificates") &&
        (document.getElementById("certificates").textContent =
            data.certificates);

}