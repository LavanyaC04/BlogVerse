import "./AdminUser.css";

function AdminUser() {
  const adminProfile = {
    name: "Admin User",
    role: "Super Admin",
    email: "admin@blogverse.com",
    phone: "+91 90000 00000",
    location: "Mumbai, India",
    joined: "Jan 2024",
  };

  const userPosts = [
    {
      title: "How I plan my weekly content",
      author: "Aisha Khan",
      category: "Productivity",
      date: "Jan 20, 2026",
      excerpt: "A simple workflow to keep ideas flowing and deadlines clear.",
    },
    {
      title: "Designing better onboarding flows",
      author: "Rohan Patel",
      category: "UX",
      date: "Jan 16, 2026",
      excerpt: "Small changes that make the first session feel effortless.",
    },
    {
      title: "Community spotlight: Writers of 2025",
      author: "Meera Das",
      category: "Community",
      date: "Jan 08, 2026",
      excerpt: "A look at the voices that shaped our year together.",
    },
    {
      title: "From draft to publish in 15 minutes",
      author: "Vikram Singh",
      category: "Workflow",
      date: "Dec 29, 2025",
      excerpt: "My template for moving fast without losing quality.",
    },
  ];

  return (
    <div className="admin-user-page">
      <header className="admin-user-header">
        <div>
          <p className="admin-user-kicker">Admin Workspace</p>
          <h2 className="admin-user-title">Admin User Overview</h2>
          <p className="admin-user-subtitle">
            View admin details and the latest posts from users.
          </p>
        </div>
      </header>

      <section className="admin-user-grid">
        <div className="admin-user-card">
          <h3 className="admin-user-card-title">Admin Info</h3>
          <div className="admin-user-profile">
            <div className="admin-user-avatar">
              <i className="fas fa-user-shield"></i>
            </div>
            <div>
              <p className="admin-user-name">{adminProfile.name}</p>
              <p className="admin-user-role">{adminProfile.role}</p>
            </div>
          </div>
          <div className="admin-user-meta">
            <div>
              <span>Email</span>
              <p>{adminProfile.email}</p>
            </div>
            <div>
              <span>Phone</span>
              <p>{adminProfile.phone}</p>
            </div>
            <div>
              <span>Location</span>
              <p>{adminProfile.location}</p>
            </div>
            <div>
              <span>Joined</span>
              <p>{adminProfile.joined}</p>
            </div>
          </div>
        </div>

        <div className="admin-user-card admin-user-card-wide">
          <h3 className="admin-user-card-title">User Posts</h3>
          <div className="admin-user-post-grid">
            {userPosts.map((post) => (
              <article key={post.title} className="admin-user-post-card">
                <div className="admin-user-post-header">
                  <span className="admin-user-post-category">
                    {post.category}
                  </span>
                  <span className="admin-user-post-date">{post.date}</span>
                </div>
                <h4 className="admin-user-post-title">{post.title}</h4>
                <p className="admin-user-post-excerpt">{post.excerpt}</p>
                <div className="admin-user-post-footer">
                  <span className="admin-user-post-author">{post.author}</span>
                  <button className="admin-user-post-action" type="button">
                    View
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminUser;
