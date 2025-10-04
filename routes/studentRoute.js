const express = require("express");
const Router = express.Router();
const studentController = require("../controllers/studentControllers");

// List all students
Router.get("/index", studentController.index);

// Show student by ID
Router.get("/index/:id", studentController.show);

// Create new student with validation
Router.post("/store", (req, res, next) => {

    studentController.store(req, res, next);
});
Router.put("/update/:id", (req, res, next) => {
   
    studentController.update(req, res, next);
});

// Delete student by ID
Router.delete("/delete/:id", studentController.delete);

module.exports = Router;