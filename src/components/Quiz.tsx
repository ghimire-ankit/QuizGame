import React, { useState, useEffect, useRef } from 'react';
import type { Question, QuizConfig } from '../types';

interface QuizProps {
    config: QuizConfig;
    questions: Question[];
    onFinishQuiz: (
        userAnswers: { [questionId: string]: number },
        timeTaken: { [questionId: string]: number }
    ) => void;
    onQuitQuiz: () => void;
}

const SECONDS_PER_QUESTION = 15;

export const Quiz: React.FC<QuizProps> = ({ config, questions, onFinishQuiz, onQuitQuiz }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [hasConfirmed, setHasConfirmed] = useState(false);
    const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);

    // Lifeline statuses
    const [is5050Used, setIs5050Used] = useState(false);
    const [isSkipUsed, setIsSkipUsed] = useState(false);
    const [dimmedIndices, setDimmedIndices] = useState<number[]>([]);

    // Answers & Time Tracking
    const [userAnswers, setUserAnswers] = useState<{ [questionId: string]: number }>({});
    const [timeTaken, setTimeTaken] = useState<{ [questionId: string]: number }>({});

    const timerRef = useRef<any>(null);
    const timeElapsedForCurrent = useRef(0);

    const currentQuestion = questions[currentIdx];

    // Start timer for current question
    useEffect(() => {
        setTimeLeft(SECONDS_PER_QUESTION);
        timeElapsedForCurrent.current = 0;
        setDimmedIndices([]);

        timerRef.current = setInterval(() => {
            timeElapsedForCurrent.current += 1;
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current!);
                    // Timer ran out! Auto-confirm as incorrect (null selection)
                    handleTimeOut();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [currentIdx]);

    // Handle timeout
    const handleTimeOut = () => {
        setSelectedAnswer(-1); // special index for "unanswered"
        setHasConfirmed(true);

        // Save answers
        setUserAnswers((prev) => ({
            ...prev,
            [currentQuestion.id]: -1,
        }));
        setTimeTaken((prev) => ({
            ...prev,
            [currentQuestion.id]: SECONDS_PER_QUESTION,
        }));
    };

    // Option selection handler
    const handleOptionSelect = (index: number) => {
        if (hasConfirmed) return;
        setSelectedAnswer(index);

        // Stop timer
        if (timerRef.current) clearInterval(timerRef.current);
        setHasConfirmed(true);

        // Record response
        setUserAnswers((prev) => ({
            ...prev,
            [currentQuestion.id]: index,
        }));
        setTimeTaken((prev) => ({
            ...prev,
            [currentQuestion.id]: timeElapsedForCurrent.current,
        }));
    };

    // Skip question lifeline handler
    const handleSkipLifeline = () => {
        if (hasConfirmed || isSkipUsed) return;

        setIsSkipUsed(true);
        if (timerRef.current) clearInterval(timerRef.current);

        // Record as skip (-2 represent skipped question)
        setUserAnswers((prev) => ({
            ...prev,
            [currentQuestion.id]: -2,
        }));
        setTimeTaken((prev) => ({
            ...prev,
            [currentQuestion.id]: timeElapsedForCurrent.current,
        }));

        // Proceed immediately to next
        handleNext();
    };

    // 50:50 Lifeline handler
    const handle5050Lifeline = () => {
        if (hasConfirmed || is5050Used) return;
        setIs5050Used(true);

        const correctIdx = currentQuestion.correctAnswerIndex;
        const incorrectIndices = currentQuestion.options
            .map((_, idx) => idx)
            .filter((idx) => idx !== correctIdx);

        // Randomly select 2 incorrect choices to dim/hide
        const shuffledIncorrect = [...incorrectIndices].sort(() => 0.5 - Math.random());
        setDimmedIndices(shuffledIncorrect.slice(0, 2));
    };

    // Next / Finish action Button
    const handleNext = () => {
        setSelectedAnswer(null);
        setHasConfirmed(false);

        if (currentIdx + 1 < questions.length) {
            setCurrentIdx((prev) => prev + 1);
        } else {
            // Completed, trigger parent callback
            onFinishQuiz(userAnswers, timeTaken);
        }
    };

    const getChoiceClass = (index: number) => {
        if (!hasConfirmed) {
            if (dimmedIndices.includes(index)) return 'choice-btn dimmed';
            return 'choice-btn';
        }

        if (index === currentQuestion.correctAnswerIndex) {
            return 'choice-btn correct';
        }

        if (selectedAnswer === index && selectedAnswer !== currentQuestion.correctAnswerIndex) {
            return 'choice-btn incorrect';
        }

        return 'choice-btn dimmed';
    };

    const currentProgressPercent = ((currentIdx) / questions.length) * 100;

    return (
        <div className="glass-card">
            {/* Quiz Header Info */}
            <div className="quiz-header">
                <div className="question-meta">
                    <span className="badge badge-primary">{config.category}</span>
                    <span className="badge badge-secondary">{currentQuestion.difficulty}</span>
                </div>
                <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={onQuitQuiz}>
                    🚪 Abort
                </button>
            </div>

            {/* Progress timeline */}
            <div className="timeline-container">
                <div className="progress-header">
                    <span>Question {currentIdx + 1} of {questions.length}</span>
                    <span>{Math.round(currentProgressPercent)}% Complete</span>
                </div>
                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${currentProgressPercent}%` }}></div>
                </div>
            </div>

            {/* Question panel */}
            <div className="question-section">
                <h2 className="question-text">{currentQuestion.question}</h2>

                {/* Choices container list */}
                <div className="choices-list">
                    {currentQuestion.options.map((option, idx) => {
                        const letter = String.fromCharCode(65 + idx); // A, B, C, D
                        const isDimmed = dimmedIndices.includes(idx);

                        return (
                            <button
                                key={idx}
                                className={getChoiceClass(idx)}
                                disabled={hasConfirmed || isDimmed}
                                onClick={() => handleOptionSelect(idx)}
                            >
                                <span className="choice-text">
                                    <strong style={{ marginRight: '0.5rem', color: 'var(--color-secondary)' }}>{letter}.</strong>
                                    {option}
                                </span>
                                <span className="choice-indicator">
                                    {hasConfirmed && idx === currentQuestion.correctAnswerIndex ? '✓' : ''}
                                    {hasConfirmed && selectedAnswer === idx && selectedAnswer !== currentQuestion.correctAnswerIndex ? '✗' : ''}
                                    {!hasConfirmed ? letter : ''}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Explanation Banner */}
            {hasConfirmed && (
                <div className="explanation-card">
                    <div className="explanation-title">
                        {selectedAnswer === currentQuestion.correctAnswerIndex ? '✨ Correct!' : selectedAnswer === -1 ? '⏰ Time\'s Up!' : '❌ Incorrect'}
                    </div>
                    <p className="explanation-text">{currentQuestion.explanation}</p>
                </div>
            )}

            {/* Layout footer actions */}
            <div className="quiz-actions">
                {/* Helper Lifelines */}
                <div className="lifelines">
                    <button
                        type="button"
                        className="btn btn-outline"
                        disabled={is5050Used || hasConfirmed}
                        onClick={handle5050Lifeline}
                        style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
                    >
                        ⚖️ 50:50
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline"
                        disabled={isSkipUsed || hasConfirmed}
                        onClick={handleSkipLifeline}
                        style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
                    >
                        ⏭️ Skip
                    </button>
                </div>

                {/* Timer ticker indicator */}
                {!hasConfirmed ? (
                    <div className={`timer-indicator ${timeLeft <= 5 ? 'warning' : ''}`}>
                        ⏱️ {timeLeft}s
                    </div>
                ) : (
                    <button className="btn btn-primary" onClick={handleNext}>
                        {currentIdx + 1 === questions.length ? '🏁 Finish Quiz' : 'Next Question ➔'}
                    </button>
                )}
            </div>
        </div>
    );
};
