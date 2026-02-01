import React from "react";

const FailedTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-[320px] h-auto min-h-[280px] 
      bg-gradient-to-br from-red-400 via-red-500 to-rose-600 
      rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 
      hover:scale-[1.02] transition-all duration-300 ease-in-out 
      border border-red-300/30 flex flex-col">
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
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-100 bg-red-900/30 px-2 py-1 rounded-lg">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Failed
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

      {/* Failed Badge */}
      <div className="mt-5">
        <div className="w-full bg-white/20 backdrop-blur-sm py-3 text-sm rounded-xl 
          text-white font-semibold flex items-center justify-center gap-2 border border-white/20">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Task Failed
        </div>
      </div>
    </div>
  );
};

export default FailedTask;