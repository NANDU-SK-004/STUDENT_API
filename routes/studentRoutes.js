const express = require("express");

const router = express.Router();

const {
    addStudent,
    getStudents,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

const validateStudent = require("../middlewares/validateStudent");

// CREATE
router.post(
    "/students",
    validateStudent,
    addStudent
);

// READ
router.get(
    "/students",
    getStudents
);

// UPDATE
router.put(
    "/students/:id",
    validateStudent,
    updateStudent
);

// DELETE
router.delete(
    "/students/:id",
    deleteStudent
);

module.exports = router;