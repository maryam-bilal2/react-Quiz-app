import React, { useState } from "react";
import { Data } from "./Data";

function Quiz() {
  const [data] = useState(Data);
  const [index, setIndex] = useState(0); 
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(""); 
  const [showResult, setShowResult] = useState(false); 

  // Handle option select
  const handleOptionChange = (e) => {
    setSelected(e.target.value);
  };

  // Handle next button
  const handleNext = () => {
    if (selected === "") {
      alert("⚠️ Please select an answer!");
      return;
    }

    // ✅ Check correct answer
    if (selected === data[index].ans) {
      setScore(score + 1);
    }

    // Move to next question or show result
    if (index < data.length - 1) {
      setIndex(index + 1);
      setSelected("");
    } else {
      setShowResult(true);
    }
  };

  // Restart quiz
  const handleRestart = () => {
    setIndex(0);
    setScore(0);
    setSelected("");
    setShowResult(false);
  };
  // 🏁 Result Screen
 
  if (showResult) {
    const totalQuestions = data.length;
    const percentage = ((score / totalQuestions) * 100).toFixed(0);

    return (
      <div className="container">
        <div className="quiz">
          <h1>🎉 Quiz Completed!</h1>
          <h2>
            ✅ Correct Answers: {score} / {totalQuestions}
          </h2>
          <h3>📊 Score: {percentage}%</h3>

          {percentage >= 50 ? (
            <p style={{ color: "green", fontWeight: "bold" }}>Great job! 🎯</p>
          ) : (
            <p style={{ color: "red", fontWeight: "bold" }}>
              Keep practicing! 💪
            </p>
          )}

          <button onClick={handleRestart} style={{ marginTop: "20px" }}>
            🔁 Restart Quiz
          </button>
        </div>
      </div>
    );
  }
  // 🧠 Quiz Question Screen
  const currentQ = data[index];

  return (
    <div className="container">
      <div className="quiz">
        <h1>
          Question {index + 1} / {data.length}
        </h1>
        <h2>{currentQ.q}</h2>

        <div className="option">
          <input
            type="radio"
            name="option"
            id="a"
            value={currentQ.a}
            checked={selected === currentQ.a}
            onChange={handleOptionChange}
          />
          <label htmlFor="a">{currentQ.a}</label>
        </div>

        <div className="option">
          <input
            type="radio"
            name="option"
            id="b"
            value={currentQ.b}
            checked={selected === currentQ.b}
            onChange={handleOptionChange}
          />
          <label htmlFor="b">{currentQ.b}</label>
        </div>

        <div className="option">
          <input
            type="radio"
            name="option"
            id="c"
            value={currentQ.c}
            checked={selected === currentQ.c}
            onChange={handleOptionChange}
          />
          <label htmlFor="c">{currentQ.c}</label>
        </div>

        <div className="option">
          <input
            type="radio"
            name="option"
            id="d"
            value={currentQ.d}
            checked={selected === currentQ.d}
            onChange={handleOptionChange}
          />
          <label htmlFor="d">{currentQ.d}</label>
        </div>

        <button onClick={handleNext} style={{ marginTop: "20px" }}>
          {index === data.length - 1 ? "Finish 🏁" : "Next ➡️"}
        </button>
      </div>
    </div>
  );
}

export default Quiz;
