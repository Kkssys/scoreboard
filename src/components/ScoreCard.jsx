import React from 'react';
import './ScoreCard.css';

const ScoreCard = ({ stats, maxWickets, maxOvers }) => {
  const oversDisplay = `${Math.floor(stats.totalOvers)}.${stats.ballsInCurrentOver}`;
  const remainingWickets = maxWickets - stats.totalWickets;
  const remainingOvers = Math.max(0, maxOvers - stats.totalOvers).toFixed(1);

  return (
    <div className="score-card">
      <div className="score-header">
        <h2>🏏 Live Score</h2>
      </div>
      
      <div className="main-score">
        <div className="runs-wickets">
          <span className="runs">{stats.totalRuns}</span>
          <span className="wickets">/{stats.totalWickets}</span>
        </div>
        <div className="overs">
          Overs: {oversDisplay} / {maxOvers}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <div className="stat-label">Run Rate</div>
          <div className="stat-value">{stats.currentRunRate.toFixed(2)}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Total Balls</div>
          <div className="stat-value">{stats.totalBalls}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Extras</div>
          <div className="stat-value">{stats.totalExtras}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Remaining</div>
          <div className="stat-value">{remainingWickets} W, {remainingOvers} O</div>
        </div>
      </div>

      <div className="extras-details">
        <h4><i class="bi bi-bar-chart-line"></i> Extras Breakdown</h4>
        <div className="extras-grid">
          <div className="extra-item">
            <span>Wides:</span>
            <strong>{stats.extras.wides}</strong>
          </div>
          <div className="extra-item">
            <span>No Balls:</span>
            <strong>{stats.extras.noBalls}</strong>
          </div>
          <div className="extra-item">
            <span>Byes:</span>
            <strong>{stats.extras.byes}</strong>
          </div>
          <div className="extra-item">
            <span>Leg Byes:</span>
            <strong>{stats.extras.legByes}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;