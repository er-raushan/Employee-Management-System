const employees = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page using React and Tailwind CSS.",
        taskDate: "2026-12-15",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Navbar",
        taskDescription: "Build a responsive navigation bar.",
        taskDate: "2026-12-12",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix UI Bugs",
        taskDescription: "Identify and fix alignment issues in the dashboard.",
        taskDate: "2026-12-17",
        category: "Bug Fix"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Integrate the user authentication API.",
        taskDate: "2026-12-10",
        category: "Backend"
      }
    ]
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Dashboard",
        taskDescription: "Develop the main employee dashboard.",
        taskDate: "2026-12-16",
        category: "Development"
      },
      {
        active: false,
        newTask: true,
        completed: true,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Document project setup and installation steps.",
        taskDate: "2026-12-11",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Testing Components",
        taskDescription: "Test reusable React components.",
        taskDate: "2026-12-18",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: true,
        taskTitle: "Database Setup",
        taskDescription: "Configure MongoDB database connection.",
        taskDate: "2026-12-09",
        category: "Backend"
      }
    ]
  },
  {
    id: 3,
    name: "Rohan Kumar",
    email: "rohan.kumar@gmail.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Profile Page",
        taskDescription: "Develop an employee profile page.",
        taskDate: "2026-12-15",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update CSS",
        taskDescription: "Improve styling and responsiveness.",
        taskDate: "2026-12-12",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Search",
        taskDescription: "Add search functionality to the employee list.",
        taskDate: "2026-12-19",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Responsive Testing",
        taskDescription: "Test the application on different screen sizes.",
        taskDate: "2026-12-10",
        category: "Testing"
      }
    ]
  },
  {
    id: 4,
    name: "Sneha Singh",
    email: "sneha.singh@gmail.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 3,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Registration Form",
        taskDescription: "Build a user registration form with validation.",
        taskDate: "2026-12-16",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Authentication",
        taskDescription: "Resolve login authentication issues.",
        taskDate: "2026-12-11",
        category: "Bug Fix"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Add Logout Feature",
        taskDescription: "Implement logout functionality.",
        taskDate: "2026-12-20",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email Verification",
        taskDescription: "Implement email verification functionality.",
        taskDate: "2026-12-09",
        category: "Backend"
      }
    ]
  },
  {
    id: 5,
    name: "Aditya Raj",
    email: "aditya.raj@gmail.com",
    password: "123",
    taskCounts: {
      active: 4,
      newTask: 2,
      completed: 1,
      failed: 3
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Task Manager",
        taskDescription: "Develop a task management interface.",
        taskDate: "2026-12-17",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Footer",
        taskDescription: "Design and implement the website footer.",
        taskDate: "2026-12-12",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Filters",
        taskDescription: "Add category-based task filtering.",
        taskDate: "2026-12-19",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Performance Testing",
        taskDescription: "Identify performance issues in the application.",
        taskDate: "2026-12-10",
        category: "Testing"
      }
    ]
  }
];


const Admin = [
  {
    id: 1,
    name: "Rahul Mehta",
    email: "admin@g.com",
    password: "123"
  }
];


export const setLocalStrage=()=>{
    localStorage.setItem("employees",JSON.stringify(employees))
    localStorage.setItem("Admin",JSON.stringify(Admin))
}

export const getLocalStrage=()=>{
        const Employee= JSON.parse(localStorage.getItem("employees"));
        const Admin= JSON.parse(localStorage.getItem("Admin"));
        return {Employee,Admin}
}


