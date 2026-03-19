import express, { Router } from 'express';
import { addQuestion, getQuestions, getQuestion, deleteQuestion } from '../controllers/questionController.js';
import auth from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = Router();

// @route   POST /api/questions
// @desc    Add a new question to the bank
router.post('/', auth, upload.single('image'), addQuestion);

// @route   GET /api/questions
// @desc    Get all questions for the logged-in user
router.get('/', auth, getQuestions);

// @route   GET /api/questions/:id
// @desc    Get single question by ID
router.get('/:id', auth, getQuestion);

// @route   DELETE /api/questions/:id
// @desc    Delete a question
router.delete('/:id', auth, deleteQuestion);

export default router;