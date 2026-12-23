
import React, { useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
} from "lucide-react";
import './QuestionCard.css'
function QuestionCard({
  question,
  onEdit,
  onDelete,
  isBookmarked,
  onBookmark,
}) {
  const [expanded, setExpanded] = useState(false);

  const difficulty =
    question.difficulty?.toLowerCase() || "medium";

  return (
    <div className="question-card" id={`question-${question.id}`}>

      {/* TOP SECTION */}
      <div className="question-card-header">

        <div className="question-heading">
          <span className="question-number">
            Q
          </span>

          <h3>{question.question}</h3>
        </div>

        <button
          className="expand-btn"
          onClick={() => setExpanded(!expanded)}
          title={expanded ? "Collapse" : "Expand"}
        >
          {expanded ? (
            <Minimize2 size={18} />
          ) : (
            <Maximize2 size={18} />
          )}
          <span>{expanded ? "Collapse" : "Expand"}</span>
        </button>

      </div>

      {/* DEFAULT ANSWER SECTION */}
      <p className="answer-content">
        {question.answer || "No answer has been added yet."}
      </p>

      {/* EXPANDED SECTION */}
      {expanded && (
        <div className="expanded-details">

          <div className="details-heading">
            Additional Details
          </div>

          <div className="details-grid">

            <div className="detail-item">
              <span>Subject</span>
              <strong>{question.subject || "General"}</strong>
            </div>

            <div className="detail-item">
              <span>Topic</span>
              <strong>{question.topic || "General"}</strong>
            </div>

            <div className="detail-item">
              <span>Difficulty</span>
              <strong className={`difficulty-badge ${difficulty}`}>
                {difficulty}
              </strong>
            </div>

          </div>

          {question.explanation && (
            <div className="extra-content">
              <h4>Explanation</h4>
              <p>{question.explanation}</p>
            </div>
          )}

          {question.example && (
            <div className="extra-content">
              <h4>Example</h4>
              <pre>{question.example}</pre>
            </div>
          )}

          {/* ACTIONS */}
          <div className="expanded-actions">

            <button
              className="action-btn bookmark-action"
              onClick={() => onBookmark(question.id)}
            >
              {isBookmarked ? (
                <BookmarkCheck size={17} />
              ) : (
                <Bookmark size={17} />
              )}
              {isBookmarked ? "Bookmarked" : "Bookmark"}
            </button>

            <button
              className="action-btn edit-action"
              onClick={() => onEdit(question)}
            >
              <Pencil size={17} />
              Edit
            </button>

            <button
              className="action-btn delete-action"
              onClick={() => onDelete(question.id)}
            >
              <Trash2 size={17} />
              Delete
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default QuestionCard;
