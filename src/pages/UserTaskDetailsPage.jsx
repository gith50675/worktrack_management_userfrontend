import React from 'react'
import TaskDetailsNavbar from '../components/taskdetailsuser/taskdetailsNavbar/TaskDetailsNavbar'
import TaskDetailsForm from '../components/taskdetailsuser/taskdeailsLeftform/TaskDetailsForm'
import TDProductivityChart from '../components/taskdetailsuser/taskdetailsProductivitychart/TDProductivityChart'
import TdApplicationUsage from '../components/taskdetailsuser/tdapplicationusage/TdApplicationUsage'
import { useParams } from 'react-router-dom'
import "./UserTaskDetailsPage.css";

const UserTaskDetailsPage = () => {
  const { id } = useParams()

  return (
    <div className="task-details-page-wrapper">
      <TaskDetailsNavbar />

      <div className="task-details-content">
        <div className="task-details-grid">
          {/* LEFT COLUMN */}
          <div className="task-form-pane">
            <TaskDetailsForm />
          </div>

          {/* RIGHT COLUMN */}
          <div className="task-stats-pane">
            <TDProductivityChart taskId={id} />
            <TdApplicationUsage />
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserTaskDetailsPage
