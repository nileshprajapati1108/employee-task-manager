import React from "react";

const TaskListNumbers = ({ data }) => {
  const stats = [
    {
      count: data.taskCount.newTask,
      label: "New Tasks",
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>,
      bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", iconBg: "bg-blue-100", iconText: "text-blue-600"
    },
    {
      count: data.taskCount.completed,
      label: "Completed",
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>,
      bg: "bg-green-50", border: "border-green-200", text: "text-green-700", iconBg: "bg-green-100", iconText: "text-green-600"
    },
    {
      count: data.taskCount.active,
      label: "In Progress",
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", iconBg: "bg-amber-100", iconText: "text-amber-600"
    },
    {
      count: data.taskCount.failed,
      label: "Failed",
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>,
      bg: "bg-red-50", border: "border-red-200", text: "text-red-700", iconBg: "bg-red-100", iconText: "text-red-500"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
      {stats.map((stat, i) => (
        <div key={i} className={`${stat.bg} border ${stat.border} rounded-xl p-4 sm:p-5`}>
          <div className="flex items-center justify-between mb-3">
            <div className={`w-9 h-9 ${stat.iconBg} rounded-lg flex items-center justify-center ${stat.iconText}`}>
              {stat.icon}
            </div>
          </div>
          <p className={`text-3xl font-bold ${stat.text}`}>{stat.count}</p>
          <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumbers;
