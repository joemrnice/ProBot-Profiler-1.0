import { Router } from "express";
import runBot from "../utils/runBot.js";

const router = Router();

router.post("/run-bot", async (req, res) => {
    const userInput = req.body.input;
    if (!userInput || userInput.trim() === "") {
        return res.status(400).json({ error: "Input is required" });
    }
    
    try {
        const output = await runBot(userInput);
        res.json({ output });
    } catch (error) {
        console.error("Bot execution error:", error);
        res.status(500).json({ 
            error: "Bot execution failed",
            details: error.message 
        });
    }
});

export default router;