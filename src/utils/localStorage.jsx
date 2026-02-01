const employees = [
  {
    id: 1,
    firstName: "Rohit",
    email: "e@e.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        title: "Design Login Page",
        description: "Create responsive login UI using Tailwind CSS",
        date: "2024-02-20",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar",
        date: "2024-02-18",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Update README",
        description: "Add project setup instructions",
        date: "2024-02-15",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 2,
    firstName: "Amit",
    email: "employee2@company.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Dashboard UI",
        description: "Build employee dashboard layout",
        date: "2024-02-21",
        category: "UI",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Integrate API",
        description: "Connect frontend with backend API",
        date: "2024-02-19",
        category: "Backend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Form Validation",
        description: "Handle form errors properly",
        date: "2024-02-16",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Refactor Code",
        description: "Improve code readability",
        date: "2024-02-14",
        category: "Refactor",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 3,
    firstName: "Priya",
    email: "employee3@company.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Write Unit Tests",
        description: "Add tests for auth module",
        date: "2024-02-22",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Optimize Images",
        description: "Compress images for better performance",
        date: "2024-02-19",
        category: "Performance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Deployment Issue",
        description: "Resolve build error on server",
        date: "2024-02-17",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 4,
    firstName: "Neha",
    email: "employee4@company.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create API Docs",
        description: "Document all REST APIs",
        date: "2024-02-20",
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Role Based Auth",
        description: "Implement admin/employee roles",
        date: "2024-02-18",
        category: "Authentication",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix CSS Issues",
        description: "Resolve UI bugs on mobile",
        date: "2024-02-16",
        category: "UI",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 5,
    firstName: "Suresh",
    email: "employee5@company.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Setup Project",
        description: "Initialize MERN stack project",
        date: "2024-02-21",
        category: "Setup",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Deploy App",
        description: "Deploy app on Render",
        date: "2024-02-19",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Login Bug",
        description: "Resolve login redirect issue",
        date: "2024-02-17",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin =[{
  "id": 1,
  "email": "admin@company.com",
  "password": "123",
  "role": "admin"
}]

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return {employees,admin};
};