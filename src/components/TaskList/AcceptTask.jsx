import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-[320px] h-auto min-h-[280px] 
      bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 
      rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:shadow-yellow-500/20 
      hover:scale-[1.02] transition-all duration-300 ease-in-out 
      border border-yellow-300/30 flex flex-col">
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
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-100 bg-yellow-900/30 px-2 py-1 rounded-lg">
          <span className="w-2 h-2 bg-yellow-200 rounded-full animate-pulse"></span>
          In Progress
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

      {/* Action Buttons */}
      <div className="flex gap-3 mt-5">
        <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 
          py-3 text-sm rounded-xl text-white font-semibold shadow-md hover:shadow-lg 
          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400
          flex items-center justify-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Complete
        </button>
        <button className="flex-1 bg-red-500 hover:bg-red-600 active:bg-red-700 
          py-3 text-sm rounded-xl text-white font-semibold shadow-md hover:shadow-lg 
          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400
          flex items-center justify-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;