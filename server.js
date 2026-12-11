
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json({ limit: "1kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/calculate", (req, res) => {
    const grades = req.body?.grades;

    if (!Array.isArray(grades) || grades.length !== 3) {
        return res.status(400).json({
            error: "Please enter three grades."
        });
    }

    const invalid = grades.some(grade =>
        (typeof grade !== "string" && typeof grade !== "number") ||
        String(grade).trim() === "" ||
        !Number.isFinite(Number(grade)) ||
        Number(grade) < 0 ||
        Number(grade) > 100
    );

    if (invalid) {
        return res.status(400).json({
            error: "Enter valid grades between 0 and 100."
        });
    }

    const numbers = grades.map(Number);
    const average = (numbers[0] + numbers[1] + numbers[2]) / 3;

    let letter;

    if (average >= 90) {
        letter = "A";
    } else if (average >= 80) {
        letter = "B";
    } else if (average >= 70) {
        letter = "C";
    } else if (average >= 60) {
        letter = "D";
    } else {
        letter = "F";
    }

    res.json({
        average: average.toFixed(2),
        letter: letter
    });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.too.large") {
        return res.status(413).json({
            error: "Input is too large."
        });
    }

    res.status(400).json({
        error: "Invalid request."
    });
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}

module.exports = app;
