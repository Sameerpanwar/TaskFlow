
import React, { useEffect, useState } from "react";
import API_URL from "../services/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);

    // Task form states
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [status, setStatus] = useState("Pending");
    const [deadline, setDeadline] = useState("");
    const [category, setCategory] = useState("General");

    // Message and loading states
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    // Edit state
    const [editingId, setEditingId] = useState(null);

    // Search, filter and sort states
    const [search, setSearch] = useState("");
    const [filterPriority, setFilterPriority] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

    // AI states
    const [aiLoading, setAiLoading] = useState(false);
    const [aiSteps, setAiSteps] = useState([]);

    const token = localStorage.getItem("token");

    // Filter and sort tasks
    const filteredTasks = tasks
        .filter((task) =>
            task.title.toLowerCase().includes(search.toLowerCase())
        )
        .filter((task) =>
            filterPriority === "All" || task.priority === filterPriority
        )
        .filter((task) =>
            filterStatus === "All" || task.status === filterStatus
        )
        .sort((a, b) => {
            return sortOrder === "newest"
                ? new Date(b.createdAt) - new Date(a.createdAt)
                : new Date(a.createdAt) - new Date(b.createdAt);
        });

    // Fetch all tasks
    const fetchTasks = async () => {
        try {
            const response = await fetch(`${API_URL}/tasks`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Unable to load tasks");
                return;
            }

            setTasks(Array.isArray(data) ? data : data.tasks || []);

        } catch (error) {
            setMessage("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Reset task form
    const resetForm = () => {
        setTitle("");
        setDescription("");
        setPriority("Medium");
        setStatus("Pending");
        setDeadline("");
        setCategory("General");
        setEditingId(null);
        setAiSteps([]);
    };

    // Create or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        const taskData = {
            title,
            description,
            priority,
            status,
            deadline: deadline || undefined,
            category
        };

        try {
            const response = await fetch(
                editingId
                    ? `${API_URL}/tasks/${editingId}`
                    : `${API_URL}/tasks`,
                {
                    method: editingId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(taskData)
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage(
                    editingId
                        ? "Task updated successfully"
                        : "Task created successfully"
                );

                resetForm();
                fetchTasks();

            } else {
                setMessage(data.message || "Unable to save task");
            }

        } catch (error) {
            setMessage("Unable to connect to server");
        }
    };

    // Edit task
    const handleEdit = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description || "");
        setPriority(task.priority);
        setStatus(task.status);
        setDeadline(
            task.deadline
                ? new Date(task.deadline).toISOString().split("T")[0]
                : ""
        );
        setCategory(task.category || "General");
        setAiSteps([]);

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Delete task
    const handleDeleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                setMessage("Task deleted successfully");
                fetchTasks();
            } else {
                setMessage("Unable to delete task");
            }

        } catch (error) {
            setMessage("Unable to connect to server");
        }
    };

    // Generate AI suggestions
    const handleGenerateAI = async () => {
        if (!title.trim()) {
            setMessage("Enter a task title first");
            return;
        }

        setAiLoading(true);
        setMessage("");
        setAiSteps([]);

        try {
            const response = await fetch(`${API_URL}/ai/generate`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ title })
            });

            const data = await response.json();

            if (response.ok) {
                setDescription(data.suggestions.description);
                setAiSteps(data.suggestions.steps || []);
                setMessage("Task suggestions generated successfully!");
            } else {
                setMessage(data.message || "AI generation failed");
            }

        } catch (error) {
            setMessage("Unable to connect to AI service");
        } finally {
            setAiLoading(false);
        }
    };

    return (
        <div className="tasks-container">

            <h1>My Tasks</h1>
            <p>Manage your daily activities with TaskFlow.</p>

            {/* Create and Update Task Form */}
            <form className="task-form" onSubmit={handleSubmit}>

                <h2>{editingId ? "Update Task" : "Create New Task"}</h2>

                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button
                    type="button"
                    onClick={handleGenerateAI}
                    disabled={aiLoading}
                >
                    {aiLoading ? "Generating..." : "Generate with AI"}
                </button>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <button type="submit">
                    {editingId ? "Update Task" : "Add Task"}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel Edit
                    </button>
                )}

            </form>

            {/* Messages */}
            {message && <p>{message}</p>}

            {/* AI Suggestions */}
            {aiSteps.length > 0 && (
                <div className="ai-suggestions">
                    <h3>AI-Generated Action Steps</h3>

                    <ul>
                        {aiSteps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Task List */}
            <h2>My Task List</h2>

            {/* Search, Filter and Sort */}
            <div className="task-filters">

                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                >
                    <option value="All">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                </select>

            </div>

            {loading ? (
                <p>Loading tasks...</p>
            ) : filteredTasks.length === 0 ? (
                <p>No matching tasks found.</p>
            ) : (
                <div className="task-list">

                    {filteredTasks.map((task) => (
                        <div className="task-card" key={task._id}>

                            <h3>{task.title}</h3>

                            <p>{task.description}</p>
                            <p>Priority: {task.priority}</p>
                            <p>Status: {task.status}</p>
                            <p>Category: {task.category}</p>

                            <p>
                                Deadline: {task.deadline
                                    ? new Date(task.deadline).toLocaleDateString()
                                    : "Not set"}
                            </p>

                            <button
                                type="button"
                                onClick={() => handleEdit(task)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDeleteTask(task._id)}
                            >
                                Delete
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Tasks;
