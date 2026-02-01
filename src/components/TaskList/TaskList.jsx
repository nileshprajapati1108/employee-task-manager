import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  if (!data || !data.tasks || data.tasks.length === 0) {
    return (
      <div className="mt-8 p-8 bg-[#252525] rounded-2xl border border-gray-700/50 text-center">
        <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-400">No Tasks Yet</h3>
        <p className="text-gray-500 mt-2">Your tasks will appear here once assigned</p>
      </div>
    );
  }

  return (
    <div className="mt-6 sm:mt-8 animate-fade-in">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Your Tasks</h2>
          <p className="text-gray-400 text-sm">{data.tasks.length} tasks total</p>
        </div>
      </div>

      {/* Task Cards Container */}
      <div
        id="tasklist"
        className="w-full py-4 overflow-x-auto"
      >
        <div className="flex gap-4 sm:gap-5 pb-4 min-w-min">
          {data.tasks.map((elem, idx) => {
            if (elem.active) {
              return <AcceptTask key={idx} data={elem} />;
            } else if (elem.newTask) {
              return <NewTask key={idx} data={elem} />;
            } else if (elem.completed) {
              return <CompleteTask key={idx} data={elem} />;
            } else if (elem.failed) {
              return <FailedTask key={idx} data={elem} />;
            }
            return null;
          })}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center mt-2 gap-1">
        <span className="text-gray-500 text-xs flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Swipe to see more tasks
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default TaskList;
