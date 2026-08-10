"use strict";

// Import Express
const express = require("express");

// Create the Express application
const app = express();

// Choose the port
const port = 3000;

// Use the files inside the public folder
app.use(express.static("public"));

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});