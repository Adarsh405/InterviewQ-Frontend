import React from "react";
import { Code, LayoutDashboard, BookOpen, RefreshCw } from "lucide-react";

function Navbar({ onRefresh }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">
          <Code size={24} />
        </div>

        <div>
          <h2>Interview Prep</h2>
          <span>Learn. Practice. Succeed.</span>
        </div>
      </div>

      <div className="navbar-links">
        <a href="#dashboard">
          <LayoutDashboard size={18} />
          Dashboard
        </a>

        <a href="#questions">
          <BookOpen size={18} />
          Questions
        </a>

        <button
          className="refresh-button"
          onClick={onRefresh}
          title="Refresh questions"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
