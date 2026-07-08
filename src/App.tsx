import React, { useState, useEffect } from 'react';
import type { QuizConfig, Question, QuizResult } from './types';
import { QUESTIONS } from './data/questions';
import { Lobby } from './components/Lobby';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { History } from './components/History';

export const App: React.FC = () => {
  const [view, setView] = useState<'lobby' | 'quiz' | 'results' | 'history'>('lobby');
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<{ [questionId: string]: number }>({});
  const [timeTaken, setTimeTaken] = useState<{ [questionId: string]: number }>({});
  const [history, setHistory] = useState<QuizResult[]>([]);
  const [savedUsername, setSavedUsername] = useState<string>('');

  // Load history & username from localStorage on mount
  useEffect(() => {
    const storedHistory = localStorage.getItem('quiz_history');
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error('Failed to parse quiz history', e);
      }
    }

    const storedUser = localStorage.getItem('quiz_username');
    if (storedUser) {
      setSavedUsername(storedUser);
    }
  }, []);

  // Utility to shuffle an array
  const shuffleArray = <T,>(array: T[]): T[] => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const handleStartQuiz = (newConfig: QuizConfig) => {
    setConfig(newConfig);
    // Cache player name for future convenience
    localStorage.setItem('quiz_username', newConfig.username);
    setSavedUsername(newConfig.username);

    // Filter questions based on configuration selection
    let filtered = QUESTIONS.filter((q) => {
      const matchCat = newConfig.category === 'All' || q.category === newConfig.category;
      const matchDiff = newConfig.difficulty === 'all' || q.difficulty === newConfig.difficulty;
      return matchCat && matchDiff;
    });

    // Shuffle and slice to configured length
    const shuffled = shuffleArray(filtered);
    const sliced = shuffled.slice(0, Math.min(newConfig.questionCount, shuffled.length));

    setActiveQuestions(sliced);
    setUserAnswers({});
    setTimeTaken({});
    setView('quiz');
  };

  const handleFinishQuiz = (
    answers: { [questionId: string]: number },
    times: { [questionId: string]: number }
  ) => {
    setUserAnswers(answers);
    setTimeTaken(times);

    // Calculate score
    let score = 0;
    activeQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswerIndex) {
        score++;
      }
    });

    // Calculate elapsed time total
    let totalTime = 0;
    activeQuestions.forEach((q) => {
      totalTime += times[q.id] || 0;
    });

    // Create history item
    const newEntry: QuizResult = {
      id: Math.random().toString(36).substr(2, 9),
      username: config?.username || 'Guest',
      date: new Date().toISOString(),
      category: config?.category || 'All',
      difficulty: config?.difficulty || 'Mixed',
      score,
      totalQuestions: activeQuestions.length,
      timeSpent: totalTime,
    };

    // Update state and localStorage
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('quiz_history', JSON.stringify(updatedHistory));

    setView('results');
  };

  const handleRestart = () => {
    if (config) {
      handleStartQuiz(config);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('quiz_history');
  };

  return (
    <div className="app-container">
      {/* Universal header navigation */}
      <header className="app-header">
        <div className="logo" onClick={() => view !== 'quiz' && setView('lobby')}>
          <span className="logo-icon">⚡</span> QUIZ ARENA
        </div>
        {view !== 'quiz' && (
          <div className="nav-buttons">
            <button
              className={`btn btn-outline ${view === 'lobby' ? 'active' : ''}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', borderRadius: '8px' }}
              onClick={() => setView('lobby')}
            >
              Lobby
            </button>
            <button
              className={`btn btn-outline ${view === 'history' ? 'active' : ''}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', borderRadius: '8px' }}
              onClick={() => setView('history')}
            >
              Scoreboard
            </button>
          </div>
        )}
      </header>

      {/* Main views switch routing */}
      <main style={{ flex: 1 }}>
        {view === 'lobby' && (
          <Lobby
            onStartQuiz={handleStartQuiz}
            onViewHistory={() => setView('history')}
            savedUsername={savedUsername}
          />
        )}

        {view === 'quiz' && config && (
          <Quiz
            config={config}
            questions={activeQuestions}
            onFinishQuiz={handleFinishQuiz}
            onQuitQuiz={() => setView('lobby')}
          />
        )}

        {view === 'results' && (
          <Results
            questions={activeQuestions}
            userAnswers={userAnswers}
            timeTaken={timeTaken}
            onRestart={handleRestart}
            onGoToLobby={() => setView('lobby')}
          />
        )}

        {view === 'history' && (
          <History
            history={history}
            onClearHistory={handleClearHistory}
            onBack={() => setView('lobby')}
          />
        )}
      </main>
    </div>
  );
};
