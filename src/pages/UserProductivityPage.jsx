import React from 'react'
import ProductivityNavbar from '../components/userproductivity/productivityNavbar/ProductivityNavbar'
import StatusCard from '../components/userproductivity/prductivitystatuscard/StatusCard'
import AllTasks from '../components/userproductivity/productivityallTasks/AllTasks'
import ProductivityChart from '../components/userproductivity/productivitychart/ProductivityChart'
import ApplicationUsage from '../components/userproductivity/applicationusage/ApplicationUsage'
import "./UserProductivityPage.css";

const UserProductivityPage = () => {
  return (
    <div className="productivity-page-container animate-fade-in-long">
      <ProductivityNavbar />
      <div className="productivity-content-area">
        <StatusCard />
        <div className="productivity-main-layout">
          <div className="productivity-left-column animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <AllTasks />
          </div>
          <div className="productivity-right-column animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <ProductivityChart />
            <ApplicationUsage />
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProductivityPage
