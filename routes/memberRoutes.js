const express = require("express");
const router = express.Router();
const Member = require("../models/Member");

// CREATE: Add a member
router.post("/", async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: "Please provide name, email, and phone."
            });
        }

        const member = await Member.create({ name, email, phone });

        res.status(201).json(member);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "Email already exists." });
        }

        res.status(400).json({ message: error.message });
    }
});

// READ: Get all members
router.get("/", async (req, res) => {
    try {
        const members = await Member.find();
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ: Get one member
router.get("/:id", async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);

        if (!member) {
            return res.status(404).json({ message: "Member not found." });
        }

        res.status(200).json(member);
    } catch (error) {
        res.status(400).json({ message: "Invalid member ID." });
    }
});

// UPDATE: Update a member
router.put("/:id", async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({ message: "Member not found." });
        }

        res.status(200).json(member);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete a member
router.delete("/:id", async (req, res) => {
    try {
        const member = await Member.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({ message: "Member not found." });
        }

        res.status(200).json({ message: "Member deleted successfully." });
    } catch (error) {
        res.status(400).json({ message: "Invalid member ID." });
    }
});

module.exports = router;