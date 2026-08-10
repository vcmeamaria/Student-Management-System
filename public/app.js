"use strict";

// Array to store the students
let students = [];


// Find HTML elements
const nameInput = document.getElementById("studentName");
const courseInput = document.getElementById("studentCourse");
const addButton = document.getElementById("addButton");
const searchInput = document.getElementById("searchInput");
const studentList = document.getElementById("studentList");


// Display students
function displayStudents(studentArray) {

    studentList.innerHTML = "";

    studentArray.forEach((student, index) => {

        const listItem = document.createElement("li");

        listItem.textContent =
            `${student.name} - ${student.course}`;


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", () => {

            students.splice(index, 1);

            displayStudents(students);
        });


        listItem.appendChild(deleteButton);

        studentList.appendChild(listItem);
    });
}


// Add a student
addButton.addEventListener("click", () => {

    const name = nameInput.value;
    const course = courseInput.value;


    if (name === "" || course === "") {

        alert("Please enter a name and course.");

        return;
    }


    const student = {
        name: name,
        course: course
    };


    students.push(student);

    displayStudents(students);


    nameInput.value = "";
    courseInput.value = "";
});


// Search students
searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase();


    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText)
    );


    displayStudents(filteredStudents);
});