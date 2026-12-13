import React from "react";
import {
  BookOpen,
  Layers,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from "lucide-react";

function Dashboard({ questions, subjects }) {
  const totalQuestions = questions.length;

  const easyCount = questions.filter(
    (q) => q.difficulty?.toLowerCase() === "easy"
  ).length;

  const mediumCount = questions.filter(
    (q) => q.difficulty?.toLowerCase() === "medium"
  ).length;

  const hardCount = questions.filter(
    (q) => q.difficulty?.toLowerCase() === "hard"
  ).length;

  const stats = [
    {
      title: "Total Questions",
      count: totalQuestions,
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Subjects",
      count: subjects.length,
      icon: Layers,
      color: "purple",
    },
    {
      title: "Easy Questions",
      count: easyCount,
      icon: SignalLow,
      color: "green",
    },
    {
      title: "Medium Questions",
      count: mediumCount,
      icon: SignalMedium,
      color: "orange",
    },
    {
      title: "Hard Questions",
      count: hardCount,
      icon: SignalHigh,
      color: "red",
    },
  ];

  return (
    <section className="dashboard" id="dashboard">
      <div className="section-heading">
        <div>
          <h2>Dashboard</h2>
          <p>Track your interview preparation progress.</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={23} />
              </div>

              <div className="stat-info">
                <h3>{stat.count}</h3>
                <p>{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Dashboard;
