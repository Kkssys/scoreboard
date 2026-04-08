import React, { useState } from 'react';
import './BallInput.css';

const BallInput = ({ onAddBall, isMatchComplete }) => {
  const [runs, setRuns] = useState(0);
  const [isWicket, setIsWicket] = useState(false);
  const [isExtra, setIsExtra] = useState(false);
  const [extraType, setExtraType] = useState('wide');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isMatchComplete) return;
    
    let finalRuns = runs;
    
    if (isExtra) {
      if (extraType === 'wide' || extraType === 'no-ball') {
        finalRuns = runs + 1;
      }
    }
    
    onAddBall(finalRuns, isWicket, isExtra, extraType);
    
    // Reset form
    setRuns(0);
    setIsWicket(false);
    setIsExtra(false);
    setExtraType('wide');
  };

  const runButtons = [0, 1, 2, 3, 4, 6];

  return (
    <div className="ball-input">
      <h3>🎯 Add Delivery</h3>
      <form onSubmit={handleSubmit}>
        <div className="runs-section">
          <label>Runs:</label>
          <div className="run-buttons">
            {runButtons.map(run => (
              <button
                key={run}
                type="button"
                className={`run-btn ${runs === run && !isExtra ? 'active' : ''}`}
                onClick={() => {
                  setIsWicket(false);
                  setIsExtra(false);
                  setRuns(run);
                }}
              >
                {run}
              </button>
            ))}
          </div>
        </div>

        <div className="special-buttons">
          <button
            type="button"
            className={`wicket-btn ${isWicket ? 'active' : ''}`}
            onClick={() => {
              setIsWicket(!isWicket);
              if (!isWicket) {
                setIsExtra(false);
                setRuns(0);
              }
            }}
          >
            🏏 Wicket
          </button>

          <button
            type="button"
            className={`extra-btn ${isExtra ? 'active' : ''}`}
            onClick={() => {
              setIsExtra(!isExtra);
              if (!isExtra) {
                setIsWicket(false);
              }
            }}
          >
            ⚡ Extra
          </button>
        </div>

        {isExtra && (
          <div className="extra-type">
            <select value={extraType} onChange={(e) => setExtraType(e.target.value)}>
              <option value="wide">Wide (+1 run)</option>
              <option value="no-ball">No Ball (+1 run)</option>
              <option value="bye">Bye</option>
              <option value="leg-bye">Leg Bye</option>
            </select>
            
            {(extraType === 'wide' || extraType === 'no-ball') && (
              <div className="extra-runs">
                <label>Extra runs:</label>
                <input
                  type="number"
                  min="0"
                  max="6"
                  value={runs}
                  onChange={(e) => setRuns(parseInt(e.target.value) || 0)}
                />
              </div>
            )}
          </div>
        )}

        <button type="submit" className="submit-btn" disabled={isMatchComplete}>
          + Add Delivery
        </button>
      </form>
    </div>
  );
};

export default BallInput;