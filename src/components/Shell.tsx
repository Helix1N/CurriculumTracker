import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, LayoutGrid, Settings as SettingsIcon, Calendar as CalendarIcon } from "lucide-react";

export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-vh-100 bg-light">
    <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top border-bottom">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <LayoutGrid size={18} />
          <span>Curriculum Tracker</span>
        </Link>
        <div className="ms-auto navbar-nav">
          <Link className="nav-link" to="/"><BookOpen size={16} className="me-1" />Classes</Link>
          <Link className="nav-link" to="/calendar"><CalendarIcon size={16} className="me-1" />Calendar</Link>
          <Link className="nav-link" to="/settings"><SettingsIcon size={16} className="me-1" />Settings</Link>
        </div>
      </div>
    </nav>
    <main className="container py-4">{children}</main>
  </div>
);
