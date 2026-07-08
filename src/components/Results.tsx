import React, { useState, useEffect } from 'react';
import type { Question } from '../types';

interface ResultsProps {
    questions: Question[];
    userAnswers: { [questionId: string]: number };
    timeTaken: { [questionId: string]: number };
    onRestart: () => void;
    onGoToLobby: () => void;
}

export const Results: React.FC<ResultsProps> = ({
    questions,
    userAnswers,
    timeTaken,
    onRestart,
    onGoToLobby,
}) => {
    const [showReview, setShowReview] = useState(false);
    const [dashOffset, setDashOffset] = useState(439.8); // 2 * PI * 70 (max offset for 140px diameter circle)

    // Calculate score stats
    let correctCount = 0;
    let skippedCount = 0;
    let totalTime = 0;

    questions.forEach((q) => {
        const ans = userAnswers[q.id];
        if (ans === q.correctAnswerIndex) {
            correctCount++;
        } else if (ans === -2) {
            skippedCount++;
        }
        totalTime += timeTaken[q.id] || 0;
    });

    // incorrectCount is unused; removed to satisfy linter
    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const averageTime = (totalTime / questions.length).toFixed(1);

    // Trigger SVG offset animation after component mounts
    useEffect(() => {
        const calculatedOffset = 439.8 - (439.8 * scorePercent) / 100;
        const timer = setTimeout(() => {
            setDashOffset(calculatedOffset);
        }, 150);
        return () => clearTimeout(timer);
    }, [scorePercent]);

    // Formatting utility for time spent
    const formatTime = (secs: number) => {
        const mins = Math.floor(secs / 60);
        const remainingSecs = secs % 60;
        return mins > 0 ? `${mins}m ${remainingSecs}s` : `${remainingSecs}s`;
    };

    const getPercentageGreeting = () => {
        if (scorePercent === 100) return '🏆 Flawless Victory!';
        if (scorePercent >= 80) return '🌟 Excellent Performance!';
        if (scorePercent >= 50) return '👍 Good Try!';
        return '📚 Time to hit the books!';
    };

    return (
        <div className="glass-card">
            <div className="results-dashboard">
                <h1 className="welcome-title">{getPercentageGreeting()}</h1>
                <p className="welcome-subtitle">Here is how you performed in this arena session.</p>

                {/* Circular score gauge */}
                <div className="circle-score-wrapper">
                    <svg className="circle-score-svg">
                        <defs>
                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="var(--color-primary)" />
                                <stop offset="100%" stopColor="var(--color-secondary)" />
                            </linearGradient>
                        </defs>
                        <circle className="circle-score-bg" cx="80" cy="80" r="70" />
                        <circle
                            className="circle-score-fill"
                            cx="80"
                            cy="80"
                            r="70"
                            style={{ strokeDashoffset: dashOffset }}
                        />
                    </svg>
                    <div className="circle-score-text">
                        <span className="score-num">{scorePercent}%</span>
                        <span className="score-lbl">Score</span>
                    </div>
                </div>

                {/* Action summaries statistics */}
                <div className="summary-stats">
                    <div className="stat-item">
                        <div className="stat-val" style={{ color: 'var(--color-success)' }}>
                            {correctCount} / {questions.length}
                        </div>
                        <div className="stat-lbl">Correct Answers</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-val">{formatTime(totalTime)}</div>
                        <div className="stat-lbl">Total Time</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-val">{averageTime}s</div>
                        <div className="stat-lbl">Avg Time/Ques</div>
                    </div>
                </div>

                {/* Control actions */}
                <div style={{ display: 'flex', gap: '1rem', width: '100%', marginBottom: '2.5rem' }}>
                    <button className="btn btn-primary" style={{ flex: 1 }} onClick={onRestart}>
                        🔄 Play Again
                    </button>
                    <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onGoToLobby}>
                        🏠 New Config
                    </button>
                </div>

                {/* Toggle Detailed Review */}
                <button
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                    onClick={() => setShowReview(!showReview)}
                >
                    {showReview ? '🙈 Hide Correct Answers' : '🔍 Review Detailed Questions'}
                </button>

                {/* Review list */}
                {showReview && (
                    <div className="review-section">
                        <h2>Detailed Question Review</h2>
                        <div className="review-list">
                            {questions.map((q, idx) => {
                                const userAns = userAnswers[q.id];
                                const isCorrect = userAns === q.correctAnswerIndex;
                                const isSkipped = userAns === -2;
                                const isUnanswered = userAns === -1;

                                return (
                                    <div key={q.id} className="review-item">
                                        <div className="review-question">
                                            {idx + 1}. {q.question}
                                        </div>
                                        <div className="review-options">
                                            {q.options.map((opt, optIdx) => {
                                                const isCorrectOpt = optIdx === q.correctAnswerIndex;
                                                const isUserChoice = optIdx === userAns;

                                                let statusClass = '';
                                                if (isCorrectOpt) statusClass = 'correct';
                                                else if (isUserChoice && !isCorrect) statusClass = 'incorrect';

                                                return (
                                                    <div key={optIdx} className={`review-option ${statusClass}`}>
                                                        <span>
                                                            <strong style={{ marginRight: '0.5rem' }}>
                                                                {String.fromCharCode(65 + optIdx)}.
                                                            </strong>
                                                            {opt}
                                                        </span>
                                                        {isCorrectOpt && (
                                                            <span className="review-status-label correct">Correct Option</span>
                                                        )}
                                                        {isUserChoice && !isCorrect && (
                                                            <span className="review-status-label incorrect">Your Choice</span>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        {/* Status note */}
                                        <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            {isCorrect && <span style={{ color: 'var(--color-success)' }}>✓ You answered correctly.</span>}
                                            {isSkipped && <span style={{ color: 'var(--color-warning)' }}>◆ You skipped this question.</span>}
                                            {isUnanswered && <span style={{ color: 'var(--color-error)' }}>✖ Time expired before you answered.</span>}
                                            {!isCorrect && !isSkipped && !isUnanswered && (
                                                <span style={{ color: 'var(--color-error)' }}>
                                                    ✖ You answered incorrectly. (Chosen: {String.fromCharCode(65 + userAns)})
                                                </span>
                                            )}
                                        </div>
                                        {/* Description explainer */}
                                        <div className="explanation-card" style={{ marginTop: '0.85rem' }}>
                                            <div className="explanation-title" style={{ fontSize: '0.85rem' }}>Explanation</div>
                                            <p className="explanation-text" style={{ fontSize: '0.85rem' }}>{q.explanation}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
