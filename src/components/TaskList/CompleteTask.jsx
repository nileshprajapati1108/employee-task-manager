import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white rounded-2xl p-5 shadow-sm border border-green-200 hover:shadow-md hover:border-green-300 transition-all flex flex-col min-h-[260px]">
      <div className="flex justify-between items-center">
        <span className="bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-semibold">{data.category}</span>
        <span className="text-xs text-slate-400">{data.date}</span>
      </div>

      <div className="mt-3">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Completed
        </span>
      </div>

      <h2 className="mt-3 text-base font-bold text-slate-800 line-clamp-2">{data.title}</h2>
      <p className="text-sm mt-2 text-slate-500 leading-relaxed line-clamp-3 flex-grow">{data.description}</p>

      <div className="mt-4 w-full bg-green-50 border border-green-200 py-2.5 text-sm rounded-xl text-green-700 font-medium flex items-center justify-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Task Completed
      </div>
    </div>
  );
};

export default CompleteTask;
