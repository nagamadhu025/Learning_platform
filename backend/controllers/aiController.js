const OpenAI = require('openai');

// Initialize OpenAI client to point to Groq API
const openai = new OpenAI({
    apiKey: process.env.GROK_API_KEY || process.env.OPENAI_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

// @desc    Get AI Chat response
// @route   POST /api/ai/chat
// @access  Private
const getAiResponse = async (req, res, next) => {
    try {
        const { message, historyContext } = req.body;

        if (!message) {
            res.status(400);
            throw new Error('Message is required');
        }

        // Prepare message context
        const messages = [
            {
                role: "system",
                content: "You are an expert, encouraging, and highly intelligent AI tutor for students preparing for NEET and JEE exams. Your goal is to guide students to the answer without just giving it away immediately. Be supportive, use clear step-by-step explanations, and occasionally use emojis to keep the tone friendly. Limit responses to concise, helpful paragraphs."
            }
        ];

        // Append past context if provided (for conversation continuity)
        if (historyContext && Array.isArray(historyContext)) {
            messages.push(...historyContext);
        }

        // Append the new user message
        messages.push({ role: "user", content: message });

        const completion = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile", // Using Groq's high-performance open-source model
            messages: messages,
            temperature: 0.7,
            max_tokens: 500
        });

        res.status(200).json({
            success: true,
            reply: completion.choices[0].message.content,
            role: "assistant"
        });

    } catch (error) {
        console.error("OpenAI Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to connect to AI Doubt Solver. Please try again later."
        });
    }
};

module.exports = {
    getAiResponse
};
