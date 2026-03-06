import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData] = useContext(AuthContext);

  if (!userData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl mt-4 border border-slate-200 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">All Employees</h2>
          <p className="text-slate-400 text-sm">{userData.length} employees total</p>
        </div>
      </div>

      {/* Table Header */}
      <div className="hidden lg:grid grid-cols-5 gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-100">
        <span>Employee</span>
        <span className="text-center">New</span>
        <span className="text-center">Active</span>
        <span className="text-center">Completed</span>
        <span className="text-center">Failed</span>
      </div>

      <div className="space-y-2">
        {userData.map((elem, idx) => (
          <div key={idx} className="border border-slate-100 bg-white p-4 rounded-xl hover:border-indigo-200 hover:bg-slate-50/50 transition-all">
            {/* Desktop */}
            <div className="hidden lg:grid grid-cols-5 gap-4 items-center">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {elem.firstName.charAt(0)}
                </div>
                <div>
                  <p className="text-slate-800 font-semibold text-sm">{elem.firstName}</p>
                  <p className="text-slate-400 text-xs">{elem.email}</p>
                </div>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 text-blue-600 font-bold text-sm border border-blue-100">{elem.taskCount.newTask}</span>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-50 text-amber-600 font-bold text-sm border border-amber-100">{elem.taskCount.active}</span>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-green-50 text-green-600 font-bold text-sm border border-green-100">{elem.taskCount.completed}</span>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-red-50 text-red-500 font-bold text-sm border border-red-100">{elem.taskCount.failed}</span>
              </div>
            </div>

            {/* Mobile */}
            <div className="lg:hidden">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  {elem.firstName.charAt(0)}
                </div>
                <div>
                  <p className="text-slate-800 font-semibold">{elem.firstName}</p>
                  <p className="text-slate-400 text-sm">{elem.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
                  <p className="text-blue-600 font-bold text-lg">{elem.taskCount.newTask}</p>
                  <p className="text-slate-400 text-xs">New</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-2 text-center border border-amber-100">
                  <p className="text-amber-600 font-bold text-lg">{elem.taskCount.active}</p>
                  <p className="text-slate-400 text-xs">Active</p>
                </div>
                <div className="bg-green-50 rounded-lg p-2 text-center border border-green-100">
                  <p className="text-green-600 font-bold text-lg">{elem.taskCount.completed}</p>
                  <p className="text-slate-400 text-xs">Done</p>
                </div>
                <div className="bg-red-50 rounded-lg p-2 text-center border border-red-100">
                  <p className="text-red-500 font-bold text-lg">{elem.taskCount.failed}</p>
                  <p className="text-slate-400 text-xs">Failed</p>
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
