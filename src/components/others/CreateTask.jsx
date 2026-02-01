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
          taskCount: {
            ...emp.taskCount,
            newTask: emp.taskCount.newTask + 1,
          },
        };
      }
      return emp;
    });

    setUserData(updatedEmployees);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    // Reset form
    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");

    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="animate-fade-in">
      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2 animate-fade-in">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Task Created Successfully!
        </div>
      )}

      <form onSubmit={submitHandler} className="max-w-2xl mx-auto">
        <div className="bg-[#252525] p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-700/50">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Create New Task</h2>
              <p className="text-gray-400 text-sm">Assign tasks to your employees</p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {/* Task Title */}
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">Task Title</label>
              <input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Enter task title"
                className="w-full p-3 sm:p-4 rounded-xl bg-[#1c1c1c] border border-gray-600 text-white
                  placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                  outline-none transition-all duration-300"
                required
              />
            </div>

            {/* Task Description */}
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">Description</label>
              <textarea
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                placeholder="Enter task description"
                rows={3}
                className="w-full p-3 sm:p-4 rounded-xl bg-[#1c1c1c] border border-gray-600 text-white
                  placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                  outline-none transition-all duration-300 resize-none"
                required
              />
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Due Date */}
              <div>
                <label className="block text-gray-400 text-sm font-medium mb-2">Due Date</label>
                <input
                  type="date"
                  value={taskDate}
                  onChange={(e) => setTaskDate(e.target.value)}
                  className="w-full p-3 sm:p-4 rounded-xl bg-[#1c1c1c] border border-gray-600 text-white
                    focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                    outline-none transition-all duration-300"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-gray-400 text-sm font-medium mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 sm:p-4 rounded-xl bg-[#1c1c1c] border border-gray-600 text-white
                    focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                    outline-none transition-all duration-300"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Design">Design</option>
                  <option value="Development">Development</option>
                  <option value="Bug Fix">Bug Fix</option>
                  <option value="Testing">Testing</option>
                  <option value="Documentation">Documentation</option>
                  <option value="Deployment">Deployment</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Assign To */}
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">Assign To</label>
              <select
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
                className="w-full p-3 sm:p-4 rounded-xl bg-[#1c1c1c] border border-gray-600 text-white
                  focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                  outline-none transition-all duration-300"
                required
              >
                <option value="">Select Employee</option>
                {userData && userData.map((emp, idx) => (
                  <option key={idx} value={emp.firstName}>{emp.firstName} - {emp.email}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 
                hover:from-emerald-600 hover:to-emerald-700
                text-white py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg
                shadow-lg hover:shadow-emerald-500/30 transition-all duration-300
                flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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