import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {
  const { logout } = useContext(AuthContext);
  const location = useLocation();

  const menuItems = [
    { path: "/blogverse", label: "🌌 Home", icon: "fas fa-home" },
    { path: "/blogverse/create", label: "✍️ Create Blog", icon: "fas fa-pen" },
    { path: "/blogverse/my-blogs", label: "🗂️ My Blogs", icon: "fas fa-folder-open" },
    { path: "/blogverse/blogs", label: "📚 Explore Blogs", icon: "fas fa-book" },
    { path: "/blogverse/topics", label: "🏷️ Topics", icon: "fas fa-tags" },
    { path: "/blogverse/saved", label: "❤️ Saved Blogs", icon: "fas fa-bookmark" },
    { path: "/table", label: "👥 My Followers", icon: "fas fa-users" },
    { path: "/blogverse/notifications", label: "🔔 Notifications", icon: "fas fa-bell" },
    { path: "/blogverse/profile", label: "👤 Profile", icon: "fas fa-user-circle" },
  ];

  return (
    <div className="sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <i className="fas fa-rocket"></i>
        </div>
        <div className="sidebar-brand">
          <h5 className="sidebar-title">BlogVerse</h5>
          <p className="sidebar-tagline">Ideas Into Impact</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-emoji">{item.label.substring(0, 2)}</span>
            <span className="nav-label">{item.label.substring(3)}</span>
            <span className="nav-indicator"></span>
          </Link>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        

        <button className="btn btn-logout w-100" onClick={logout}>
          <i className="fas fa-sign-out-alt me-2"></i>Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
