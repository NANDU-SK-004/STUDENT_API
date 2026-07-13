const express = require("express");

const router = express.Router();

const {

    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent

} = require("../controllers/studentController");

const validateStudent = require("../middlewares/validateStudent");

router.post("/students", validateStudent, addStudent);

router.get("/students", getStudents);

router.get("/students/:id", getStudentById);

router.put("/students/:id", validateStudent, updateStudent);

router.delete("/students/:id", deleteStudent);

module.exports = router;