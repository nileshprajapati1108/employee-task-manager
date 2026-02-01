import React from "react";

const NewTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-[320px] h-auto min-h-[280px] 
      bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 
      rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 
      hover:scale-[1.02] transition-all duration-300 ease-in-out 
      border border-blue-300/30 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center">
        <span className="bg-white/20 backdrop-blur-sm text-xs px-3 py-1.5 rounded-full text-white font-semibold tracking-wide uppercase">
          {data.category}
        </span>
        <span className="text-xs text-white/80 font-medium bg-white/10 px-2 py-1 rounded-lg">
          {data.date}
        </span>
      </div>

      {/* Status Badge */}
      <div className="mt-3">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-100 bg-blue-900/30 px-2 py-1 rounded-lg">
          <span className="w-2 h-2 bg-blue-200 rounded-full animate-pulse"></span>
          New Task
        </span>
      </div>

      {/* Title */}
      <h2 className="mt-4 text-lg sm:text-xl font-bold text-white drop-shadow-sm line-clamp-2">
        {data.title}
      </h2>

      {/* Description */}
      <p className="text-sm mt-3 text-white/85 leading-relaxed line-clamp-3 flex-grow">
        {data.description}
      </p>

      {/* Action Button */}
      <div className="mt-5">
        <button className="w-full bg-white/20 backdrop-blur-sm hover:bg-emerald-500 
          active:bg-emerald-600 py-3 text-sm rounded-xl text-white font-semibold 
          shadow-md hover:shadow-lg transition-all duration-300 
          focus:outline-none focus:ring-2 focus:ring-white/50 
          flex items-center justify-center gap-2 border border-white/20 hover:border-emerald-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;