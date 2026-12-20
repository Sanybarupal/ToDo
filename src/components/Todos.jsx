
import { useState } from "react";

import TodoItem from "./Todoitem";
import TaskDetails from "./TaskDetails";

import {
  Search,
  Plus,
  Sun
} from "lucide-react";

import "./todos.css";

function Todos({ activeList = "My Day" }) {

 // Initial Tasks
const [tasks, setTasks] = useState([
  {
    id: 1,
    title: "Complete React Learning",
    completed: false,
    important: true,
    notes: "Learn React components, props and state.",
    dueDate: "2026-12-21",
    reminder: "10:00"
  },
  {
    id: 2,
    title: "Develop Todo Application",
    completed: false,
    important: true,
    notes: "Build Sidebar, Todo List and Task Details components.",
    dueDate: "2026-12-22",
    reminder: "11:00"
  },
  {
    id: 3,
    title: "Practice JavaScript",
    completed: true,
    important: false,
    notes: "Practice ES6, array methods and functions.",
    dueDate: "2026-12-20",
    reminder: ""
  },
  {
    id: 4,
    title: "Research AI Tools",
    completed: false,
    important: true,
    notes: "Explore OpenRouter, Amazon Bedrock and AI agents.",
    dueDate: "2026-12-23",
    reminder: "12:00"
  },
  {
    id: 5,
    title: "Review Daily Work Tasks",
    completed: false,
    important: false,
    notes: "Check pending tasks and update progress.",
    dueDate: "2026-12-20",
    reminder: "17:00"
  },
  {
    id: 6,
    title: "Complete UI/UX Improvements",
    completed: false,
    important: true,
    notes: "Improve responsive layout, sidebar and mobile design.",
    dueDate: "2026-12-24",
    reminder: "15:00"
  }
]);

  // States
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);

  // Add Task
  const addTask = () => {

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      completed: false,
      important: false,
      notes: "",
      dueDate: "",
      reminder: ""
    };

    setTasks(prev => [...prev, task]);
    setNewTask("");
  };

  // Complete Task
  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));

    setSelectedTask(current =>
      current?.id === id ? null : current
    );
  };

  // Update Task
  const updateTask = (id, updates) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...updates }
          : task
      )
    );
  };

  // Filter Tasks
  const filteredTasks = tasks.filter(task => {

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    let matchesList = true;

    if (activeList === "Important") {
      matchesList = task.important;
    }

    if (activeList === "Completed") {
      matchesList = task.completed;
    }

    if (activeList === "Tasks") {
      matchesList = true;
    }

    if (activeList === "My Day") {
      matchesList = true;
    }

    if (activeList === "Planned") {
      matchesList = Boolean(task.dueDate);
    }

    return matchesSearch && matchesList;
  });

  // Task Counts
  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  const pendingCount = tasks.filter(
    task => !task.completed
  ).length;

  return (
    <div className="todos-container">

      {/* Header */}
      <div className="todos-header">

        <div className="todos-heading">
          <div className="todos-title">
            {activeList === "My Day" && (
              <Sun size={25} color="#2563eb" />
            )}

            <h2>{activeList}</h2>
          </div>

          <p>
            {pendingCount} pending tasks · {completedCount} completed
          </p>
        </div>

        <span className="task-count">
          {filteredTasks.length} Tasks
        </span>

      </div>

      {/* Search */}
      <div className="todos-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search your tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Add Task */}
      <div className="add-task">

        <Plus size={20} color="#2563eb" />

        <input
          type="text"
          placeholder="Add a task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button onClick={addTask}>
          Add
        </button>

      </div>

      {/* Task List */}
      <div className="todo-list">

        {filteredTasks.length === 0 ? (

          <div className="empty-message">
            <h3>No tasks found</h3>
            <p>Add a new task to get started.</p>
          </div>

        ) : (

          filteredTasks.map(task => (

            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onSelect={setSelectedTask}
            />

          ))

        )}

      </div>

      {/* Task Details Panel */}
      {selectedTask && (

        <TaskDetails
          task={
            tasks.find(
              task => task.id === selectedTask.id
            )
          }
          onClose={() => setSelectedTask(null)}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />

      )}

    </div>
  );
}

export default Todos;
