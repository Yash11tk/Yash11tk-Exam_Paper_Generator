import Question from '../models/Question.model.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const addQuestion = async (req, res) => {
    try {
        // Parse JSON fields (they come as strings in multipart/form-data)
        let questionText, options, correctAnswer, subject, difficulty;
        
        if (typeof req.body.questionText === 'string') {
            questionText = req.body.questionText;
        } else {
            questionText = req.body.questionText;
        }
        
        // Parse options - comes as JSON string from FormData
        if (typeof req.body.options === 'string') {
            try {
                options = JSON.parse(req.body.options);
            } catch (e) {
                // If parsing fails, try to handle as array
                options = Array.isArray(req.body.options) ? req.body.options : [req.body.options];
            }
        } else if (Array.isArray(req.body.options)) {
            options = req.body.options;
        } else {
            options = [];
        }
        
        // Filter out empty options
        options = options.filter(opt => opt && opt.trim() !== '');
        
        correctAnswer = req.body.correctAnswer;
        subject = req.body.subject;
        difficulty = req.body.difficulty || 'Medium';

        // Validate that options array has at least 2 options
        if (!options || (Array.isArray(options) && options.length < 2)) {
            return res.status(400).json({ msg: "At least 2 options are required" });
        }

        // Validate that correctAnswer is one of the options
        if (Array.isArray(options) && !options.includes(correctAnswer)) {
            return res.status(400).json({ msg: "Correct answer must be one of the options" });
        }

        // Handle image upload
        let imagePath = null;
        if (req.file) {
            // Image path relative to uploads folder
            imagePath = `/uploads/${req.file.filename}`;
        }

        const newQuestion = new Question({
            user: req.user.id, // Comes from auth middleware
            questionText,
            options: Array.isArray(options) ? options : [options],
            correctAnswer,
            subject,
            difficulty,
            image: imagePath
        });

        const question = await newQuestion.save();
        res.json(question);
    } catch (err) {
        // If there's an error and a file was uploaded, delete it
        if (req.file) {
            const filePath = path.join(__dirname, '../../uploads', req.file.filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Get all questions for the logged-in user
const getQuestions = async (req, res) => {
    try {
        const { subject, difficulty } = req.query;
        let query = { user: req.user.id };
        
        if (subject) {
            query.subject = subject;
        }
        if (difficulty && difficulty !== 'All') {
            query.difficulty = difficulty;
        }
        
        const questions = await Question.find(query).sort({ createdAt: -1 });
        res.json(questions);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Get single question by ID
const getQuestion = async (req, res) => {
    try {
        const question = await Question.findOne({ 
            _id: req.params.id, 
            user: req.user.id 
        });
        
        if (!question) {
            return res.status(404).json({ msg: "Question not found" });
        }
        
        res.json(question);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Delete question
const deleteQuestion = async (req, res) => {
    try {
        const question = await Question.findOne({ 
            _id: req.params.id, 
            user: req.user.id 
        });
        
        if (!question) {
            return res.status(404).json({ msg: "Question not found" });
        }

        // Delete associated image file if exists
        if (question.image) {
            const imagePath = path.join(__dirname, '../../', question.image);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Question.findByIdAndDelete(req.params.id);
        
        res.json({ msg: "Question deleted successfully" });
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

export { addQuestion, getQuestions, getQuestion, deleteQuestion };