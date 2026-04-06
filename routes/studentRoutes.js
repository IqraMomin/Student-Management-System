const express = require('express');
const router = express.Router();
const studentController = require("../controllers/StudentController");

router.post("",studentController.addStudent);
router.get("",studentController.getAllStudents);
router.get("/:id",studentController.getStudentById);

module.exports = router;