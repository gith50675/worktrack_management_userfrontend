import React from "react";
import "./TaskTable.css";
import { FiMoreVertical, FiFilter } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const TaskTable = ({ tasks = [] }) => {
    const navigate = useNavigate();

    return (
        <div className="task-table-wrapper">
            <div className="table-header-row">
                <h3>Task Summary</h3>
                <div className="header-actions">
                    <button className="filter-btn">
                        <FiFilter /> Filter
                    </button>
                    <div className="date-display">Today</div>
                </div>
            </div>

            <div className="table-container">
                <table className="custom-task-table">
                    <thead>
                        <tr>
                            <th>Task Name</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Assigned By</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.length > 0 ? (
                            tasks.map((task) => (
                                <tr
                                    key={task.id}
                                    onClick={() => task.id && navigate(`/taskdetails/${task.id}`)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <td>
                                        <div className="task-name-cell">{task.task_name}</div>
                                    </td>
                                    <td>
                                        <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
                                            {task.priority}
                                        </span>
                                    </td>
                                    <td>{task.due_date ? new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : "-"}</td>
                                    <td>{task.status}</td>
                                    <td>Project Lead</td> {/* Placeholder if assigned_by isn't in task object */}
                                    <td>
                                        <button className="action-btn" onClick={(e) => { e.stopPropagation(); /* Prevents row click if button clicked */ }}>
                                            <FiMoreVertical />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="no-tasks">No tasks found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TaskTable;
