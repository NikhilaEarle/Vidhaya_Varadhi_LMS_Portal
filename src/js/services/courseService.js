async function getCourses() {

    return apiRequest("/courses");

}

async function getCourse(id) {

    return apiRequest(`/courses/${id}`);

}