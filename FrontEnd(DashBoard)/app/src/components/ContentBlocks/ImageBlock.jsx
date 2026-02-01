import { useState } from "react";
import "./ContentBlock.css";

function ImageBlock({ block, onUpdate, onRemove, onMove, canMoveUp, canMoveDown }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [caption, setCaption] = useState(block.caption || "");

  const handleCaptionChange = (e) => {
    const newCaption = e.target.value;
    setCaption(newCaption);
    onUpdate({ caption: newCaption });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="content-block">
      <div className="block-header">
        <button
          className="block-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="block-title">Image</span>
          <span className="block-caret">{isExpanded ? "▼" : "▶"}</span>
        </button>
        <div className="block-actions">
          <button className="block-action-btn" onClick={onRemove} title="Delete">
            🗑️
          </button>
          <button
            className="block-action-btn"
            onClick={() => onMove("up")}
            disabled={!canMoveUp}
            title="Move up"
          >
            ↑
          </button>
          <button
            className="block-action-btn"
            onClick={() => onMove("down")}
            disabled={!canMoveDown}
            title="Move down"
          >
            ↓
          </button>
          <button className="block-action-btn" title="Drag">
            ⤴
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="block-content">
          <label className="upload-label">Upload image*</label>
          <div className="upload-area">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="file-input"
              id={`image-upload-${block.id}`}
            />
            <label htmlFor={`image-upload-${block.id}`} className="upload-label-area">
              {block.imageUrl ? (
                <img src={block.imageUrl} alt="Uploaded" className="uploaded-image" />
              ) : (
                <>
                  <span className="upload-icon">🖼️</span>
                  <span className="upload-text">Upload a file or drag and drop</span>
                </>
              )}
            </label>
          </div>
          <input
            type="text"
            className="caption-input"
            placeholder="Caption"
            value={caption}
            onChange={handleCaptionChange}
          />
        </div>
      )}
    </div>
  );
}

export default ImageBlock;
