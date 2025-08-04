import { generateResponse } from "../bot/bot.js";

const runBot = async (userInput) => {
    try {
        const output = await generateResponse(userInput);
        return output;
    } catch (error) {
        console.error("Response generation failed:", error);
        throw new Error("Failed to generate bot response");
    }
};

export default runBot;