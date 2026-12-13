import React from "react";
import { useEffect, useMemo, useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import QuestionCard from "./components/QuestionCard";
import QuestionForm from "./components/QuestionForm";
import BulkQuestionForm from "./components/BulkQuestionForm";
import Filters from "./components/Filters";

import {
  getQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
  addBulkQuestions,
} from "./services/api";

import {
  Plus,
  Upload,
  Download,
  BookOpen,
} from "lucide-react";

const SUBJECTS = [
  "python",
  "sql",
  "react",
  "node",
  "django",
];

function App() {
  const [subject, setSubject] = useState("python");
  const [questions, setQuestions] = useState([]);

  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("interview-bookmarks") || "[]"
      );
    } catch {
      return [];
    }
  });

  // Save bookmarks
  useEffect(() => {
    localStorage.setItem(
      "interview-bookmarks",
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  // Load questions
  async function loadQuestions() {
    try {
      setLoading(true);
      setError("");

      const data = await getQuestions(subject);
      setQuestions(data);
    } catch (err) {
      setError(err.message || "Unable to load questions.");
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQuestions();
  }, [subject]);

  // Get unique topics
  const topics = useMemo(() => {
    return [
      ...new Set(
        questions
          .map((q) => q.topic)
          .filter(Boolean)
      ),
    ].sort();
  }, [questions]);

  // Filter questions
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        q.question?.toLowerCase().includes(searchText) ||
        q.answer?.toLowerCase().includes(searchText) ||
        q.topic?.toLowerCase().includes(searchText);

      const matchesTopic =
        topic === "All" || q.topic === topic;

      const matchesDifficulty =
        difficulty === "All" ||
        q.difficulty?.toLowerCase() === difficulty.toLowerCase();

      return (
        matchesSearch &&
        matchesTopic &&
        matchesDifficulty
      );
    });
  }, [questions, search, topic, difficulty]);

  // Add question
  async function handleAddQuestion(formData) {
    await addQuestion(subject, formData);
    setIsFormOpen(false);
    setMessage("Question added successfully.");
    await loadQuestions();
  }

  // Edit question
  async function handleUpdateQuestion(formData) {
    if (!editingQuestion) return;

    await updateQuestion(
      subject,
      editingQuestion.id,
      formData
    );

    setEditingQuestion(null);
    setIsFormOpen(false);
    setMessage("Question updated successfully.");
    await loadQuestions();
  }

  // Delete question
  async function handleDeleteQuestion(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmed) return;

    try {
      await deleteQuestion(subject, id);
      setMessage("Question deleted successfully.");
      await loadQuestions();
    } catch (err) {
      setError(err.message);
    }
  }

  // Open edit form
  function handleEditQuestion(question) {
    setEditingQuestion(question);
    setIsFormOpen(true);
  }

  // Add or remove bookmark
  function handleBookmark(id) {
    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  // Bulk upload
  async function handleBulkUpload(items) {
    const result = await addBulkQuestions(subject, items);

    await loadQuestions();

    if (result.failureCount > 0) {
      throw new Error(
        `${result.successCount} questions added. ` +
        `${result.failureCount} failed. ${result.errors.join("; ")}`
      );
    }

    setMessage(
      `${result.successCount} questions added successfully.`
    );
  }

  // Clear filters
  function clearFilters() {
    setSearch("");
    setTopic("All");
    setDifficulty("All");
  }

  // Export CSV
  function exportCSV() {
    if (questions.length === 0) {
      setMessage("No questions available to export.");
      return;
    }

    const headers = [
      "Question",
      "Answer",
      "Topic",
      "Difficulty",
    ];

    const rows = questions.map((q) => [
      q.question,
      q.answer,
      q.topic,
      q.difficulty,
    ]);

    const escapeCSV = (value) =>
      `"${String(value || "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) =>
        row.map(escapeCSV).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${subject}-questions.csv`;
    link.click();

    URL.revokeObjectURL(url);
    setMessage("CSV exported successfully.");
  }

  // Show messages briefly
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="app">
      <Navbar onRefresh={loadQuestions} />

      <main className="main-container">

        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <h1>Welcome to Interview Prep</h1>
            <p>
              Organize your interview questions and improve
              your technical knowledge.
            </p>
          </div>

          <div className="welcome-icon">
            <BookOpen size={45} />
          </div>
        </section>

        {/* Dashboard */}
        <Dashboard
          questions={questions}
          subjects={SUBJECTS}
        />

        {/* Subject Selection */}
        <section className="subject-section">
          <div className="section-heading">
            <div>
              <h2>Select Subject</h2>
              <p>Choose a technology to view its questions.</p>
            </div>
          </div>

          <div className="subject-list">
            {SUBJECTS.map((item) => (
              <button
                key={item}
                className={
                  subject === item
                    ? "subject-button active"
                    : "subject-button"
                }
                onClick={() => {
                  setSubject(item);
                  clearFilters();
                }}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </section>

        {/* Question Actions */}
        <section className="question-toolbar" id="questions">
          <div>
            <h2>
              {subject.toUpperCase()} Questions
            </h2>
            <p>
              Manage your interview preparation questions.
            </p>
          </div>

          <div className="toolbar-actions">
            <button
              className="secondary-button"
              onClick={exportCSV}
            >
              <Download size={17} />
              Export CSV
            </button>

            <button
              className="secondary-button"
              onClick={() => setIsBulkOpen(true)}
            >
              <Upload size={17} />
              Bulk Add
            </button>

            <button
              className="primary-button"
              onClick={() => {
                setEditingQuestion(null);
                setIsFormOpen(true);
              }}
            >
              <Plus size={18} />
              Add Question
            </button>
          </div>
        </section>

        {/* Filters */}
        <Filters
          search={search}
          setSearch={setSearch}
          topic={topic}
          setTopic={setTopic}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          topics={topics}
          onClear={clearFilters}
          resultCount={filteredQuestions.length}
        />

        {/* Messages */}
        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Questions */}
        {loading ? (
          <div className="loading-state">
            Loading questions...
          </div>
        ) : filteredQuestions.length > 0 ? (
          <div className="questions-grid">
            {filteredQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                onEdit={handleEditQuestion}
                onDelete={handleDeleteQuestion}
                isBookmarked={bookmarks.includes(question.id)}
                onBookmark={handleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookOpen size={45} />
            <h3>No questions found</h3>
            <p>
              Add a new question or change your search filters.
            </p>
          </div>
        )}

        {/* Forms */}
        <QuestionForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingQuestion(null);
          }}
          onSubmit={
            editingQuestion
              ? handleUpdateQuestion
              : handleAddQuestion
          }
          subject={subject}
          editingQuestion={editingQuestion}
        />

        <BulkQuestionForm
          isOpen={isBulkOpen}
          onClose={() => setIsBulkOpen(false)}
          onSubmit={handleBulkUpload}
          subject={subject}
        />

      </main>

      <footer className="footer">
        <p>Interview Prep © 2026 | Keep Learning, Keep Growing.</p>
      </footer>
    </div>
  );
}

export default App;
