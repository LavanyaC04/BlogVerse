import "./Topbar.css";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-search">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search" aria-label="Search" />
        </div>
      </div>
      <div className="topbar-right">
        <button className="topbar-icon" type="button" aria-label="Notifications">
          <i className="far fa-bell"></i>
        </button>
        <button className="topbar-icon" type="button" aria-label="Quick actions">
          <i className="far fa-square-plus"></i>
        </button>
        <div className="topbar-profile">
          <div className="topbar-avatar">A</div>
          <span className="topbar-name">Admin</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
