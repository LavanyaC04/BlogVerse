import { useState } from "react";
import "./ContentBlock.css";

function TextBlock({ block, onUpdate, onRemove, onMove, canMoveUp, canMoveDown }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [content, setContent] = useState(block.content || "");

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    onUpdate({ content: newContent });
  };

  return (
    <div className="content-block">
      <div className="block-header">
        <button
          className="block-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="block-title">Text</span>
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
          <div className="text-toolbar">
            <select className="toolbar-select">
              <option>Paragraph</option>
              <option>Heading 1</option>
              <option>Heading 2</option>
              <option>Heading 3</option>
            </select>
            <button className="toolbar-btn" title="Bold">B</button>
            <button className="toolbar-btn" title="Italic">I</button>
            <button className="toolbar-btn" title="Bullet List">•</button>
            <button className="toolbar-btn" title="Numbered List">1.</button>
            <button className="toolbar-btn" title="Image/Embed">🖼️</button>
            <button className="toolbar-btn" title="Link">🔗</button>
            <button className="toolbar-btn" title="Code">&lt;/&gt;</button>
            <button className="toolbar-btn" title="Justify">≡</button>
          </div>
          <textarea
            className="text-editor"
            value={content}
            onChange={handleContentChange}
            placeholder="Start typing..."
            rows={10}
          />
        </div>
      )}
    </div>
  );
}

export default TextBlock;
