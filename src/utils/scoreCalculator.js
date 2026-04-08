export const calculateStats = (balls, config) => {
  let totalRuns = 0;
  let totalWickets = 0;
  let totalExtras = 0;
  let wides = 0;
  let noBalls = 0;
  let byes = 0;
  let legByes = 0;
  let legalBalls = 0;

  balls.forEach(ball => {
    totalRuns += ball.runs;
    
    if (ball.isExtra) {
      totalExtras += ball.runs;
      switch (ball.extraType) {
        case 'wide':
          wides += ball.runs;
          break;
        case 'no-ball':
          noBalls += ball.runs;
          break;
        case 'bye':
          byes += ball.runs;
          break;
        case 'leg-bye':
          legByes += ball.runs;
          break;
        default:
          break;
      }
    }
    
    if (ball.isWicket && !ball.isExtra) {
      totalWickets++;
    }
    
    // Count legal balls (extras except no-ball don't count as balls)
    if (!ball.isExtra || ball.extraType === 'no-ball') {
      legalBalls++;
    }
  });

  const totalBalls = legalBalls;
  const oversCompleted = Math.floor(totalBalls / 6);
  const ballsInCurrentOver = totalBalls % 6;
  const totalOvers = oversCompleted + (ballsInCurrentOver / 10);
  const currentRunRate = (oversCompleted + ballsInCurrentOver / 6) > 0 
    ? totalRuns / (oversCompleted + ballsInCurrentOver / 6) 
    : 0;

  return {
    totalRuns,
    totalWickets,
    totalExtras,
    totalBalls: legalBalls,
    totalOvers,
    oversCompleted,
    ballsInCurrentOver,
    extras: { wides, noBalls, byes, legByes },
    balls,
    currentRunRate
  };
};

export const isMatchComplete = (stats, config) => {
  return stats.totalWickets >= config.maxWickets || stats.totalOvers >= config.maxOvers;
};