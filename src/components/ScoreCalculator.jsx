import React, { useState } from 'react';
import ScoreCard from './ScoreCard';
import BallInput from './BallInput';
import MatchSummary from './MatchSummary';
import { calculateStats, isMatchComplete } from '../utils/scoreCalculator';
import './ScoreCalculator.css';

const ScoreCalculator = () => {
  const [matchConfig, setMatchConfig] = useState({
    maxOvers: 50,
    maxWickets: 11
  });
  const [isConfigSet, setIsConfigSet] = useState(false);
  const [balls, setBalls] = useState([]);
  const [stats, setStats] = useState(null);

  const handleConfigSubmit = (e) => {
    e.preventDefault();
    setIsConfigSet(true);
    resetMatch();
  };

  const addBall = (runs, isWicket, isExtra, extraType) => {
    const newBall = {
      runs,
      isWicket,
      isExtra,
      extraType: isExtra ? extraType : null,
      timestamp: new Date()
    };
    
    const newBalls = [...balls, newBall];
    setBalls(newBalls);
    
    const newStats = calculateStats(newBalls, matchConfig);
    setStats(newStats);
  };

  const resetMatch = () => {
    setBalls([]);
    const initialStats = calculateStats([], matchConfig);
    setStats(initialStats);
  };

  if (!isConfigSet) {
    return (
      <div className="config-container">
        <div className="config-card">
          <h1>Cricket Score Calculator</h1>
          <p className="subtitle">Enter match details to start scoring</p>
          <form onSubmit={handleConfigSubmit}>
            <div className="input-group">
              <label>Number of Overs:</label>
              <input
                type="number"
                min="1"
                max="50"
                value={matchConfig.maxOvers}
                onChange={(e) => setMatchConfig({...matchConfig, maxOvers: parseInt(e.target.value)})}
                required
              />
            </div>
            <div className="input-group">
              <label>Number of Wickets:</label>
              <input
                type="number"
                min="1"
                max="11"
                value={matchConfig.maxWickets}
                onChange={(e) => setMatchConfig({...matchConfig, maxWickets: parseInt(e.target.value)})}
                required
              />
            </div>
            <button type="submit" className="start-btn">Start Match </button>
          </form>
        </div>
      </div>
    );
  }

  const matchComplete = stats && isMatchComplete(stats, matchConfig);

  return (
    <div className="score-calculator">
      <div className="header">
        <h1>🏏 Cricket Score Tracker</h1>
        <button onClick={() => setIsConfigSet(false)} className="config-btn">
          <i class="bi bi-gear"></i> Change Match Settings
        </button>
      </div>
      
      <div className="content-grid">
        <div className="score-section">
          {stats && (
            <ScoreCard 
              stats={stats} 
              maxWickets={matchConfig.maxWickets}
              maxOvers={matchConfig.maxOvers}
            />
          )}
        </div>
        
        <div className="input-section">
          <BallInput 
            onAddBall={addBall} 
            isMatchComplete={matchComplete}
          />
        </div>
      </div>

      {matchComplete && stats && (
        <MatchSummary 
          stats={stats}
          maxWickets={matchConfig.maxWickets}
          maxOvers={matchConfig.maxOvers}
          onReset={resetMatch}
        />
      )}
    </div>
  );
};

export default ScoreCalculator;