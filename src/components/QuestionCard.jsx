import React from "react";
import { useState } from "react";
import {
  Eye,
  EyeOff,
  Bookmark,
  BookmarkCheck,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

function QuestionCard({
  question,
  onEdit,
  onDelete,
  isBookmarked,
  onBookmark,
}) {
  const [showAnswer, setShowAnswer] = useState(false);

  const difficulty = question.difficulty?.toLowerCase() || "medium";

  return (
    <div className="question-card" id={`question-${question.id}`}>
      <div className="question-card-header">
        <div className="question-meta">
          <span className={`difficulty-badge ${difficulty}`}>
            {question.difficulty || "Medium"}
          </span>

          <span className="topic-badge">
            {question.topic || "General"}
          </span>
        </div>

        <button
          className="icon-button bookmark-button"
          onClick={() => onBookmark(question.id)}
          title={isBookmarked ? "Remove bookmark" : "Bookmark question"}
        >
          {isBookmarked ? (
            <BookmarkCheck size={19} />
          ) : (
            <Bookmark size={19} />
          )}
        </button>
      </div>

      <div className="question-content">
        <h3>{question.question}</h3>

        {showAnswer && (
          <div className="answer-content">
            <h4>Answer</h4>
            <p>
              {question.answer || "No answer has been added yet."}
            </p>
          </div>
        )}
      </div>

      <div className="question-card-footer">
        <button
          className="show-answer-button"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          {showAnswer ? (
            <>
              <EyeOff size={17} />
              Hide Answer
              <ChevronUp size={16} />
            </>
          ) : (
            <>
              <Eye size={17} />
              Show Answer
              <ChevronDown size={16} />
            </>
          )}
        </button>

        <div className="question-actions">
          <button
            className="icon-button edit-button"
            onClick={() => onEdit(question)}
            title="Edit question"
          >
            <Pencil size={17} />
          </button>

          <button
            className="icon-button delete-button"
            onClick={() => onDelete(question.id)}
            title="Delete question"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;
