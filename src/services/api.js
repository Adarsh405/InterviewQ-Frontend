
const API_URL =
  import.meta.env.VITE_API_URL || "https://interviewq-backend.onrender.com/api";

const SUBJECTS = ["python", "sql", "react", "node", "django"];

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}

function validateSubject(subject) {
  if (!SUBJECTS.includes(subject)) {
    throw new Error("Invalid subject");
  }
}

export async function getQuestions(subject) {
  validateSubject(subject);
  const result = await request(`/questions/${subject}`);
  return result.data || [];
}

export async function getQuestionById(subject, id) {
  validateSubject(subject);
  const result = await request(`/questions/${subject}/${id}`);
  return result.data;
}

export async function addQuestion(subject, question) {
  validateSubject(subject);

  return request(`/questions/${subject}`, {
    method: "POST",
    body: JSON.stringify(question),
  });
}

export async function updateQuestion(subject, id, question) {
  validateSubject(subject);

  return request(`/questions/${subject}/${id}`, {
    method: "PUT",
    body: JSON.stringify(question),
  });
}

export async function deleteQuestion(subject, id) {
  validateSubject(subject);

  return request(`/questions/${subject}/${id}`, {
    method: "DELETE",
  });
}

// Bulk question upload
export async function addBulkQuestions(subject, questions) {
  validateSubject(subject);

  const results = await Promise.allSettled(
    questions.map((question) => addQuestion(subject, question))
  );

  const errors = results
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason.message);

  return {
    successCount: results.filter(
      (result) => result.status === "fulfilled"
    ).length,
    failureCount: errors.length,
    errors,
  };
}
