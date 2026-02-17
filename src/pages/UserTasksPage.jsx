import React, { useState, useEffect } from "react";
import TaskNavbar from "../components/usertasks/tasknavbar/TaskNavbar";
import TaskSummaryCards from "../components/usertasks/tasksummarycards/TaskSummaryCards";
import TaskTable from "../components/usertasks/tasktable/TaskTable";
import api from "../api/api";
import "./UserTasksPage.css";
import { HiPlus } from "react-icons/hi";

const UserTasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const getTasks = async (query = "") => {
    try {
      setLoading(true);

      const res = await api.get("/admin_app/tasks/user/", {
        params: { search: query },
      });

      setTasks(res.data.tasks || []);
    } catch (error) {
      console.error("Error fetching user tasks:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getTasks(search);
    }, 400); // debounce

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="tasks-page-container animate-fade-in-long">
      <TaskNavbar onSearch={setSearch} />

      <div className="tasks-content-area animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="tasks-header-section">
          <h2>My tasks</h2>
        </div>

        <TaskSummaryCards />

        {loading ? (
          <div className="loading-state">
            <p>Loading tasks...</p>
          </div>
        ) : (
          <TaskTable tasks={tasks} />
        )}
      </div>
    </div>
  );
};

export default UserTasksPage;
