import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import "./UsersTable.css";

function UsersTable() {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchFollowers = async () => {
      setLoading(true);
      try {
        const myId = user?.id || user?._id;
        if (!myId) {
          setData([]);
          setLoading(false);
          return;
        }
        const res = await api.users.getFollowers(myId);
        setData(res.followers || []);
      } catch (err) {
        console.error("Failed to fetch followers:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFollowers();
  }, [user]);

  const filteredData = data.filter(
    (u) =>
      (u.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.bio || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewUser = (user) => {
    setSelectedUser(user);
  };

  const closeModal = () => {
    setSelectedUser(null);
  };

  return (
    <div className="users-table-container">
      {/* Header */}
      <div className="table-header mb-4">
        <div>
          <h1 className="table-title">Followers</h1>
        </div>
        <div className="table-stats">
          <span className="stat-badge">
            <i className="fas fa-users"></i>
            Total Followers: <strong>{data.length}</strong>
          </span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-container mb-4">
        <div className="search-box">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, email, or bio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="search-clear"
              onClick={() => setSearchTerm("")}
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
        <span className="search-results">
          {filteredData.length} results found
        </span>
      </div>

      {/* Table Card */}
      <div className="table-card">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        ) : filteredData.length > 0 ? (
          <div className="table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>
                    <span className="th-content">
                      <i className="fas fa-hashtag"></i>ID
                    </span>
                  </th>
                  <th>
                    <span className="th-content">
                      <i className="fas fa-user"></i>Name
                    </span>
                  </th>
                  <th>
                    <span className="th-content">
                      <i className="fas fa-envelope"></i>Email
                    </span>
                  </th>
                  <th>
                    <span className="th-content">
                      <i className="fas fa-info-circle"></i>Bio
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((user) => (
                  <tr key={user._id || user.id} onClick={() => handleViewUser(user)} style={{ cursor: "pointer" }}>
                    <td>
                      <span className="id-badge">{user._id || user.id}</span>
                    </td>
                    <td>
                      <div className="user-cell">
                        <div className="user-avatar">
                          {user.avatar ? (
                            <img src={user.avatar} alt={user.name} style={{ width: 32, height: 32, borderRadius: "50%" }} />
                          ) : (
                            (user.name || "U").charAt(0)
                          )}
                        </div>
                        <div className="user-details">
                          <p className="user-name">{user.name}</p>
                          <p className="user-username">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <a href={`mailto:${user.email}`} className="email-link" onClick={(e) => e.stopPropagation()}>
                        <i className="fas fa-envelope-open me-1"></i>
                        {user.email}
                      </a>
                    </td>
                    <td>
                      <span className="city-badge">{user.bio || "—"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <i className="fas fa-search"></i>
            <p>No users found matching your search</p>
          </div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">User Account Details</h2>
              <button className="modal-close" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body">
              {/* User Avatar Section */}
              <div className="user-detail-avatar">
                <div className="avatar-large">
                  {selectedUser.avatar ? (
                    <img src={selectedUser.avatar} alt={selectedUser.name} style={{ width: 72, height: 72, borderRadius: "50%" }} />
                  ) : (
                    (selectedUser.name || "U").charAt(0)
                  )}
                </div>
                <h3 className="detail-name">{selectedUser.name}</h3>
              </div>

              {/* Details Grid */}
              <div className="details-grid">
                <div className="detail-item">
                  <label>Email</label>
                  <div className="detail-value">
                    <i className="fas fa-envelope"></i>
                    <a href={`mailto:${selectedUser.email}`}>{selectedUser.email}</a>
                  </div>
                </div>

                <div className="detail-item">
                  <label>Bio</label>
                  <div className="detail-value">
                    <i className="fas fa-info-circle"></i>
                    <span>{selectedUser.bio || "—"}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <label>Location</label>
                  <div className="detail-value">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{selectedUser.location || "—"}</span>
                  </div>
                </div>

                
              </div>

              
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary" onClick={closeModal}>
                <i className="fas fa-check me-2"></i>Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersTable;
