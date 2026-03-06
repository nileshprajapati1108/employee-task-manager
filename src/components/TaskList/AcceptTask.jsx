import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white rounded-2xl p-5 shadow-sm border border-amber-200 hover:shadow-md hover:border-amber-300 transition-all flex flex-col min-h-[260px]">
      <div className="flex justify-between items-center">
        <span className="bg-amber-100 text-amber-700 text-xs px-2.5 py-1 rounded-full font-semibold">{data.category}</span>
        <span className="text-xs text-slate-400">{data.date}</span>
      </div>

      <div className="mt-3">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-md border border-amber-100">
          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></span>
          In Progress
        </span>
      </div>

      <h2 className="mt-3 text-base font-bold text-slate-800 line-clamp-2">{data.title}</h2>
      <p className="text-sm mt-2 text-slate-500 leading-relaxed line-clamp-3 flex-grow">{data.description}</p>

      <div className="flex gap-2 mt-4">
        <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5 text-sm rounded-xl font-medium transition-colors flex items-center justify-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Complete
        </button>
        <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 text-sm rounded-xl font-medium transition-colors flex items-center justify-center gap-1">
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
