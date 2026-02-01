import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/CreateBlog.css';

const CreateBlog = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const editBlog = location.state?.editBlog;

  const [formData, setFormData] = useState({
    title: editBlog?.title || '',
    content: editBlog?.content || '',
    tags: Array.isArray(editBlog?.tags) ? editBlog.tags.join(', ') : (editBlog?.tags || ''),
    isDraft: editBlog?.status === 'draft' || false
  });

  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

 

  const handlePublish = async (isDraft = false) => {
    if (!formData.title?.trim()) {
      setError('Please enter a title');
      return;
    }
    if (!formData.content?.trim()) {
      setError('Please enter content');
      return;
    }

    setError('');
    setSaving(true);

    const tags = formData.tags
      ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    const data = new FormData();
    data.append('title', formData.title.trim());
    data.append('content', formData.content.trim());
    tags.forEach(tag => data.append('tags[]', tag)); // Append tags as array
    data.append('status', isDraft ? 'draft' : 'published');
    
    

    try {
      if (editBlog?._id) {
        await api.blogs.update(editBlog._id, data);
        alert('Blog updated successfully!');
      } else {
        await api.blogs.create(data);
        alert(`Blog ${isDraft ? 'saved as draft' : 'published'} successfully!`);
      }
      if (!isDraft) {
        navigate('/blogverse/my-blogs');
      }
    } catch (err) {
      setError(err.message || 'Failed to save blog. Make sure you are logged in.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="create-blog">
      <h1>{editBlog ? '✏️ Edit Blog' : ' Create Blog'}</h1>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!preview ? (
        <form className="blog-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="title">Blog Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Enter blog title..."
              value={formData.title}
              onChange={handleInputChange}
            />
          </div>

          

          <div className="form-group">
            <label htmlFor="content">Rich Text / Markdown Editor</label>
            <textarea
              id="content"
              name="content"
              placeholder="Write your blog content here..."
              rows="12"
              value={formData.content}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Add Tags (topics)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              placeholder="e.g. React, JavaScript, Web Development (comma-separated)"
              value={formData.tags}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-draft"
              onClick={() => handlePublish(true)}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save as Draft'}
            </button>
            <button
              type="button"
              className="btn-preview"
              onClick={() => setPreview(true)}
              disabled={saving}
            >
              Preview
            </button>
            <button
              type="button"
              className="btn-publish"
              onClick={() => handlePublish(false)}
              disabled={saving}
            >
              {saving ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </form>
      ) : (
        <div className="preview-section">
          <button
            type="button"
            className="btn-back"
            onClick={() => setPreview(false)}
          >
            ← Back to Edit
          </button>
          <div className="preview-content">
            <h2>{formData.title || 'Blog Title'}</h2>
            
            <div className="preview-body">
              {formData.content || 'Your blog content will appear here...'}
            </div>
            {formData.tags && (
              <div className="preview-tags">
                {formData.tags.split(',').map((tag, idx) => (
                  <span key={idx} className="tag">{tag.trim()}</span>
                ))}
              </div>
            )}
            <div className="form-actions">
              <button
                type="button"
                className="btn-draft"
                onClick={() => handlePublish(true)}
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save as Draft'}
              </button>
              <button
                type="button"
                className="btn-publish"
                onClick={() => handlePublish(false)}
                disabled={saving}
              >
                {saving ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateBlog;
