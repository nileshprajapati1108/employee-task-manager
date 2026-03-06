import React from "react";

const NewTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white rounded-2xl p-5 shadow-sm border border-blue-200 hover:shadow-md hover:border-blue-300 transition-all flex flex-col min-h-[260px]">
      <div className="flex justify-between items-center">
        <span className="bg-blue-100 text-blue-700 text-xs px-2.5 py-1 rounded-full font-semibold">{data.category}</span>
        <span className="text-xs text-slate-400">{data.date}</span>
      </div>

      <div className="mt-3">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md border border-blue-100">
          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
          New Task
        </span>
      </div>

      <h2 className="mt-3 text-base font-bold text-slate-800 line-clamp-2">{data.title}</h2>
      <p className="text-sm mt-2 text-slate-500 leading-relaxed line-clamp-3 flex-grow">{data.description}</p>

      <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-sm rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Accept Task
      </button>
    </div>
  );
};

export default NewTask;
