"use strict";


// Find HTML elements
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const ageInput = document.getElementById("studentAge");
const courseInput = document.getElementById("studentCourse");

const addButton = document.getElementById("addButton");
const searchInput = document.getElementById("searchInput");
const studentList = document.getElementById("studentList");


// Store students loaded from MySQL
let students = [];


// Load students from the database
async function loadStudents() {

    try {

        const response = await fetch("/api/students");

        students = await response.json();

        displayStudents(students);

    } catch (error) {

        console.error("Unable to load students:", error);

    }
}


// Display students
function displayStudents(studentArray) {

    studentList.innerHTML = "";

    studentArray.forEach(student => {

        // Student card
        const card = document.createElement("div");
        card.className = "student-card";


        // Student information
        const studentInfo = document.createElement("div");
        studentInfo.className = "student-info";


        // Student name
        const name = document.createElement("h3");

        name.textContent =
            `${student.first_name} ${student.last_name}`;


        // Student ID
        const studentId = document.createElement("p");

        studentId.innerHTML =
            `<strong>Student ID:</strong> ${student.student_id}`;


        // Age
        const age = document.createElement("p");

        age.innerHTML =
            `<strong>Age:</strong> ${student.age}`;


        // Course
        const course = document.createElement("p");

        course.innerHTML =
            `<strong>Course Name:</strong> ${student.course}`;


        // Email
        const email = document.createElement("p");

        email.innerHTML =
            `<strong>Email Address:</strong> ${student.email}`;


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";


        deleteButton.addEventListener("click", async () => {

            await deleteStudent(student.id);

        });


        // Add everything to the card
        studentInfo.appendChild(name);
        studentInfo.appendChild(studentId);
        studentInfo.appendChild(age);
        studentInfo.appendChild(course);
        studentInfo.appendChild(email);

        card.appendChild(studentInfo);
        card.appendChild(deleteButton);

        studentList.appendChild(card);
    });
}


// Add student
addButton.addEventListener("click", async () => {

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const age = Number(ageInput.value);
    const course = courseInput.value.trim();


    if (
        firstName === "" ||
        lastName === "" ||
        ageInput.value === "" ||
        course === ""
    ) {

        alert("Please complete all fields.");

        return;
    }


    try {

        const response = await fetch("/api/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                age: age,
                course: course
            })
        });


        const result = await response.json();


        if (!response.ok) {

            alert(result.error);

            return;
        }


        // Clear the form
        firstNameInput.value = "";
        lastNameInput.value = "";
        ageInput.value = "";
        courseInput.value = "";


        // Reload database students
        await loadStudents();


    } catch (error) {

        console.error("Unable to add student:", error);

        alert("Unable to add student.");
    }
});


// Delete student
async function deleteStudent(id) {

    try {

        const response = await fetch(`/api/students/${id}`, {
            method: "DELETE"
        });


        const result = await response.json();


        if (!response.ok) {

            alert(result.error);

            return;
        }


        await loadStudents();


    } catch (error) {

        console.error("Unable to delete student:", error);
    }
}


// Search students
searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase();


    const filteredStudents = students.filter(student => {

        const fullName =
            `${student.first_name} ${student.last_name}`
                .toLowerCase();

        return fullName.includes(searchText);

    });


    displayStudents(filteredStudents);
});


// Load database records when page opens
loadStudents();