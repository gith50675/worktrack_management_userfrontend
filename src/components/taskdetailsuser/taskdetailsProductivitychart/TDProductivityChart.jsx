import React, { useEffect, useState } from "react";
import api from "../../../api/api";
import "./TDProductivityChart.css";

const TDProductivityChart = ({ taskId }) => {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [loading, setLoading] = useState(false);

  // ⏱ Auto-resume on page load
  useEffect(() => {
    if (!taskId) return;

    const checkRunningSession = async () => {
      try {
        const res = await api.get(
          `/admin_app/tasks/${taskId}/running/`
        );

        if (res.data.running) {
          setRunning(true);
          setSeconds(res.data.elapsed_seconds);
        }
      } catch (err) {
        console.error("Auto-resume failed", err);
      }
    };

    checkRunningSession();
  }, [taskId]);

  // Timer tick
  useEffect(() => {
    let interval = null;

    if (running) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const startTask = async () => {
    setLoading(true);
    try {
      await api.post(`/admin_app/tasks/${taskId}/start/`);
      setRunning(true);
    } catch (err) {
      alert(err.response?.data?.error || "Failed to start task");
    } finally {
      setLoading(false);
    }
  };

  const stopTask = async () => {
    setLoading(true);
    try {
      const res = await api.post(`/admin_app/tasks/${taskId}/stop/`);
      setRunning(false);
      setSeconds(0);
      alert(`Worked ${res.data.duration_seconds} seconds`);
    } catch (err) {
      alert(err.response?.data?.error || "Failed to stop task");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = secs =>
    new Date(secs * 1000).toISOString().substring(11, 19);

  return (
    <>
      <div className="task-controls">
        <button
          className="start-btn"
          onClick={startTask}
          disabled={running || loading}
        >
          Start
        </button>

        <button
          className="stop-btn"
          onClick={stopTask}
          disabled={!running || loading}
        >
          Stop
        </button>
      </div>

      <div className="taskdetails-card">
        <h3 className="productivity-title">Productivity</h3>

        <div className="taskdetails-body">
          <div className="taskdetails-donut-wrapper">
            <div className="donut"></div>
          </div>

          <div className="taskdetails-legend">
            <div>Timer: {formatTime(seconds)}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TDProductivityChart;
