import React, { useState } from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";

const AdminDashboard = (props) => {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 sm:p-6 lg:p-10">
      <Header changeUser={props.changeUser} />

      <div className="flex gap-2 mt-6 mb-4">
        <button
          onClick={() => setActiveTab("tasks")}
          className={`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2
            ${activeTab === "tasks"
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-800"}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          All Tasks
        </button>
        <button
          onClick={() => setActiveTab("create")}
          className={`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2
            ${activeTab === "create"
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-800"}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Create Task
        </button>
      </div>

      <div>
        {activeTab === "tasks" && <AllTask />}
        {activeTab === "create" && <CreateTask />}
      </div>
    </div>
  );
};

export default AdminDashboard;
