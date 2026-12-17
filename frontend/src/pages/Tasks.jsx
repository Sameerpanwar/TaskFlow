
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../services/api";

function Tasks() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [status, setStatus] = useState("Pending");
    const [deadline, setDeadline] = useState("");
    const [category, setCategory] = useState("General");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [search, setSearch] = useState("");
    const [filterPriority, setFilterPriority] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

    const [aiLoading, setAiLoading] = useState(false);
    const [aiSteps, setAiSteps] = useState([]);

    const token = localStorage.getItem("token");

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
                throw new Error(data.message || "Unable to fetch tasks");
            }

            setTasks(Array.isArray(data) ? data : data.tasks || []);
        } catch (error) {
            setMessage(error.message);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }

        fetchTasks();
    }, []);

    // Reset form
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

    // Add or Update Task
    const handleAddTask = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setMessage("Please enter a task title.");
            return;
        }

        setLoading(true);
        setMessage("");

        const taskData = {
            title: title.trim(),
            description,
            priority,
            status,
            deadline: deadline || undefined,
            category
        };

        try {
            const url = editingId
                ? `${API_URL}/tasks/${editingId}`
                : `${API_URL}/tasks`;

            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(taskData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to save task");
            }

            setMessage(
                editingId
                    ? "Task updated successfully!"
                    : "Task added successfully!"
            );

            resetForm();
            await fetchTasks();

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Edit Task
    const handleEdit = (task) => {
        setTitle(task.title || "");
        setDescription(task.description || "");
        setPriority(task.priority || "Medium");
        setStatus(task.status || "Pending");
        setDeadline(
            task.deadline ? task.deadline.substring(0, 10) : ""
        );
        setCategory(task.category || "General");
        setEditingId(task._id);
        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete Task
    const handleDelete = async (id) => {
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

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete task");
            }

            setMessage("Task deleted successfully!");
            await fetchTasks();

        } catch (error) {
            setMessage(error.message);
        }
    };

    // Generate AI Suggestions
    const handleGenerateAI = async () => {
        if (!title.trim()) {
            setMessage("Enter a task title first.");
            return;
        }

        setAiLoading(true);
        setMessage("");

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

            if (!response.ok) {
                throw new Error(data.message || "AI generation failed");
            }

            const suggestions = data.suggestions || data;

            if (suggestions.description) {
                setDescription(suggestions.description);
            }

            setAiSteps(suggestions.steps || []);
            setMessage("AI suggestions generated successfully!");

        } catch (error) {
            setMessage(error.message);
        } finally {
            setAiLoading(false);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    // Search, filter and sort tasks
    const filteredTasks = tasks
        .filter((task) =>
            (task.title || "").toLowerCase().includes(search.toLowerCase())
        )
        .filter((task) =>
            filterPriority === "All" || task.priority === filterPriority
        )
        .filter((task) =>
            filterStatus === "All" || task.status === filterStatus
        )
        .sort((a, b) => {
            const dateA = new Date(a.createdAt || 0);
            const dateB = new Date(b.createdAt || 0);

            return sortOrder === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });

    return (
        <div className="tasks-container">

            {/* Navigation */}
            <nav className="task-navbar">
                <h2>TaskFlow</h2>

                <div className="task-nav-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/tasks">My Tasks</Link>
                    <button type="button" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            <h1>My Tasks</h1>
            <p>Manage your tasks and improve your productivity.</p>

            {message && (
                <p className="message">
                    {message}
                </p>
            )}

            {/* Task Form */}
            <form className="task-form" onSubmit={handleAddTask}>

                <h2>{editingId ? "Update Task" : "Add New Task"}</h2>

                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <div className="form-row">
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="Low">Low Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="High">High Priority</option>
                    </select>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div className="form-row">
                    <input
                        type="text"
                        placeholder="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />

                    <input
                        type="date"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                    />
                </div>

                <div className="form-buttons">
                    <button
                        type="button"
                        onClick={handleGenerateAI}
                        disabled={aiLoading}
                    >
                        {aiLoading ? "Generating..." : "Generate with AI"}
                    </button>

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Saving..."
                            : editingId
                                ? "Update Task"
                                : "Add Task"}
                    </button>

                    {editingId && (
                        <button type="button" onClick={resetForm}>
                            Cancel
                        </button>
                    )}
                </div>

                {aiSteps.length > 0 && (
                    <div className="ai-suggestions">
                        <h3>AI Suggested Steps</h3>
                        <ul>
                            {aiSteps.map((step, index) => (
                                <li key={index}>
                                    {typeof step === "string"
                                        ? step
                                        : step.title || JSON.stringify(step)}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

            </form>

            {/* Search and Filters */}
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
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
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

            {/* Task List */}
            <div className="task-list">

                <h2>All Tasks ({filteredTasks.length})</h2>

                {filteredTasks.length === 0 ? (
                    <p>No tasks found. Add your first task!</p>
                ) : (
                    filteredTasks.map((task) => (
                        <div className="task-card" key={task._id}>

                            <h3>{task.title}</h3>

                            <p>{task.description}</p>

                            <p>
                                <strong>Priority:</strong> {task.priority}
                            </p>

                            <p>
                                <strong>Status:</strong> {task.status}
                            </p>

                            <p>
                                <strong>Category:</strong> {task.category}
                            </p>

                            {task.deadline && (
                                <p>
                                    <strong>Deadline:</strong>{" "}
                                    {new Date(task.deadline).toLocaleDateString()}
                                </p>
                            )}

                            <div className="task-actions">
                                <button
                                    type="button"
                                    onClick={() => handleEdit(task)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(task._id)}
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default Tasks;
