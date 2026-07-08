import React, { useState } from 'react';
import type { QuizResult } from '../types';

interface HistoryProps {
    history: QuizResult[];
    onClearHistory: () => void;
    onBack: () => void;
}

export const History: React.FC<HistoryProps> = ({ history, onClearHistory, onBack }) => {
    const [showConfirm, setShowConfirm] = useState(false);

    // Formatting date utility
    const formatDate = (isoString: string) => {
        try {
            const date = new Date(isoString);
            return date.toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return 'Unknown Date';
        }
    };

    // Time formatter
    const formatTime = (secs: number) => {
        const mins = Math.floor(secs / 60);
        const remainingSecs = secs % 60;
        return mins > 0 ? `${mins}m ${remainingSecs}s` : `${remainingSecs}s`;
    };

    // Calculations for overall stats dashboard
    const totalAttempts = history.length;
    let averagePercent = 0;
    let maxPercent = 0;
    let totalTime = 0;

    if (totalAttempts > 0) {
        let sumPercent = 0;
        history.forEach((h) => {
            const pct = (h.score / h.totalQuestions) * 100;
            sumPercent += pct;
            if (pct > maxPercent) maxPercent = pct;
            totalTime += h.timeSpent;
        });
        averagePercent = Math.round(sumPercent / totalAttempts);
        maxPercent = Math.round(maxPercent);
    }

    const handleClearClick = () => {
        if (showConfirm) {
            onClearHistory();
            setShowConfirm(false);
        } else {
            setShowConfirm(true);
        }
    };

    return (
        <div className="glass-card">
            <div className="history-section">
                {/* History Header Row */}
                <div className="history-header-row">
                    <h1 className="welcome-title" style={{ margin: 0, textAlign: 'left' }}>
                        Leaderboard
                    </h1>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={onBack}>
                        🏠 Lobby
                    </button>
                </div>

                {totalAttempts === 0 ? (
                    <div className="history-empty">
                        <span className="empty-icon">📊</span>
                        <h2>No history recordings yet</h2>
                        <p>Complete a trivia session in the arena to log your scoreboard entry here.</p>
                        <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem' }}>
                            Play Now ➔
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Historical aggregates dashboard stats */}
                        <div className="summary-stats">
                            <div className="stat-item">
                                <div className="stat-val">{totalAttempts}</div>
                                <div className="stat-lbl">Attempts</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-val" style={{ color: 'var(--color-primary)' }}>
                                    {averagePercent}%
                                </div>
                                <div className="stat-lbl">Avg Score</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-val" style={{ color: 'var(--color-secondary)' }}>
                                    {maxPercent}%
                                </div>
                                <div className="stat-lbl">Best Score</div>
                            </div>
                        </div>

                        {/* List history cards */}
                        <h2 style={{ fontSize: '1.25rem' }}>Previous Attempts</h2>
                        <div className="history-list">
                            {history.map((entry) => {
                                const pct = Math.round((entry.score / entry.totalQuestions) * 100);
                                return (
                                    <div key={entry.id} className="history-card">
                                        <div className="history-info">
                                            <div className="history-user">{entry.username}</div>
                                            <div className="history-meta">
                                                <span className="badge badge-primary" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}>
                                                    {entry.category}
                                                </span>
                                                <span className="badge badge-secondary" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}>
                                                    {entry.difficulty}
                                                </span>
                                                <span className="badge" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}>
                                                    ⏱️ {formatTime(entry.timeSpent)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="history-score-display">
                                            <div className="history-score-value">
                                                {entry.score}/{entry.totalQuestions} ({pct}%)
                                            </div>
                                            <div className="history-score-date">{formatDate(entry.date)}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Clear history container action */}
                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-start' }}>
                            <button
                                type="button"
                                className={`btn ${showConfirm ? 'btn-primary' : 'btn-outline'}`}
                                style={{
                                    backgroundColor: showConfirm ? 'var(--color-error)' : 'transparent',
                                    borderColor: showConfirm ? 'var(--color-error)' : 'var(--card-border)',
                                    fontSize: '0.9rem',
                                }}
                                onClick={handleClearClick}
                                onMouseLeave={() => setShowConfirm(false)}
                            >
                                {showConfirm ? '⚠️ Confirm Clear Session Data?' : '🗑️ Reset Scoreboard'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
