const token = localStorage.getItem("token");

function isAuthenticated() {
    return !!token;
}

function logout() {

    localStorage.removeItem("token");

    window.location.href =
        "../auth/login.html";
}