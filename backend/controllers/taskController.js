
const Task = require("../models/Task");

// 1. Create Task
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            priority,
            status,
            deadline,
            category
        } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            priority,
            status,
            deadline,
            category,
            user: req.userId
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 2. Get All Tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.userId
        });

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 3. Update Task
const updateTask = async (req, res) => {
    try {
        const {
            title,
            description,
            priority,
            status,
            deadline,
            category
        } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.userId
            },
            {
                title,
                description,
                priority,
                status,
                deadline,
                category
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 4. Delete Task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 5. Search, Filter and Sort Tasks
const searchTasks = async (req, res) => {
    try {
        const { search, priority, status, sort } = req.query;

        let filter = {
            user: req.userId
        };

        // Search by title
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Filter by priority
        if (priority) {
            filter.priority = priority;
        }

        // Filter by status
        if (status) {
            filter.status = status;
        }

        // Sorting
        let sortOption = {};

        if (sort === "deadline") {
            sortOption.deadline = 1;
        }

        if (sort === "-deadline") {
            sortOption.deadline = -1;
        }

        if (sort === "newest") {
            sortOption.createdAt = -1;
        }

        if (sort === "oldest") {
            sortOption.createdAt = 1;
        }

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 6. Get Dashboard Statistics
const getTaskStats = async (req, res) => {
    try {
        const totalTasks = await Task.countDocuments({
            user: req.userId
        });

        const completedTasks = await Task.countDocuments({
            user: req.userId,
            status: "Completed"
        });

        const pendingTasks = await Task.countDocuments({
            user: req.userId,
            status: "Pending"
        });

        const inProgressTasks = await Task.countDocuments({
            user: req.userId,
            status: "In Progress"
        });

        res.status(200).json({
            totalTasks,
            completedTasks,
            pendingTasks,
            inProgressTasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// Export all functions
module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    searchTasks,
    getTaskStats
};
