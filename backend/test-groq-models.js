require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.GROK_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

async function main() {
    try {
        const models = await openai.models.list();
        console.log("Available models:", models.data.map(m => m.id));
    } catch (error) {
        console.error("Groq API Error:", error.message);
    }
}
main();
