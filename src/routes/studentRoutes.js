const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// Create Student API

router.post("/", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        const student = new Student({ name, email, course });
        await student.save();

        res.status(201).json({ message: "Student Added successfully", data: student });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get All Students API

router.get("/", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({  message: "Students Fetched Successfully",data: students });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get Student by ID API

router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student fetched successfully", data: student });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update Student API

router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student updated successfully", data: student });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete Student API

router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student deleted successfully"});
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;