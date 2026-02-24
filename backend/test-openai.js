require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function main() {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "Say this is a test" }],
        });
        console.log("Success:", completion.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI Error:", error.message);
        if (error.response) {
            console.error(error.response.data);
        }
    }
}
main();
