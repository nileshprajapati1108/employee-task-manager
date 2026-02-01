import React from "react";

const TaskListNumbers = ({ data }) => {
  const stats = [
    {
      count: data.taskCount.newTask,
      label: "New Task",
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      bgColor: "from-blue-400 to-blue-600",
      shadowColor: "shadow-blue-500/30"
    },
    {
      count: data.taskCount.completed,
      label: "Completed",
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      bgColor: "from-emerald-400 to-emerald-600",
      shadowColor: "shadow-emerald-500/30"
    },
    {
      count: data.taskCount.active,
      label: "In Progress",
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: "from-yellow-400 to-orange-500",
      shadowColor: "shadow-yellow-500/30"
    },
    {
      count: data.taskCount.failed,
      label: "Failed",
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      bgColor: "from-red-400 to-red-600",
      shadowColor: "shadow-red-500/30"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mt-6 sm:mt-8 lg:mt-10 animate-fade-in">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className={`bg-gradient-to-br ${stat.bgColor} rounded-xl sm:rounded-2xl p-4 sm:p-6 
            shadow-xl ${stat.shadowColor} hover:scale-[1.02] transition-all duration-300
            flex flex-col justify-between min-h-[120px] sm:min-h-[140px]`}
        >
          <div className="flex justify-between items-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {stat.count}
            </h2>
            <div className="bg-white/20 p-2 rounded-lg">
              {stat.icon}
            </div>
          </div>
          <h3 className="text-sm sm:text-base lg:text-lg font-medium text-white/90 mt-2">
            {stat.label}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumbers;
