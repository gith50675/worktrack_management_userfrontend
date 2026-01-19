import React from 'react'
import TaskDetailsNavbar from '../components/taskdetailsuser/taskdetailsNavbar/TaskDetailsNavbar'
import TaskDetailsForm from '../components/taskdetailsuser/taskdeailsLeftform/TaskDetailsForm'
import TDProductivityChart from '../components/taskdetailsuser/taskdetailsProductivitychart/TDProductivityChart'
import TdApplicationUsage from '../components/taskdetailsuser/tdapplicationusage/TdApplicationUsage'
import { useParams } from 'react-router-dom'
const UserTaskDetailsPage = () => {
  const {id} = useParams()
  
  
  return (
    <div>
      <TaskDetailsNavbar/>
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <div><TaskDetailsForm/></div>
        <div>
          <TDProductivityChart taskId={id}/>
          <TdApplicationUsage/>
        </div>
      </div>
    </div>
  )
}

export default UserTaskDetailsPage
