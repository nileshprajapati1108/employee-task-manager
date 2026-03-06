import React, { useState } from 'react'

const Header = ({ changeUser, data }) => {
  const [showMenu, setShowMenu] = useState(false);
  const userName = data ? data.firstName : "Admin";

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    changeUser(null);
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
      <div>
        <p className="text-sm text-slate-500">Hello,</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 flex items-center gap-2">
          {userName} <span className="text-2xl">👋</span>
        </h2>
        <p className="text-slate-400 text-sm mt-0.5">{data ? "Employee Dashboard" : "Admin Dashboard"}</p>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
        <div className="hidden md:block text-right">
          <p className="text-slate-400 text-sm">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 sm:w-11 sm:h-11 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-base hover:bg-indigo-700 transition-colors"
          >
            {userName.charAt(0).toUpperCase()}
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-slate-800 font-medium text-sm">{userName}</p>
                <p className="text-slate-400 text-xs">{data ? data.email : "admin@company.com"}</p>
              </div>
              <button
                onClick={logOutUser}
                className="w-full px-4 py-3 text-left text-red-500 hover:bg-red-50 flex items-center gap-2 transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Log Out
              </button>
            </div>
          )}
        </div>

        <button
          onClick={logOutUser}
          className="sm:hidden bg-red-50 text-red-500 border border-red-200 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Header
