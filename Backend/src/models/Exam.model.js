import mongoose from 'mongoose';

const ExamSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    examTitle: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    // This array will hold the IDs of the randomized questions
    questions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question'
        }
    ],
    totalMarks: {
        type: Number,
        default: 0
    },
    generatedAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Exam', ExamSchema);