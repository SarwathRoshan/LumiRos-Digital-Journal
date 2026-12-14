
const express = require("express");
const router = express.Router();
const Journal = require("../models/Journal");
const protect = require("../middleware/auth");

router.use(protect);

// GET ENTRIES
router.get("/", async (req, res) => {
  try {
    const entries = await Journal.find({ user: req.user.id })
      .sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE ENTRY
router.post("/", async (req, res) => {
  try {
    const { title, content, mood } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: "Title and content are required."
      });
    }

    const entry = await Journal.create({
      user: req.user.id,
      title: title.trim(),
      content: content.trim(),
      mood: mood || "Happy"
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE ENTRY
router.put("/:id", async (req, res) => {
  try {
    const updated = await Journal.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      {
        title: req.body.title,
        content: req.body.content,
        mood: req.body.mood
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Journal entry not found."
      });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE ENTRY
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Journal.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Journal entry not found."
      });
    }

    res.json({ message: "Entry deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
