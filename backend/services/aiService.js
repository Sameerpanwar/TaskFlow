const generateTaskSuggestions = (title) => {

    return {
        description: `Work on ${title} and complete it efficiently.`,

        steps: [
            `Understand the requirements of ${title}`,
            "Break the task into smaller activities",
            "Work on each activity step by step",
            "Review and complete the task"
        ]
    };
};

module.exports = { generateTaskSuggestions };