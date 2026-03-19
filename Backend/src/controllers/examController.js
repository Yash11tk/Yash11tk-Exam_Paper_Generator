import Exam from '../models/Exam.model.js';
import Question from '../models/Question.model.js';

const generateExam = async (req, res) => {
    try {
        const { examTitle, description, subject, totalQuestions, difficulty } = req.body;

        // Build query for questions
        let query = { user: req.user.id, subject: subject };
        if (difficulty && difficulty !== 'All') {
            query.difficulty = difficulty;
        }

        // 1. Fetch questions for this subject belonging to the user
        let questions = await Question.find(query);

        if (questions.length < totalQuestions) {
            return res.status(400).json({ msg: `Not enough questions in the bank. You have ${questions.length} questions but need ${totalQuestions}` });
        }

        // 2. Randomize questions (Fisher-Yates Shuffle)
        for (let i = questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [questions[i], questions[j]] = [questions[j], questions[i]];
        }

        // 3. Pick the required number of questions
        const selectedQuestions = questions.slice(0, totalQuestions).map(q => q._id);

        // 4. Calculate total marks (assuming 1 mark per question)
        const totalMarks = totalQuestions;

        // 5. Save the Exam paper
        const newExam = new Exam({
            user: req.user.id,
            examTitle,
            description,
            questions: selectedQuestions,
            totalMarks
        });

        const exam = await newExam.save();
        
        // Populate question details before sending to frontend
        const fullExam = await Exam.findById(exam._id).populate('questions');
        res.json(fullExam);

    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Get all exams for the logged-in user
const getExams = async (req, res) => {
    try {
        const exams = await Exam.find({ user: req.user.id })
            .populate('questions')
            .sort({ generatedAt: -1 });
        res.json(exams);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Get single exam by ID
const getExam = async (req, res) => {
    try {
        const exam = await Exam.findOne({ 
            _id: req.params.id, 
            user: req.user.id 
        }).populate('questions');
        
        if (!exam) {
            return res.status(404).json({ msg: "Exam not found" });
        }
        
        res.json(exam);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

export { generateExam, getExams, getExam };