import React, { useState } from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";

const AdminDashboard = (props) => {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div className="min-h-screen w-full bg-[#1c1c1c] p-4 sm:p-6 lg:p-10">
      <Header changeUser={props.changeUser} />
      
      {/* Tab Navigation */}
      <div className="flex gap-2 sm:gap-4 mt-6 sm:mt-8 mb-4 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab("tasks")}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 whitespace-nowrap
            ${activeTab === "tasks" 
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" 
              : "bg-[#252525] text-gray-400 hover:bg-[#303030] hover:text-white"}`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            All Tasks
          </span>
        </button>
        <button
          onClick={() => setActiveTab("create")}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 whitespace-nowrap
            ${activeTab === "create" 
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" 
              : "bg-[#252525] text-gray-400 hover:bg-[#303030] hover:text-white"}`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Create Task
          </span>
        </button>
      </div>

      {/* Content */}
      <div className="animate-fade-in">
        {activeTab === "tasks" && <AllTask />}
        {activeTab === "create" && <CreateTask />}
      </div>
    </div>
  );
};

export default AdminDashboard;
