document.addEventListener("DOMContentLoaded", () => {

    loadCourses();

});

async function loadCourses() {

    try {

        const courses = [
            {
                id: 1,
                title: "Full Stack Development",
                category: "Development"
            },
            {
                id: 2,
                title: "Data Analytics",
                category: "Analytics"
            }
        ];

        renderCourses(courses);

    } catch (error) {

        console.error(error);

    }

}

function renderCourses(courses) {

    const container =
        document.getElementById("coursesContainer");

    if (!container) return;

    container.innerHTML = "";

    courses.forEach(course => {

        container.innerHTML += `
        <div class="bg-white rounded-2xl shadow p-5">
            <h3 class="text-xl font-bold">
                ${course.title}
            </h3>

            <p class="text-gray-500 mt-2">
                ${course.category}
            </p>
        </div>
        `;

    });

}