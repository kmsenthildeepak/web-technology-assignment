// ======================================================
// Student Grade Calculator
// Web Technology Assignment - Question 4
// ======================================================


// User-defined function to calculate the grade
function calculateGrade() {

    // Array to store marks
    const marks = [];


    // --------------------------------------------------
    // Iteration
    // Read marks from all five subject input fields
    // --------------------------------------------------

    for (let i = 1; i <= 5; i++) {

        const value =
            Number(
                document.getElementById("m" + i).value
            );


        // Validation

        if (
            Number.isNaN(value) ||
            value < 0 ||
            value > 100
        ) {

            showMessage(
                "Please enter valid marks between 0 and 100 for every subject."
            );

            return;
        }


        marks.push(value);
    }


    // --------------------------------------------------
    // Operators
    // Calculate total marks
    // --------------------------------------------------

    const total =
        marks.reduce(
            (sum, mark) => sum + mark,
            0
        );


    // Calculate average

    const average =
        total / marks.length;


    // --------------------------------------------------
    // Selection Statements
    // Determine grade
    // --------------------------------------------------

    let grade;


    if (average >= 90) {

        grade = "A+";

    }

    else if (average >= 80) {

        grade = "A";

    }

    else if (average >= 70) {

        grade = "B";

    }

    else if (average >= 60) {

        grade = "C";

    }

    else if (average >= 50) {

        grade = "D";

    }

    else {

        grade = "F";

    }


    // --------------------------------------------------
    // Pass / Fail
    // A student must score at least 40 in every subject
    // --------------------------------------------------

    const passed =
        marks.every(
            mark => mark >= 40
        );


    const status =
        passed ? "PASS" : "FAIL";


    // --------------------------------------------------
    // Display Results
    // --------------------------------------------------

    document.getElementById("total")
        .textContent = total;


    document.getElementById("average")
        .textContent =
        average.toFixed(2);


    document.getElementById("grade")
        .textContent = grade;


    document.getElementById("status")
        .textContent = status;


    // Change status color

    document.getElementById("status")
        .style.color =
        passed
            ? "#15803d"
            : "#dc2626";


    // Show result section

    document.getElementById("result")
        .classList
        .remove("hidden");


    // Display message

    document.getElementById("message")
        .textContent =
        passed
            ? "Congratulations! The student has passed."
            : "The student has failed because one or more subjects are below 40.";

}


// ======================================================
// Display validation message
// ======================================================

function showMessage(message) {

    document.getElementById("result")
        .classList
        .add("hidden");


    document.getElementById("message")
        .textContent = message;

}


// ======================================================
// Reset Calculator
// ======================================================

function resetCalculator() {

    for (let i = 1; i <= 5; i++) {

        document.getElementById("m" + i)
            .value = "";

    }


    document.getElementById("result")
        .classList
        .add("hidden");


    document.getElementById("message")
        .textContent = "";

}