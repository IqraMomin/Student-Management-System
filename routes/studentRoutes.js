const express = require('express');
const router = express.Router();
const studentController = require("../controllers/StudentController");

router.post("",studentController.addStudent);

module.exports = router;