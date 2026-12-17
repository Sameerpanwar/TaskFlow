
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../services/api";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0
    });

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(`${API_URL}/tasks/stats`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    setStats({
                        totalTasks: data.totalTasks ?? 0,
                        completedTasks: data.completedTasks ?? 0,
                        pendingTasks: data.pendingTasks ?? 0,
                        inProgressTasks: data.inProgressTasks ?? 0
                    });
                } else {
                    setMessage(data.message || "Unable to load statistics");
                }

            } catch (error) {
                setMessage("Unable to connect to server");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="dashboard-container">

            <h1>TaskFlow Dashboard</h1>

            <p>
                Welcome, {user?.name || "User"}!
            </p>

            {message && <p>{message}</p>}

            <div className="dashboard-stats">

                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <h2>{loading ? "..." : stats.totalTasks}</h2>
                </div>

                <div className="stat-card">
                    <h3>Pending Tasks</h3>
                    <h2>{loading ? "..." : stats.pendingTasks}</h2>
                </div>

                <div className="stat-card">
                    <h3>In Progress</h3>
                    <h2>{loading ? "..." : stats.inProgressTasks}</h2>
                </div>

                <div className="stat-card">
                    <h3>Completed Tasks</h3>
                    <h2>{loading ? "..." : stats.completedTasks}</h2>
                </div>

            </div>

            <Link to="/tasks" className="dashboard-link">
                Manage My Tasks
            </Link>

        </div>
    );
}

export default Dashboard;
