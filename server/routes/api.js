import express from 'express';
import { generateGeminiContent } from '../services/gemini.js';
import Chat from '../models/Chat.js';
import Feedback from '../models/Feedback.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// @desc    Get chat message history for the logged in user
// @route   GET /api/gemini/chat
// @access  Private
router.get('/gemini/chat', protect, async (req, res) => {
    try {
        const chats = await Chat.find({ userId: req.user._id }).sort({ createdAt: 'asc' });
        res.json(chats);
    } catch (error) {
        console.error('Fetch chats error:', error);
        res.status(500).json({ message: 'Server Error occurred while fetching chat history' });
    }
});

// @desc    Send a message to Gemini chatbot & save to database
// @route   POST /api/gemini/chat
// @access  Private
router.post('/gemini/chat', protect, async (req, res) => {
    const { text, ageGroup } = req.body;

    if (!text) {
        return res.status(400).json({ message: 'Message text is required' });
    }

    try {
        // 1. Save user message to database
        const userMsg = await Chat.create({
            userId: req.user._id,
            sender: 'user',
            text,
            ageGroup: ageGroup || req.user.ageGroup || 'kid'
        });

        // 2. Fetch AI response
        const sysInstruction = `You are Pixel, a helpful safety assistant. If the user says 'hi' or a greeting, reply in exactly 5 words. Otherwise, keep your response under 15 words and focused on digital safety.`;
        const aiResponseText = await generateGeminiContent(text, sysInstruction);

        // 3. Save AI response to database
        const aiMsg = await Chat.create({
            userId: req.user._id,
            sender: 'ai',
            text: aiResponseText,
            ageGroup: ageGroup || req.user.ageGroup || 'kid'
        });

        res.status(201).json({
            userMessage: userMsg,
            aiMessage: aiMsg
        });
    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ message: 'Failed to process chatbot request' });
    }
});

// @desc    Get dynamic 10-word digital safety tip
// @route   GET /api/gemini/tip
// @access  Public
router.get('/gemini/tip', async (req, res) => {
    const ageGroup = req.query.ageGroup || 'kid';
    const persona = ageGroup === 'kid' ? "Hero Pixel." : "Mentor.";
    const sysInstruction = `Give one 10-word digital safety tip for a ${persona}`;
    
    try {
        const tip = await generateGeminiContent("Give safety tip.", sysInstruction);
        res.json({ tip });
    } catch (error) {
        console.error('Tip generation error:', error);
        res.json({ tip: "Never share your password, even with close friends!" }); // fallback
    }
});

// @desc    Analyze target text/link for scam keywords via Gemini
// @route   POST /api/gemini/analyze
// @access  Private
router.post('/gemini/analyze', protect, async (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ message: 'Text content to check is required' });
    }

    const system = "You are a Safety Expert. Analyze the user's text. If it is a scam, phishing attempt, suspicious link, urgent request for money, or fake award, respond with exactly the word 'SCAM'. If it is completely harmless, respond with exactly the word 'SAFE'.";

    try {
        const response = await generateGeminiContent(text, system);
        res.json({ result: response });
    } catch (error) {
        console.error('Scam analysis error:', error);
        res.status(500).json({ result: 'ERROR' });
    }
});

// @desc    Submit user feedback
// @route   POST /api/feedback
// @access  Private (or Public)
router.post('/feedback', async (req, res) => {
    const { name, email, message, userId } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ message: 'Please enter name, email, and message' });
    }

    try {
        const feedback = await Feedback.create({
            userId,
            name,
            email,
            message
        });
        res.status(201).json({ message: 'Feedback submitted successfully', feedback });
    } catch (error) {
        console.error('Feedback submit error:', error);
        res.status(500).json({ message: 'Server Error occurred while saving feedback' });
    }
});

export default router;
