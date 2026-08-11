"use strict";

// Import Express
const express = require("express");

// Import MySQL
const mysql = require("mysql2");

// Load variables from .env
require("dotenv").config();

// Create the Express application
const app = express();

// Let Express understand JSON
app.use(express.json());

// Use the files inside the public folder
app.use(express.static("public"));

// Connect to MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Test the database connection
db.connect((error) => {
    if (error) {
        console.error("Database connection failed:", error);
        return;
    }

    console.log("Connected to MySQL database");
});


// ==============================
// GET ALL STUDENTS
// ==============================

app.get("/api/students", (req, res) => {

    const sql = "SELECT * FROM students";

    db.query(sql, (error, results) => {

        if (error) {
            console.error("Error getting students:", error);

            return res.status(500).json({
                error: "Unable to get students."
            });
        }

        res.json(results);
    });
});


// ==============================
// ADD A STUDENT
// ==============================

app.post("/api/students", (req, res) => {

    const {
        first_name,
        last_name,
        age,
        course
    } = req.body;


    const sql = `
        INSERT INTO students
        (first_name, last_name, age, course)
        VALUES (?, ?, ?, ?)
    `;


    db.query(
        sql,
        [first_name, last_name, age, course],
        (error, result) => {

            if (error) {

                console.error("Error adding student:", error);


                // Duplicate student
                if (error.code === "ER_DUP_ENTRY") {

                    return res.status(400).json({
                        error:
                            "A student with this name and course already exists."
                    });
                }


                // Constraint error
                if (error.code === "ER_CHECK_CONSTRAINT_VIOLATED") {

                    return res.status(400).json({
                        error:
                            "Student details do not meet the required rules."
                    });
                }


                return res.status(500).json({
                    error: "Unable to add student."
                });
            }


            res.status(201).json({
                message: "Student added successfully.",
                id: result.insertId
            });
        }
    );
});


// ==============================
// DELETE A STUDENT
// ==============================

app.delete("/api/students/:id", (req, res) => {

    const studentId = req.params.id;

    const sql =
        "DELETE FROM students WHERE id = ?";


    db.query(
        sql,
        [studentId],
        (error, result) => {

            if (error) {

                console.error("Error deleting student:", error);

                return res.status(500).json({
                    error: "Unable to delete student."
                });
            }


            res.json({
                message: "Student deleted."
            });
        }
    );
});


// ==============================
// START SERVER
// ==============================

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});