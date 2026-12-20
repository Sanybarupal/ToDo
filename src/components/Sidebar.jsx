
import { useState } from "react";
import {
  Sun,
  Star,
  CalendarDays,
  User,
  House,
  Plus,
  ListTodo,
  Briefcase,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Settings
} from "lucide-react";

import "./sidebar.css";

function Sidebar({ activeList = "My Day", onSelectList, appname }) {
  const [showLists, setShowLists] = useState(true);

  const smartLists = [
    { name: "My Day", icon: Sun, count: 3 },
    { name: "Important", icon: Star, count: 5 },
    { name: "Planned", icon: CalendarDays, count: 4 },
    { name: "Assigned to me", icon: User, count: 2 },
    { name: "Tasks", icon: House, count: 12 }
  ];

  const customLists = [
    { name: "Personal", icon: ListTodo },
    { name: "Work", icon: Briefcase },
    { name: "Learning", icon: BookOpen }
  ];

  const selectList = (name) => {
    onSelectList?.(name);
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span>✓</span>
          <h2>{appname}</h2>
        </div>
      </div>

      {/* Search */}
      <div className="sidebar-search">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Search"
        />
      </div>

      {/* Smart Lists */}
      <div className="sidebar-section">
        <p className="section-heading">
          SMART LISTS
        </p>

        <nav className="sidebar-nav">
          {smartLists.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`sidebar-item ${
                  activeList === item.name ? "active" : ""
                }`}
                onClick={() => selectList(item.name)}
              >
                <Icon size={19} />

                <span>{item.name}</span>

                <small>{item.count}</small>
              </button>
            );
          })}
        </nav>
      </div>

      {/* My Lists */}
      <div className="sidebar-section custom-section">

        <div className="section-title">
          <button onClick={() => setShowLists(!showLists)}>
            {showLists ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
            <span>MY LISTS</span>
          </button>

          <button
            className="add-list-btn"
            title="Add new list"
          >
            <Plus size={19} />
          </button>
        </div>

        {showLists && (
          <nav className="sidebar-nav">
            {customLists.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`sidebar-item ${
                    activeList === item.name ? "active" : ""
                  }`}
                  onClick={() => selectList(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Bottom Settings */}
      <div className="sidebar-footer">
        <button
  className={`sidebar-item ${
    activeList === "Settings" ? "active" : ""
  }`}
  onClick={() => selectList("Settings")}
>
  <Settings size={19} />
  <span>Settings</span>
</button>
      </div>

    </aside>
  );
}

export default Sidebar;
