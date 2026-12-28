import { useEffect, useMemo, useState } from "react";
import {
    Routes,
    Route,
    Navigate,
    useNavigate
} from "react-router-dom";

import Login from "./Login";
import Register from "./Register";
import "./App.css";

const API_URL = "https://task-management-system-api-e5b2.onrender.com/api/tasks";

// Protected Route
function ProtectedRoute({ children }) {
    return localStorage.getItem("token")
        ? children
        : <Navigate to="/login" replace />;
}

// Dashboard
function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Create Task
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("Medium");
    const [dueDate, setDueDate] = useState("");

    // Edit Task
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editStatus, setEditStatus] = useState("Pending");
    const [editPriority, setEditPriority] = useState("Medium");
    const [editDueDate, setEditDueDate] = useState("");

    // Search, Filter and Sort
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [filterPriority, setFilterPriority] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    // Handle expired or invalid token
    const handleUnauthorized = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    // Fetch Tasks
    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to fetch tasks");
            }

            setTasks(Array.isArray(result.tasks) ? result.tasks : []);

        } catch (err) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Create Task
    const handleCreateTask = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!title.trim()) {
            setError("Task title is required.");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    title: title.trim(),
                    description: description.trim(),
                    status,
                    priority,
                    ...(dueDate && { dueDate })
                })
            });

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to create task");
            }

            setTitle("");
            setDescription("");
            setStatus("Pending");
            setPriority("Medium");
            setDueDate("");
            setShowForm(false);
            setSuccess("Task created successfully!");

            await fetchTasks();

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // Start Editing
    const startEditing = (task) => {
        setEditingId(task._id);
        setEditTitle(task.title || "");
        setEditDescription(task.description || "");
        setEditStatus(task.status || "Pending");
        setEditPriority(task.priority || "Medium");

        setEditDueDate(
            task.dueDate
                ? new Date(task.dueDate).toLocaleDateString("en-CA")
                : ""
        );

        setError("");
        setSuccess("");
    };

    // Cancel Editing
    const cancelEditing = () => {
        setEditingId(null);
        setError("");
    };

    // Update Task
    const handleUpdateTask = async (e, taskId) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!editTitle.trim()) {
            setError("Task title is required.");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(`${API_URL}/${taskId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    title: editTitle.trim(),
                    description: editDescription.trim(),
                    status: editStatus,
                    priority: editPriority,
                    dueDate: editDueDate || null
                })
            });

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to update task");
            }

            setEditingId(null);
            setSuccess("Task updated successfully!");

            await fetchTasks();

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // Delete Task
    const handleDeleteTask = async (taskId) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        setError("");
        setSuccess("");

        try {
            const response = await fetch(`${API_URL}/${taskId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to delete task");
            }

            if (editingId === taskId) {
                setEditingId(null);
            }

            setSuccess("Task deleted successfully!");
            await fetchTasks();

        } catch (err) {
            setError(err.message);
        }
    };

    // Search, Filter and Sort
    const filteredTasks = useMemo(() => {
        let result = [...tasks];

        if (search.trim()) {
            result = result.filter(task =>
                task.title.toLowerCase().includes(search.trim().toLowerCase())
            );
        }

        if (filterStatus !== "All") {
            result = result.filter(task => task.status === filterStatus);
        }

        if (filterPriority !== "All") {
            result = result.filter(task => task.priority === filterPriority);
        }

        result.sort((a, b) => {
            if (sortBy === "newest") {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }

            if (sortBy === "oldest") {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (sortBy === "dueDate") {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return new Date(a.dueDate) - new Date(b.dueDate);
            }

            return 0;
        });

        return result;
    }, [tasks, search, filterStatus, filterPriority, sortBy]);

    // Statistics
    const pending = tasks.filter(t => t.status === "Pending").length;
    const inProgress = tasks.filter(t => t.status === "In Progress").length;
    const completed = tasks.filter(t => t.status === "Completed").length;

    const completionPercentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    return (
        <div className="app">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2 className="logo">TaskFlow<span>.</span></h2>

                <p className="menu-heading">WORKSPACE</p>

                <div className="nav-item active">▦ Dashboard</div>
                <div className="nav-item">✓ My Tasks</div>
                <div className="nav-item">◷ Upcoming</div>

                <div className="sidebar-bottom">
                    <p>Stay organized.</p>
                    <small>One task at a time.</small>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">

                {/* Header */}
                <header className="topbar">
                    <div>
                        <h1>Dashboard</h1>

                        <p>
                            Welcome back{user?.name ? `, ${user.name}` : ""}!
                            Here's your task overview.
                        </p>
                    </div>

                    <div className="header-actions">
                        <button
                            className="refresh-btn"
                            onClick={fetchTasks}
                            disabled={loading}
                        >
                            ↻ Refresh
                        </button>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Welcome Banner */}
                <section className="welcome-banner">
                    <div>
                        <p className="banner-label">YOUR WORKSPACE</p>
                        <h2>Make today productive.</h2>
                        <p>Organize your work and achieve your goals.</p>
                    </div>

                    <div className="banner-icon">✦</div>
                </section>

                {/* Statistics */}
                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon purple">▦</div>
                        <p>Total Tasks</p>
                        <h2>{tasks.length}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">◷</div>
                        <p>Pending</p>
                        <h2>{pending}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">↗</div>
                        <p>In Progress</p>
                        <h2>{inProgress}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">✓</div>
                        <p>Completed</p>
                        <h2>{completed}</h2>
                    </div>

                </section>

                {/* Task Progress Overview */}
                <section className="tasks-section progress-section">

                    <div className="section-heading">
                        <div>
                            <h2>Task Progress Overview</h2>
                            <p>Track your productivity at a glance.</p>
                        </div>
                    </div>

                    <div className="progress-info">
                        <span>Overall Completion</span>
                        <strong>{completionPercentage}%</strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${completionPercentage}%` }}
                        />
                    </div>

                    <div className="progress-breakdown">
                        <div>
                            <span className="progress-dot pending-dot" />
                            Pending: {pending}
                        </div>

                        <div>
                            <span className="progress-dot progress-dot-blue" />
                            In Progress: {inProgress}
                        </div>

                        <div>
                            <span className="progress-dot completed-dot" />
                            Completed: {completed}
                        </div>
                    </div>

                </section>

                {/* Create Task */}
                <section className="tasks-section">

                    <div className="section-heading">
                        <div>
                            <h2>Create New Task</h2>
                            <p>Add a new task to your workspace.</p>
                        </div>

                        <button
                            className="auth-button"
                            onClick={() => {
                                setShowForm(!showForm);
                                setError("");
                                setSuccess("");
                            }}
                        >
                            {showForm ? "− Close Form" : "+ Create Task"}
                        </button>
                    </div>

                    {showForm && (
                        <form
                            className="edit-form"
                            onSubmit={handleCreateTask}
                        >
                            <label>Task Title</label>

                            <input
                                type="text"
                                placeholder="Enter task title"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                required
                            />

                            <label>Description</label>

                            <textarea
                                placeholder="Enter task description"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                rows="3"
                            />

                            <div className="form-row">
                                <div>
                                    <label>Status</label>

                                    <select
                                        value={status}
                                        onChange={e => setStatus(e.target.value)}
                                    >
                                        <option>Pending</option>
                                        <option>In Progress</option>
                                        <option>Completed</option>
                                    </select>
                                </div>

                                <div>
                                    <label>Priority</label>

                                    <select
                                        value={priority}
                                        onChange={e => setPriority(e.target.value)}
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>
                                </div>
                            </div>

                            <label>Due Date</label>

                            <input
                                type="date"
                                value={dueDate}
                                onChange={e => setDueDate(e.target.value)}
                            />

                            {error && (
                                <p className="error-message">{error}</p>
                            )}

                            <div className="edit-form-actions">
                                <button
                                    className="save-btn"
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Task"}
                                </button>

                                <button
                                    className="cancel-btn"
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setError("");
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>
                    )}

                </section>

                {/* All Tasks */}
                <section className="tasks-section">

                    <div className="section-heading">
                        <div>
                            <h2>All Tasks</h2>
                            <p>Keep track of everything you need to do.</p>
                        </div>

                        <span className="task-count">
                            {filteredTasks.length} tasks
                        </span>
                    </div>

                    {/* Search and Filters */}
                    <div className="task-filters">

                        <input
                            type="search"
                            placeholder="Search tasks by title..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>

                        <select
                            value={filterPriority}
                            onChange={e => setFilterPriority(e.target.value)}
                        >
                            <option value="All">All Priorities</option>
                            <option value="Low">Low Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="High">High Priority</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="dueDate">Due Date</option>
                        </select>

                    </div>

                    {success && (
                        <p className="success-message">{success}</p>
                    )}

                    {error && !showForm && (
                        <p className="error-message">{error}</p>
                    )}

                    {loading ? (
                        <div className="message">
                            Loading your tasks...
                        </div>
                    ) : filteredTasks.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">✦</div>
                            <h3>No matching tasks</h3>
                            <p>Try changing your search or filters.</p>
                        </div>
                    ) : (
                        <div className="task-list">

                            {filteredTasks.map(task => (
                                <div className="task-card" key={task._id}>

                                    {editingId === task._id ? (

                                        <form
                                            className="edit-form task-edit-form"
                                            onSubmit={e =>
                                                handleUpdateTask(e, task._id)
                                            }
                                        >
                                            <h3>Edit Task</h3>

                                            <label>Task Title</label>

                                            <input
                                                value={editTitle}
                                                onChange={e =>
                                                    setEditTitle(e.target.value)
                                                }
                                                required
                                            />

                                            <label>Description</label>

                                            <textarea
                                                value={editDescription}
                                                onChange={e =>
                                                    setEditDescription(e.target.value)
                                                }
                                                rows="3"
                                            />

                                            <div className="form-row">
                                                <div>
                                                    <label>Status</label>

                                                    <select
                                                        value={editStatus}
                                                        onChange={e =>
                                                            setEditStatus(e.target.value)
                                                        }
                                                    >
                                                        <option>Pending</option>
                                                        <option>In Progress</option>
                                                        <option>Completed</option>
                                                    </select>
                                                </div>

                                                <div>
                                                    <label>Priority</label>

                                                    <select
                                                        value={editPriority}
                                                        onChange={e =>
                                                            setEditPriority(e.target.value)
                                                        }
                                                    >
                                                        <option>Low</option>
                                                        <option>Medium</option>
                                                        <option>High</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <label>Due Date</label>

                                            <input
                                                type="date"
                                                value={editDueDate}
                                                onChange={e =>
                                                    setEditDueDate(e.target.value)
                                                }
                                            />

                                            {error && (
                                                <p className="error-message">
                                                    {error}
                                                </p>
                                            )}

                                            <div className="edit-form-actions">
                                                <button
                                                    className="save-btn"
                                                    disabled={saving}
                                                >
                                                    {saving
                                                        ? "Updating..."
                                                        : "Update Task"}
                                                </button>

                                                <button
                                                    type="button"
                                                    className="cancel-btn"
                                                    onClick={cancelEditing}
                                                >
                                                    Cancel
                                                </button>
                                            </div>

                                        </form>

                                    ) : (

                                        <>
                                            <div className="task-details">
                                                <h3>{task.title}</h3>

                                                <p>
                                                    {task.description ||
                                                        "No description provided"}
                                                </p>

                                                <small>
                                                    Due: {task.dueDate
                                                        ? new Date(task.dueDate).toLocaleDateString()
                                                        : "No deadline"}
                                                </small>
                                            </div>

                                            <div className="task-labels">
                                                <span
                                                    className={`status ${task.status?.toLowerCase().replace(" ", "-")}`}
                                                >
                                                    {task.status}
                                                </span>

                                                <span
                                                    className={`priority ${task.priority?.toLowerCase()}`}
                                                >
                                                    {task.priority}
                                                </span>
                                            </div>

                                            <div className="task-actions">
                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        startEditing(task)
                                                    }
                                                >
                                                    ✎ Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDeleteTask(task._id)
                                                    }
                                                >
                                                    ✕ Delete
                                                </button>
                                            </div>
                                        </>

                                    )}

                                </div>
                            ))}

                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

// Main App
function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />
        </Routes>
    );
}

export default App;