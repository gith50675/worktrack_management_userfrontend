import React, { useEffect, useState } from "react";
import "./TaskSummaryCards.css";
import api from "../../../api/api";
import { FiCheckCircle, FiClock, FiClipboard, FiLoader } from "react-icons/fi";

const TaskSummaryCards = () => {
    const [summary, setSummary] = useState({
        todo_tasks: 0,
        inprogress_tasks: 0,
        pending_tasks: 0,
        taskdone_tasks: 0
    });

    useEffect(() => {
        api.get("/admin_app/tasks/summary/")
            .then(res => setSummary(res.data))
            .catch(err => console.error("Error fetching task summary:", err));
    }, []);

    const cards = [
        { title: "To Do", count: summary.todo_tasks, icon: <FiClipboard />, color: "#8b5cf6" },
        { title: "In Progress", count: summary.inprogress_tasks, icon: <FiLoader />, color: "#3b82f6" },
        { title: "Pending", count: summary.pending_tasks, icon: <FiClock />, color: "#f59e0b" },
        { title: "Task Done", count: summary.taskdone_tasks, icon: <FiCheckCircle />, color: "#10b981" }
    ];

    return (
        <div className="task-summary-grid">
            {cards.map((card, index) => (
                <div className="task-summary-card" key={index}>
                    <div className="card-icon-box" style={{ color: card.color, backgroundColor: `${card.color}15` }}>
                        {card.icon}
                    </div>
                    <div className="card-info">
                        <div className="card-title">{card.title}</div>
                        <div className="card-count">{String(card.count).padStart(2, '0')}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskSummaryCards;
