import { Router } from "express";
import { generateExam, getExams, getExam } from "../controllers/examController.js";
import auth from "../middleware/authMiddleware.js";

const router = Router();

// @route   POST /api/exams/generate
// @desc    Generate a randomized exam paper
router.post('/generate', auth, generateExam);

// @route   GET /api/exams
// @desc    Get all exams for the logged-in user
router.get('/', auth, getExams);

// @route   GET /api/exams/:id
// @desc    Get single exam by ID
router.get('/:id', auth, getExam);

export default router;