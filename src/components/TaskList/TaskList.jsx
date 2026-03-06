import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  if (!data || !data.tasks || data.tasks.length === 0) {
    return (
      <div className="mt-6 p-10 bg-white rounded-2xl border border-slate-200 text-center shadow-sm">
        <svg className="w-14 h-14 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 className="text-lg font-semibold text-slate-600">No Tasks Yet</h3>
        <p className="text-slate-400 mt-1 text-sm">Your tasks will appear here once assigned</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Your Tasks</h2>
          <p className="text-slate-400 text-sm">{data.tasks.length} tasks total</p>
        </div>
      </div>

      <div className="w-full overflow-x-auto py-2">
        <div className="flex gap-4 pb-2 min-w-min">
          {data.tasks.map((elem, idx) => {
            if (elem.active) return <AcceptTask key={idx} data={elem} />;
            if (elem.newTask) return <NewTask key={idx} data={elem} />;
            if (elem.completed) return <CompleteTask key={idx} data={elem} />;
            if (elem.failed) return <FailedTask key={idx} data={elem} />;
            return null;
          })}
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 mt-2 flex items-center justify-center gap-1">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
        Swipe to see more
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
      </p>
    </div>
  );
};

export default TaskList;
