import { useMemo, useState } from 'react';
import { CATEGORIES, QUESTIONS } from './data/questions';
import {
  calculateAccuracy,
  filterQuestionsByCategory,
  getResultBadge,
} from './utils/quiz';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const activeQuestions = useMemo(
    () => filterQuestionsByCategory(QUESTIONS, selectedCategory),
    [selectedCategory]
  );

  const currentQuestion = activeQuestions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const progressPercent = activeQuestions.length
    ? Math.round(((currentIndex + (isFinished ? 1 : 0)) / activeQuestions.length) * 100)
    : 0;

  function resetQuiz(category = selectedCategory) {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setIsFinished(false);
  }

  function handleOptionSelect(index) {
    if (hasAnswered || !currentQuestion) return;
    setSelectedOption(index);

    if (index === currentQuestion.answerIndex) {
      const nextStreak = streak + 1;
      setScore((prev) => prev + 1);
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
    } else {
      setStreak(0);
    }
  }

  function handleNext() {
    if (currentIndex + 1 >= activeQuestions.length) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  }

  const accuracy = calculateAccuracy(score, activeQuestions.length);

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="badge-row">
          <span className="pill">DevQuiz v1.0</span>
          <span className="pill pill-accent">CI/CD Verified</span>
        </div>
        <h1>Developer Knowledge Quiz with CI/CD</h1>
        <p className="subtitle">
          Test your fundamentals across JavaScript, Git &amp; CI/CD, Web/HTTP, and DevOps.
        </p>
      </header>

      <nav className="category-bar" aria-label="Quiz categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => resetQuiz(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <main className="card">
        {!isFinished && currentQuestion ? (
          <>
            <div className="meta-row">
              <span>
                Question {currentIndex + 1} of {activeQuestions.length}
              </span>
              <span className="tag">{currentQuestion.category}</span>
              <span>
                Score: <strong>{score}</strong> | Streak: <strong>{streak}</strong>
              </span>
            </div>

            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{ width: `${Math.max(progressPercent, 8)}%` }}
              />
            </div>

            <h2 className="question-title">{currentQuestion.question}</h2>

            <div className="options-grid">
              {currentQuestion.options.map((option, index) => {
                let stateClass = '';
                if (hasAnswered) {
                  if (index === currentQuestion.answerIndex) {
                    stateClass = 'correct';
                  } else if (index === selectedOption) {
                    stateClass = 'incorrect';
                  } else {
                    stateClass = 'muted';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnswered}
                    className={`option-btn ${stateClass}`}
                    onClick={() => handleOptionSelect(index)}
                  >
                    <span className="option-key">{String.fromCharCode(65 + index)}</span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="feedback-box">
                <p className="feedback-status">
                  {selectedOption === currentQuestion.answerIndex
                    ? 'Correct!'
                    : 'Not quite.'}
                </p>
                <p className="feedback-text">{currentQuestion.explanation}</p>
                <button type="button" className="primary-btn" onClick={handleNext}>
                  {currentIndex + 1 >= activeQuestions.length
                    ? 'View Results'
                    : 'Next Question'}
                </button>
              </div>
            )}
          </>
        ) : (
          <section className="results-view">
            <span className="pill pill-accent">{getResultBadge(accuracy)}</span>
            <h2>Quiz Complete</h2>
            <p className="score-big">
              {score} / {activeQuestions.length} ({accuracy}%)
            </p>
            <p className="subtitle">Best streak: {bestStreak} in a row</p>
            <button type="button" className="primary-btn" onClick={() => resetQuiz()}>
              Play Again
            </button>
          </section>
        )}
      </main>

      <footer className="footer">
        <span>Built with React + Vite &bull; Deployed via GitHub Actions to Vercel</span>
      </footer>
    </div>
  );
}
