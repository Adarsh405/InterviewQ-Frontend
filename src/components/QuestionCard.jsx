import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import './QuestionCard.css'
function QuestionCard({ question }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="question-card">

      <div className="question-content">
        <h3>{question.question}</h3>

        {expanded && (
          <div className="answer-content">
            <div className="answer-label">Answer</div>
            <p>
              {question.answer || "No answer has been added yet."}
            </p>
          </div>
        )}
      </div>

      <button
        className={`expand-button ${expanded ? "active" : ""}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? (
          <>
            Hide Answer <ChevronUp size={15} />
          </>
        ) : (
          <>
            View Answer <ChevronDown size={15} />
          </>
        )}
      </button>

    </div>
  );
}

export default QuestionCard;
