async function login(email, password) {

    return apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
            email,
            password
        })
    });

}

async function signup(data) {

    return apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(data)
    });

}