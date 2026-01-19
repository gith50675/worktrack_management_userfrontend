import React, { useEffect, useState } from "react";
import api from "../../../api/api";
import "./StatusCard.css";

const StatusCard = () => {
  const [status, setStatus] = useState({
    active_projects: 0,
    task_in_progress: 0,
    completed_tasks: 0,
    idle_time_minutes: 0,
  });

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await api.get(
          "/admin_app/dashboard/employee-status/"
        );
        setStatus(res.data);
      } catch (err) {
        console.error("Failed to load status", err);
      }
    };

    fetchStatus();
  }, []);

  const employeestatus = [
    {
      title: "Active Project",
      count: status.active_projects,
    },
    {
      title: "Task In Progress",
      count: status.task_in_progress,
    },
    {
      title: "Completed Tasks",
      count: status.completed_tasks,
    },
    {
      title: "Idle Time Today",
      count: `${status.idle_time_minutes} min`,
    },
  ];

  return (
    <div className="employee-status-space">
      {employeestatus.map((emplystat, index) => (
        <div className="employee-status-card" key={index}>
          <div className="stats_name">{emplystat.title}</div>
          <div className="numbers">{emplystat.count}</div>
        </div>
      ))}
    </div>
  );
};

export default StatusCard;
