import React, { useState } from 'react';
import type { QuizConfig } from '../types';
import { QUESTIONS } from '../data/questions';

interface LobbyProps {
    onStartQuiz: (config: QuizConfig) => void;
    onViewHistory: () => void;
    savedUsername: string;
}

// Extract distinct categories from questions
const CATEGORIES = ['All', ...Array.from(new Set(QUESTIONS.map((q) => q.category)))];
const DIFFICULTY_LEVELS = [
    { value: 'all', title: 'Mixed', desc: 'A combination of all difficulties' },
    { value: 'easy', title: 'Easy', desc: 'Straightforward trivia' },
    { value: 'medium', title: 'Medium', desc: 'Requires moderate knowledge' },
    { value: 'hard', title: 'Hard', desc: 'For true trivia giants' },
];
const QUESTION_COUNTS = [5, 10, 15, 20];

export const Lobby: React.FC<LobbyProps> = ({ onStartQuiz, onViewHistory, savedUsername }) => {
    const [username, setUsername] = useState(savedUsername || '');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
    const [selectedCount, setSelectedCount] = useState(10);

    const handleStart = (e: React.FormEvent) => {
        e.preventDefault();
        if (!username.trim()) return;
        onStartQuiz({
            username: username.trim(),
            category: selectedCategory,
            difficulty: selectedDifficulty,
            questionCount: selectedCount,
        });
    };

    // Safe question count calculation based on category and difficulty selections
    const getAvailableQuestionsCount = () => {
        return QUESTIONS.filter((q) => {
            const matchCat = selectedCategory === 'All' || q.category === selectedCategory;
            const matchDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
            return matchCat && matchDiff;
        }).length;
    };

    const maxAvailable = getAvailableQuestionsCount();

    return (
        <div className="glass-card">
            <h1 className="welcome-title">Ultimate Trivia Arena</h1>
            <p className="welcome-subtitle">Configure your settings and test your knowledge against the clock.</p>

            <form onSubmit={handleStart}>
                {/* Username Selection */}
                <div className="form-group">
                    <label className="form-label" htmlFor="username">
                        Player Name
                    </label>
                    <input
                        id="username"
                        type="text"
                        required
                        placeholder="Enter your nickname..."
                        maxLength={18}
                        className="form-input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                {/* Category Choice */}
                <div className="form-group">
                    <label className="form-label">Category</label>
                    <div className="options-grid">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                className={`option-select-btn ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                <span className="option-select-btn-title">{cat}</span>
                                <span className="option-select-btn-desc">
                                    {cat === 'All' ? 'Mix of all topics' : `Trivia about ${cat}`}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Difficulty Choice */}
                <div className="form-group">
                    <label className="form-label">Difficulty</label>
                    <div className="options-grid">
                        {DIFFICULTY_LEVELS.map((diff) => (
                            <button
                                key={diff.value}
                                type="button"
                                className={`option-select-btn ${selectedDifficulty === diff.value ? 'active' : ''}`}
                                onClick={() => setSelectedDifficulty(diff.value as any)}
                            >
                                <span className="option-select-btn-title">{diff.title}</span>
                                <span className="option-select-btn-desc">{diff.desc}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Question Count Selection */}
                <div className="form-group">
                    <label className="form-label">Total Questions ({maxAvailable} available)</label>
                    <div className="options-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                        {QUESTION_COUNTS.map((count) => {
                            const isDisabled = count > maxAvailable && maxAvailable > 0;
                            return (
                                <button
                                    key={count}
                                    type="button"
                                    disabled={isDisabled}
                                    style={{ textAlign: 'center', opacity: isDisabled ? 0.3 : 1 }}
                                    className={`option-select-btn ${selectedCount === count && !isDisabled ? 'active' : ''}`}
                                    onClick={() => setSelectedCount(count)}
                                >
                                    <span className="option-select-btn-title" style={{ width: '100%' }}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ flex: 2, padding: '1rem' }}
                        disabled={!username.trim() || maxAvailable === 0}
                    >
                        🕹️ Start Arena
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ flex: 1, padding: '1rem' }}
                        onClick={onViewHistory}
                    >
                        📊 History
                    </button>
                </div>
            </form>
        </div>
    );
};
