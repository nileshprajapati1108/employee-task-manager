import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();
    const task = {
      title: taskTitle,
      description: taskDescription,
      date: taskDate,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    const updatedEmployees = userData.map((emp) => {
      if (emp.firstName.toLowerCase() === assignTo.toLowerCase()) {
        return {
          ...emp,
          tasks: [...emp.tasks, task],
          taskCount: { ...emp.taskCount, newTask: emp.taskCount.newTask + 1 },
        };
      }
      return emp;
    });

    setUserData(updatedEmployees);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    setTaskTitle(""); setTaskDescription(""); setTaskDate(""); setAssignTo(""); setCategory("");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const inputClass = "w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-800 placeholder-slate-400 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all";

  return (
    <div>
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Task Created Successfully!
        </div>
      )}

      <form onSubmit={submitHandler} className="max-w-2xl mx-auto">
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 mt-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Create New Task</h2>
              <p className="text-slate-400 text-sm">Assign tasks to employees</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Task Title</label>
              <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Enter task title" className={inputClass} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} placeholder="Enter task description" rows={3} className={inputClass + " resize-none"} required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
                <input type="date" value={taskDate} onChange={(e) => setTaskDate(e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass} required>
                  <option value="">Select Category</option>
                  <option>Design</option>
                  <option>Development</option>
                  <option>Bug Fix</option>
                  <option>Testing</option>
                  <option>Documentation</option>
                  <option>Deployment</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Assign To</label>
              <select value={assignTo} onChange={(e) => setAssignTo(e.target.value)} className={inputClass} required>
                <option value="">Select Employee</option>
                {userData && userData.map((emp, idx) => (
                  <option key={idx} value={emp.firstName}>{emp.firstName} — {emp.email}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2 mt-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Create Task
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
