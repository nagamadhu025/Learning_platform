require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.GROK_API_KEY || process.env.OPENAI_API_KEY,
    baseURL: "https://api.x.ai/v1"
});

async function main() {
    try {
        const completion = await openai.chat.completions.create({
            model: "grok-2-latest",
            messages: [{ role: "user", content: "Say this is a test from grok" }],
        });
        console.log("Success:", completion.choices[0].message.content);
    } catch (error) {
        console.error("Grok API Error:", error.message);
        if (error.response) {
            console.error(error.response.data);
        }
    }
}
main();
