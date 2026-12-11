
const inputs = [
    document.getElementById("grade1"),
    document.getElementById("grade2"),
    document.getElementById("grade3")
];

const result = document.getElementById("result");

// Restore and save grades
inputs.forEach(input => {
    input.value = localStorage.getItem(input.id) || "";

    input.addEventListener("input", () => {
        localStorage.setItem(input.id, input.value);
        result.textContent = "";
    });
});

// Calculate grades using the server
async function calculateGrade() {
    const grades = inputs.map(input => input.value);

    try {
        const response = await fetch("/api/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ grades })
        });

        const data = await response.json();

        if (!response.ok) {
            result.style.color = "red";
            result.textContent = data.error;
            return;
        }

        result.style.color = "green";
        result.textContent =
            `Average: ${data.average}%\nLetter Grade: ${data.letter}`;

    } catch (error) {
        result.style.color = "red";
        result.textContent = "Unable to connect to the server.";
    }
}

// Clear all grades
function clearGrades() {
    inputs.forEach(input => {
        input.value = "";
        localStorage.removeItem(input.id);
    });

    result.textContent = "";
}
