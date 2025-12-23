import express from 'express';
import Question from '../models/Question.js';

const router = express.Router();

// GET all questions
router.get('/', async (_req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// POST new question (admin side)
router.post('/', async (req, res) => {
  const { question, options, answer } = req.body;
  try {
    const newQ = new Question({ question, options, answer });
    const saved = await newQ.save();
    res.status(201).json(saved);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

export default router;