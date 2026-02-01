import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-[320px] h-auto min-h-[280px] 
      bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 
      rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/20 
      hover:scale-[1.02] transition-all duration-300 ease-in-out 
      border border-green-300/30 flex flex-col">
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
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-100 bg-emerald-900/30 px-2 py-1 rounded-lg">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Completed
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

      {/* Completed Badge */}
      <div className="mt-5">
        <div className="w-full bg-white/20 backdrop-blur-sm py-3 text-sm rounded-xl 
          text-white font-semibold flex items-center justify-center gap-2 border border-white/20">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Task Completed
        </div>
      </div>
    </div>
  );
};

export default CompleteTask;