import React, { useState } from 'react'

const Header = ({ changeUser, data }) => {
  const [showMenu, setShowMenu] = useState(false);

  const userName = data ? data.firstName : "Admin";

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    changeUser(null);
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 animate-fade-in">
      {/* Greeting */}
      <div>
        <h1 className="text-lg sm:text-xl text-gray-400 font-medium">
          Hello,
        </h1>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white flex items-center gap-2">
          {userName}
          <span className="text-2xl sm:text-3xl">👋</span>
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          {data ? "Employee Dashboard" : "Admin Dashboard"}
        </p>
      </div>

      {/* Right Side - Profile & Logout */}
      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
        {/* Date & Time */}
        <div className="hidden md:block text-right">
          <p className="text-gray-400 text-sm">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        {/* Profile Icon */}
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 
              rounded-full flex items-center justify-center text-white font-bold text-lg
              hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300"
          >
            {userName.charAt(0).toUpperCase()}
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-[#252525] rounded-xl shadow-xl border border-gray-700 overflow-hidden z-50 animate-fade-in">
              <div className="px-4 py-3 border-b border-gray-700">
                <p className="text-white font-medium">{userName}</p>
                <p className="text-gray-400 text-xs">{data ? data.email : "admin@company.com"}</p>
              </div>
              <button 
                onClick={logOutUser}
                className="w-full px-4 py-3 text-left text-red-400 hover:bg-red-500/10 
                  flex items-center gap-2 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Log Out
              </button>
            </div>
          )}
        </div>

        {/* Logout Button - Mobile visible */}
        <button 
          onClick={logOutUser} 
          className="sm:hidden bg-red-500/10 text-red-400 border border-red-500/30 
            px-4 py-2 rounded-lg font-medium text-sm
            hover:bg-red-500 hover:text-white transition-all duration-300
            flex items-center gap-2"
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