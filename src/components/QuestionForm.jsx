import React from "react";
import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";

const initialForm = {
  question: "",
  answer: "",
  topic: "",
  difficulty: "Easy",
};

function QuestionForm({
  isOpen,
  onClose,
  onSubmit,
  subject,
  editingQuestion,
}) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingQuestion) {
      setFormData({
        question: editingQuestion.question || "",
        answer: editingQuestion.answer || "",
        topic: editingQuestion.topic || "",
        difficulty: editingQuestion.difficulty || "Easy",
      });
    } else {
      setFormData(initialForm);
    }

    setError("");
  }, [editingQuestion, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.question.trim()) {
      setError("Please enter a question.");
      return;
    }

    try {
      setError("");

      await onSubmit({
        ...formData,
        question: formData.question.trim(),
        answer: formData.answer.trim(),
        topic: formData.topic.trim(),
        difficulty: formData.difficulty,
      });

      setFormData(initialForm);
    } catch (err) {
      setError(err.message || "Unable to save question.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>
              {editingQuestion ? "Edit Question" : "Add Question"}
            </h2>
            <p>Subject: {subject}</p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="question-form">
          <div className="form-group">
            <label>Question *</label>
            <textarea
              name="question"
              value={formData.question}
              onChange={handleChange}
              placeholder="Enter interview question..."
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Answer</label>
            <textarea
              name="answer"
              value={formData.answer}
              onChange={handleChange}
              placeholder="Enter answer..."
              rows="5"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Topic</label>
              <input
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="e.g. Arrays, Hooks, Joins"
              />
            </div>

            <div className="form-group">
              <label>Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              <Save size={17} />
              {editingQuestion ? "Update Question" : "Save Question"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuestionForm;
