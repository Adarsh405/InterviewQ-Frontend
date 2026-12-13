import React from "react";
import { useState } from "react";
import { X, Upload, FileJson } from "lucide-react";

function BulkQuestionForm({
  isOpen,
  onClose,
  onSubmit,
  subject,
}) {
  const [input, setInput] = useState("");
  const [format, setFormat] = useState("json");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const parseJSON = () => {
    const parsed = JSON.parse(input);

    if (!Array.isArray(parsed)) {
      throw new Error("JSON input must be an array of questions.");
    }

    return parsed;
  };

  const parseKeyValue = () => {
    const blocks = input
      .trim()
      .split(/\n\s*\n/)
      .filter(Boolean);

    return blocks.map((block) => {
      const question = {};

      block.split("\n").forEach((line) => {
        const separator = line.indexOf(":");

        if (separator === -1) return;

        const key = line.slice(0, separator).trim().toLowerCase();
        const value = line.slice(separator + 1).trim();

        if (["question", "answer", "topic", "difficulty"].includes(key)) {
          question[key] = value;
        }
      });

      return question;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const questions =
        format === "json" ? parseJSON() : parseKeyValue();

      if (questions.length === 0) {
        throw new Error("Please enter at least one question.");
      }

      const validQuestions = questions.map((q, index) => {
        if (!q.question || !String(q.question).trim()) {
          throw new Error(`Question ${index + 1} is missing its question text.`);
        }

        return {
          question: String(q.question).trim(),
          answer: String(q.answer || "").trim(),
          topic: String(q.topic || "General").trim(),
          difficulty: String(q.difficulty || "Easy").trim(),
        };
      });

      setLoading(true);
      await onSubmit(validQuestions);

      setInput("");
      onClose();
    } catch (err) {
      setError(err.message || "Unable to process questions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content bulk-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Bulk Add Questions</h2>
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

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Input Format</label>

            <div className="format-options">
              <button
                type="button"
                className={format === "json" ? "format-active" : ""}
                onClick={() => setFormat("json")}
              >
                <FileJson size={17} />
                JSON
              </button>

              <button
                type="button"
                className={format === "keyvalue" ? "format-active" : ""}
                onClick={() => setFormat("keyvalue")}
              >
                Key-Value
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Paste Your Questions</label>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows="14"
              placeholder={
                format === "json"
                  ? '[{"question":"What is Python?","answer":"A programming language","topic":"Basics","difficulty":"Easy"}]'
                  : "question: What is Python?\nanswer: A programming language\ntopic: Basics\ndifficulty: Easy\n\nquestion: What is React?\nanswer: A JavaScript library\ntopic: Introduction\ndifficulty: Easy"
              }
            />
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

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              <Upload size={17} />
              {loading ? "Adding..." : "Add All Questions"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BulkQuestionForm;
