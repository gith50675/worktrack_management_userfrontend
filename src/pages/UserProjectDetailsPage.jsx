import React from 'react'
import ProjectDetailsNavbar from '../components/userprojects/projectdetailsnavbar/ProjectDetailsNavbar'
import ProjecteDetailsForm from '../components/userprojects/projectdetailsforms/ProjecteDetailsForm'
import "./UserProjectDetailsPage.css";

const UserProjectDetailsPage = () => {
  return (
    <div className="project-details-page-container animate-fade-in-long">
      <ProjectDetailsNavbar />
      <div className="project-details-content-area animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <ProjecteDetailsForm />
      </div>
    </div>
  )
}

export default UserProjectDetailsPage
