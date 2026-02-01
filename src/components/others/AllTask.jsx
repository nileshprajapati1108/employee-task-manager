import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  if (!userData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#252525] p-4 sm:p-6 rounded-2xl mt-4 text-white border border-gray-700/50 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">All Employees</h2>
          <p className="text-gray-400 text-sm">{userData.length} employees total</p>
        </div>
      </div>

      {/* Table Header - Desktop */}
      <div className="hidden lg:grid grid-cols-5 gap-4 text-sm mb-4 px-4 py-3 bg-[#1c1c1c] rounded-xl">
        <span className="text-gray-400 font-semibold">Employee Name</span>
        <span className="text-gray-400 font-semibold text-center">New Tasks</span>
        <span className="text-gray-400 font-semibold text-center">Active</span>
        <span className="text-gray-400 font-semibold text-center">Completed</span>
        <span className="text-gray-400 font-semibold text-center">Failed</span>
      </div>

      {/* Employee Cards */}
      <div className="space-y-3">
        {userData.map((elem, idx) => (
          <div
            key={idx}
            className="border border-gray-700/50 bg-[#1c1c1c] p-4 sm:p-5 rounded-xl 
              hover:border-emerald-500/50 hover:bg-[#1c1c1c]/80 transition-all duration-300"
          >
            {/* Desktop View */}
            <div className="hidden lg:grid grid-cols-5 gap-4 items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                  {elem.firstName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{elem.firstName}</h3>
                  <p className="text-gray-500 text-xs">{elem.email}</p>
                </div>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 font-bold">
                  {elem.taskCount.newTask}
                </span>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-yellow-500/20 text-yellow-400 font-bold">
                  {elem.taskCount.active}
                </span>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold">
                  {elem.taskCount.completed}
                </span>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-red-500/20 text-red-400 font-bold">
                  {elem.taskCount.failed}
                </span>
              </div>
            </div>

            {/* Mobile View */}
            <div className="lg:hidden">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {elem.firstName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">{elem.firstName}</h3>
                  <p className="text-gray-500 text-sm">{elem.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-blue-500/10 rounded-lg p-3 text-center">
                  <p className="text-blue-400 font-bold text-xl">{elem.taskCount.newTask}</p>
                  <p className="text-gray-500 text-xs">New</p>
                </div>
                <div className="bg-yellow-500/10 rounded-lg p-3 text-center">
                  <p className="text-yellow-400 font-bold text-xl">{elem.taskCount.active}</p>
                  <p className="text-gray-500 text-xs">Active</p>
                </div>
                <div className="bg-emerald-500/10 rounded-lg p-3 text-center">
                  <p className="text-emerald-400 font-bold text-xl">{elem.taskCount.completed}</p>
                  <p className="text-gray-500 text-xs">Done</p>
                </div>
                <div className="bg-red-500/10 rounded-lg p-3 text-center">
                  <p className="text-red-400 font-bold text-xl">{elem.taskCount.failed}</p>
                  <p className="text-gray-500 text-xs">Failed</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
