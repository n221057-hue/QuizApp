import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App2.css";

const root = createRoot(document.getElementById("root"));

const questions = [
  {
    question: "What is React?",
    options: ["Framework", "Language", "Styling", "AI"],
    answer: "Framework",
  },
  {
    question: "Which development is React used for?",
    options: ["Web", "Cloud", "AI", "ML"],
    answer: "Web",
  },
  {
    question: "Which can be included in React?",
    options: ["Bootstrap", "HTML", "CSS", "All"],
    answer: "All",
  },
  {
    question: "What is Frontend?",
    options: ["Database", "Storage", "UI", "AI"],
    answer: "UI",
  },
];

const Quiz = () => {
  const [username, setUsername] = useState("");
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [players, setPlayers] = useState([]);

  // Load players from localStorage
  useEffect(() => {
    const savedPlayers = localStorage.getItem("quizPlayers");
    if (savedPlayers) setPlayers(JSON.parse(savedPlayers));
  }, []);

  // Save players to localStorage
  useEffect(() => {
    localStorage.setItem("quizPlayers", JSON.stringify(players));
  }, [players]);

  const handleStartQuiz = () => {
    if (!username.trim()) {
      alert("Please enter your username!");
      return;
    }
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setQuizFinished(false);
  };

  const handleNext = () => {
    if (!selectedAnswer) {
      alert("Please select an answer!");
      return;
    }

    const updatedScore =
      selectedAnswer === questions[currentQuestion].answer ? score + 1 : score;

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
      setScore(updatedScore);
    } else {
      const newPlayers = [...players, { name: username, score: updatedScore }];
      setPlayers(newPlayers);
      setQuizFinished(true);
      setQuizStarted(false);
      setUsername("");
      setSelectedAnswer("");
      setScore(0);
    }
  };

  // Get leaderboard rankings
  const getRankings = () => {
    if (!players.length) return { rankings: [], winners: [], runners: [] };

    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
    const maxScore = sortedPlayers[0].score;
    const minScore = sortedPlayers[sortedPlayers.length - 1].score;

    const winners = sortedPlayers.filter((p) => p.score === maxScore);
    const runners = sortedPlayers.filter(
      (p) => p.score === minScore && !winners.includes(p)
    );

    const rankings = sortedPlayers.map((p, index) => ({
      ...p,
      rank: index + 1,
    }));

    return { rankings, winners, runners };
  };

  const { rankings, winners, runners } = getRankings();

  return (
    <div
      className="container my-5 p-4 rounded shadow"
      style={{
        width: "700px",
        maxWidth: "95vw",
        background: "rgba(0,0,0,0.7)",
        color: "#fff",
      }}
    >
      <h1 className="text-center mb-4 text-warning">Quiz Game</h1>

      {!quizStarted && !quizFinished && (
        <div className="text-center mb-4">
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleStartQuiz}>
            Start Quiz
          </button>
        </div>
      )}

      {quizStarted && !quizFinished && (
        <div>
          <h2 className="mb-3 text-info">
            {questions[currentQuestion].question}
          </h2>
          {questions[currentQuestion].options.map((option, index) => (
            <div key={index} className="form-check mb-2">
              <input
                type="radio"
                className="form-check-input"
                id={`option-${index}`}
                name="quiz-option"
                checked={selectedAnswer === option}
                onChange={() => setSelectedAnswer(option)}
              />
              <label
                htmlFor={`option-${index}`}
                className="form-check-label h5"
              >
                {option}
              </label>
            </div>
          ))}
          <button className="btn btn-secondary mt-3" onClick={handleNext}>
            {currentQuestion + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      )}

      {quizFinished && (
        <div>
          <h2 className="text-center text-info">Round Completed! 🎉</h2>
          <h4 className="mt-3">Leaderboard:</h4>
          <ul className="list-group mb-3">
            {rankings.map((player, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between"
                style={{
                  backgroundColor: winners.some((w) => w.name === player.name)
                    ? "#eb5b5bff"
                    : runners.some((r) => r.name === player.name)
                    ? "#d3cc6cff"
                    : "#6c757d",
                  color: "black",
                  borderRadius: "8px",
                  marginBottom: "5px",
                }}
              >
                <span>
                  {player.rank}. {player.name}
                </span>
                <span>{player.score}</span>
              </li>
            ))}
          </ul>

          {winners.length > 0 && players.length > 1 && (
            <div className="alert alert-success">
              🏆 Winner(s): {winners.map((w) => w.name).join(", ")} -{" "}
              {winners[0].score} points
            </div>
          )}

          {runners.length > 0 && players.length > 1 && (
            <div className="alert alert-danger">
              🏃 Runner(s): {runners.map((r) => r.name).join(", ")} -{" "}
              {runners[0].score} points
            </div>
          )}

          <button
            className="btn btn-warning mt-3"
            onClick={() => setQuizFinished(false)}
          >
            Next Player
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
root.render(<Quiz />);
