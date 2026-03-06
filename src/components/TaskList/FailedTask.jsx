import React from "react";

const FailedTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white rounded-2xl p-5 shadow-sm border border-red-200 hover:shadow-md hover:border-red-300 transition-all flex flex-col min-h-[260px]">
      <div className="flex justify-between items-center">
        <span className="bg-red-100 text-red-600 text-xs px-2.5 py-1 rounded-full font-semibold">{data.category}</span>
        <span className="text-xs text-slate-400">{data.date}</span>
      </div>

      <div className="mt-3">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-500 bg-red-50 px-2 py-1 rounded-md border border-red-100">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Failed
        </span>
      </div>

      <h2 className="mt-3 text-base font-bold text-slate-800 line-clamp-2">{data.title}</h2>
      <p className="text-sm mt-2 text-slate-500 leading-relaxed line-clamp-3 flex-grow">{data.description}</p>

      <div className="mt-4 w-full bg-red-50 border border-red-200 py-2.5 text-sm rounded-xl text-red-500 font-medium flex items-center justify-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Task Failed
      </div>
    </div>
  );
};

export default FailedTask;
