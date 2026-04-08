import React from 'react';
import './MatchSummary.css';

const MatchSummary = ({ stats, maxWickets, maxOvers, onReset }) => {
  const isCompleted = stats.totalWickets >= maxWickets || stats.totalOvers >= maxOvers;
  
  if (!isCompleted) return null;

  const endReason = stats.totalWickets >= maxWickets ? 'All Out!' : 'End of Overs!';

  return (
    <div className="match-summary">
      <div className="summary-content">
        <h2>🏆 Match Summary 🏆</h2>
        <div className="result">{endReason}</div>
        <div className="final-score">
          <div className="final-runs">Total Score: {stats.totalRuns}/{stats.totalWickets}</div>
          <div className="final-overs">Overs: {stats.totalOvers.toFixed(1)}/{maxOvers}</div>
          <div className="final-runrate">Run Rate: {stats.currentRunRate.toFixed(2)}</div>
        </div>
        <div className="summary-stats">
          <div className="summary-stat">
            <span> Total Balls:</span>
            <strong>{stats.totalBalls}</strong>
          </div>
          <div className="summary-stat">
            <span> Extras:</span>
            <strong>{stats.totalExtras}</strong>
          </div>
          <div className="summary-stat">
            <span> Wides:</span>
            <strong>{stats.extras.wides}</strong>
          </div>
          <div className="summary-stat">
            <span> No Balls:</span>
            <strong>{stats.extras.noBalls}</strong>
          </div>
          <div className="summary-stat">
            <span> Byes:</span>
            <strong>{stats.extras.byes}</strong>
          </div>
          <div className="summary-stat">
            <span> Leg Byes:</span>
            <strong>{stats.extras.legByes}</strong>
          </div>
        </div>
        <button className="reset-btn" onClick={onReset}>
           Start New Match
        </button>
      </div>
    </div>
  );
};

export default MatchSummary;