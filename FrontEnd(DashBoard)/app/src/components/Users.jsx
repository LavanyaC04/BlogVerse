import { useState } from "react";
import "./Users.css";

function Users() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    summary: "",
    author: "",
    category: "React",
    status: "draft",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Post submitted:", formData);
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        title: "",
        content: "",
        summary: "",
        author: "",
        category: "React",
        status: "draft",
      });
      setSubmitted(false);
    }, 2000);
  };

  const handleReset = () => {
    setFormData({
      title: "",
      content: "",
      summary: "",
      author: "",
      category: "React",
      status: "draft",
    });
    setSubmitted(false);
  };

  const categories = [
    "React",
    "Vue",
    "Angular",
    "Design",
    "JavaScript",
    "TypeScript",
    "CSS",
    "Node.js",
    "Python",
    "Database",
    "DevOps",
    "Cloud",
    "Security",
    "Testing",
    "Performance",
    "GraphQL",
    "API",
    "Architecture",
    "ML",
    "AI",
  ];

  return (
    <div className="users-container">
      <div className="users-header mb-5">
        <div>
          <h1 className="users-title">Create New Post</h1>
          <p className="users-subtitle">Write and publish a new blog post</p>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="form-card">
            <div className="form-card-header">
              <h5 className="form-title mb-0">
                <i className="fas fa-pen-fancy me-2"></i>Post Information
              </h5>
            </div>

            <form onSubmit={handleSubmit} className="form-content">
              {submitted && (
                <div className="alert alert-success alert-dismissible fade show">
                  <i className="fas fa-check-circle me-2"></i>
                  Post published successfully!
                </div>
              )}

              <div className="mb-4">
                <label htmlFor="title" className="form-label">
                  <i className="fas fa-heading me-2"></i>Post Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="form-control form-control-lg"
                  placeholder="Enter post title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="summary" className="form-label">
                  <i className="fas fa-align-left me-2"></i>Summary
                </label>
                <textarea
                  id="summary"
                  name="summary"
                  className="form-control form-control-lg"
                  placeholder="Enter a brief summary of the post"
                  rows="2"
                  value={formData.summary}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="mb-4">
                <label htmlFor="content" className="form-label">
                  <i className="fas fa-file-alt me-2"></i>Content
                </label>
                <textarea
                  id="content"
                  name="content"
                  className="form-control form-control-lg"
                  placeholder="Enter the full post content"
                  rows="6"
                  value={formData.content}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-4">
                  <label htmlFor="author" className="form-label">
                    <i className="fas fa-user me-2"></i>Author Name
                  </label>
                  <input
                    type="text"
                    id="author"
                    name="author"
                    className="form-control form-control-lg"
                    placeholder="Enter author name"
                    value={formData.author}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-4">
                  <label htmlFor="category" className="form-label">
                    <i className="fas fa-tag me-2"></i>Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    className="form-control form-control-lg"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="status" className="form-label">
                  <i className="fas fa-check-double me-2"></i>Status
                </label>
                <select
                  id="status"
                  name="status"
                  className="form-control form-control-lg"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-lg">
                  <i className="fas fa-paper-plane me-2"></i>Publish Post
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg"
                  onClick={handleReset}
                >
                  <i className="fas fa-redo me-2"></i>Reset
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="info-card">
            <div className="info-card-header">
              <h5 className="info-title mb-0">
                <i className="fas fa-lightbulb me-2"></i>Writing Tips
              </h5>
            </div>
            <div className="info-card-body">
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <p>Write a clear and compelling title</p>
              </div>
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <p>Keep summary concise and engaging</p>
              </div>
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <p>Organize content with proper paragraphs</p>
              </div>
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <p>Choose the most relevant category</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;
