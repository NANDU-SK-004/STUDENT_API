// Temporary Database
let students = [];

// CREATE
const addStudent = (req, res) => {

    students.push(req.body);

    res.json({
        message: "Student Added",
        students
    });

};

// READ
const getStudents = (req, res) => {

    res.json(students);

};

// UPDATE
const updateStudent = (req, res) => {

    const index = Number(req.params.id);

    if (index >= 0 && index < students.length) {

        students[index] = req.body;

        res.json({
            message: "Student Updated",
            students
        });

    } else {

        res.status(404).json({
            message: "Student not found"
        });

    }

};

// DELETE
const deleteStudent = (req, res) => {

    const index = Number(req.params.id);

    if (index >= 0 && index < students.length) {

        students.splice(index, 1);

        res.json({
            message: "Student Deleted",
            students
        });

    } else {

        res.status(404).json({
            message: "Student not found"
        });

    }

};

module.exports = {
    addStudent,
    getStudents,
    updateStudent,
    deleteStudent
};
