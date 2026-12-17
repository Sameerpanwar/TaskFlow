
const { generateTaskSuggestions } = require("../services/aiService");

// Generate AI Task Suggestions
const generateAIContent = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const suggestions = generateTaskSuggestions(title);

        res.status(200).json({
            message: "Task suggestions generated successfully",
            suggestions
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = { generateAIContent };
