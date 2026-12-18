import { useEffect, useRef, useState } from 'react';

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const EMPTY_BOARD = () => Array(9).fill(null);

function checkWinner(currentBoard) {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
      return { winner: currentBoard[a], line: combo };
    }
  }
  if (currentBoard.every((cell) => cell !== null)) {
    return { winner: 'DRAW', line: null };
  }
  return null;
}

function findBestMove(currentBoard, mark) {
  for (const [a, b, c] of WINNING_COMBOS) {
    const vals = [currentBoard[a], currentBoard[b], currentBoard[c]];
    const markCount = vals.filter((v) => v === mark).length;
    const emptyCount = vals.filter((v) => v === null).length;
    if (markCount === 2 && emptyCount === 1) {
      if (currentBoard[a] === null) return a;
      if (currentBoard[b] === null) return b;
      if (currentBoard[c] === null) return c;
    }
  }
  return -1;
}

function MarkX() {
  return (
    <svg className="w-9 h-9 mark-animate" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <line x1="8" y1="8" x2="32" y2="32" stroke="currentColor" strokeWidth="2.75" strokeLinecap="square" />
      <line x1="32" y1="8" x2="8" y2="32" stroke="currentColor" strokeWidth="2.75" strokeLinecap="square" />
    </svg>
  );
}

function MarkO() {
  return (
    <svg className="w-9 h-9 mark-animate" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2.75" />
    </svg>
  );
}

export default function TicTacToeGame({ onBack, isActive, containerRef }) {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [round, setRound] = useState(1);
  const [scores, setScores] = useState({ player: 0, draws: 0, computer: 0 });
  const [statusText, setStatusText] = useState('Your Turn (X)');
  const [isThinking, setIsThinking] = useState(false);
  const [winningLine, setWinningLine] = useState(null);

  const aiTimeoutRef = useRef(null);

  useEffect(() => () => {
    if (aiTimeoutRef.current) clearTimeout(aiTimeoutRef.current);
  }, []);

  function endGame(result) {
    setIsGameOver(true);
    setIsThinking(false);
    setWinningLine(result.line);

    if (result.winner === 'X') {
      setScores((prev) => ({ ...prev, player: prev.player + 1 }));
      setStatusText('You Win!');
    } else if (result.winner === 'O') {
      setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
      setStatusText('Computer Wins!');
    } else {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      setStatusText('Draw!');
    }
  }

  function makeAIMove(currentBoard) {
    const nextBoard = [...currentBoard];

    let move = findBestMove(nextBoard, 'O');
    if (move === -1) move = findBestMove(nextBoard, 'X');
    if (move === -1 && nextBoard[4] === null) move = 4;
    if (move === -1) {
      const corners = [0, 2, 6, 8].filter((i) => nextBoard[i] === null);
      if (corners.length > 0) {
        move = corners[Math.floor(Math.random() * corners.length)];
      }
    }
    if (move === -1) {
      const sides = [1, 3, 5, 7].filter((i) => nextBoard[i] === null);
      if (sides.length > 0) {
        move = sides[Math.floor(Math.random() * sides.length)];
      }
    }

    if (move !== -1) {
      nextBoard[move] = 'O';
    }

    const result = checkWinner(nextBoard);
    if (result) {
      setBoard(nextBoard);
      endGame(result);
      return;
    }

    setBoard(nextBoard);
    setIsPlayerTurn(true);
    setStatusText('Your Turn (X)');
    setIsThinking(false);
  }

  function handleCellClick(index) {
    if (isGameOver || !isPlayerTurn || board[index] !== null) return;

    const nextBoard = [...board];
    nextBoard[index] = 'X';
    setBoard(nextBoard);

    const result = checkWinner(nextBoard);
    if (result) {
      endGame(result);
      return;
    }

    setIsPlayerTurn(false);
    setStatusText('Computer Thinking...');
    setIsThinking(true);

    aiTimeoutRef.current = setTimeout(() => {
      makeAIMove(nextBoard);
    }, 420);
  }

  function startNewRound(nextRoundValue) {
    if (aiTimeoutRef.current) {
      clearTimeout(aiTimeoutRef.current);
      aiTimeoutRef.current = null;
    }
    setBoard(EMPTY_BOARD());
    setIsPlayerTurn(true);
    setIsGameOver(false);
    setWinningLine(null);
    setRound((prev) => (nextRoundValue !== undefined ? nextRoundValue : prev + 1));
    setStatusText('Your Turn (X)');
    setIsThinking(false);
  }

  function resetAllScores() {
    setScores({ player: 0, draws: 0, computer: 0 });
    startNewRound(1);
  }

  const cellBaseClass = [
    'aspect-square w-full rounded-lg border',
    'flex items-center justify-center text-white transition-all duration-150',
    'hover:border-white/50 hover:bg-zinc-900 focus:outline-none focus:border-white',
    'disabled:cursor-default',
  ].join(' ');

  return (
    <div
      aria-hidden={!isActive}
      className={`absolute inset-0 z-20 flex items-center justify-center px-4 pt-16 pb-6${isActive ? ' ttt-active' : ''}`}
      id="tttContainer"
      ref={containerRef}
    >
      <div className="w-full max-w-[440px] bg-black/85 backdrop-blur-xl border border-white/20 rounded-xl p-5 sm:p-6 shadow-[0_0_60px_rgba(255,255,255,0.08)] space-font">
        {/* Game Header */}
        <div className="mb-4 flex items-end justify-between border-b border-white/15 pb-3">
          <div>
            <p className="space-font text-[11px] tracking-[0.14em] uppercase text-zinc-400 mb-0.5">01 // INTERACTIVE</p>
            <h2 className="syne-font text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">Tic-Tac-Toe</h2>
          </div>
          <span className="space-font text-[11px] font-semibold tracking-wider uppercase text-zinc-300 px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/15">VS AI</span>
        </div>

        {/* Live Scoreboard */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className="bg-zinc-950/90 border border-white/15 rounded-lg p-2.5 text-center">
            <p className="space-font text-[10px] tracking-[0.1em] uppercase text-zinc-400 mb-0.5">PLAYER (X)</p>
            <p className="syne-font text-xl font-extrabold text-white" id="score-player">{scores.player}</p>
          </div>
          <div className="bg-zinc-950/90 border border-white/15 rounded-lg p-2.5 text-center">
            <p className="space-font text-[10px] tracking-[0.1em] uppercase text-zinc-400 mb-0.5">DRAWS</p>
            <p className="syne-font text-xl font-extrabold text-zinc-400" id="score-draws">{scores.draws}</p>
          </div>
          <div className="bg-zinc-950/90 border border-white/15 rounded-lg p-2.5 text-center">
            <p className="space-font text-[10px] tracking-[0.1em] uppercase text-zinc-400 mb-0.5">COMPUTER (O)</p>
            <p className="syne-font text-xl font-extrabold text-white" id="score-computer">{scores.computer}</p>
          </div>
        </div>

        {/* Turn Indicator / Status Banner */}
        <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-zinc-950/90 border border-white/15 mb-4" id="status-banner">
          <div className="flex items-center gap-2.5">
            <span
              className={isThinking ? 'w-2 h-2 rounded-full bg-zinc-400 animate-pulse' : 'w-2 h-2 rounded-full bg-white'}
              id="status-dot"
            />
            <span className="space-font text-xs sm:text-sm font-medium text-white" id="status-text">{statusText}</span>
          </div>
          <span className="space-font text-[11px] tracking-wider uppercase text-zinc-400" id="round-indicator">
            {`ROUND ${String(round).padStart(2, '0')}`}
          </span>
        </div>

        {/* 3x3 Grid */}
        <div
          aria-label="Tic-Tac-Toe Board"
          className="grid grid-cols-3 gap-2 aspect-square w-full max-w-[290px] mx-auto mb-4"
          id="board"
          role="grid"
        >
          {board.map((mark, index) => {
            const isWinning = winningLine ? winningLine.includes(index) : false;
            const isDimmed = Boolean(winningLine) && !isWinning;
            const hasMark = mark !== null;
            const cellStateClass = isWinning
              ? 'bg-white border-white text-black'
              : 'bg-zinc-950/90 border-white/15';
            return (
              <button
                aria-label={`Cell ${index + 1}`}
                className={`${cellBaseClass} ${cellStateClass}${isDimmed ? ' opacity-35' : ''}`}
                data-index={index}
                disabled={hasMark || isGameOver || !isPlayerTurn}
                key={index}
                onClick={() => handleCellClick(index)}
                type="button"
              >
                {mark === 'X' ? <MarkX /> : mark === 'O' ? <MarkO /> : null}
              </button>
            );
          })}
        </div>

        {/* Game Controls */}
        <div className="flex items-center gap-2.5 mb-3">
          <button
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white text-black space-font text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors duration-200 active:scale-95"
            id="btn-regame"
            onClick={() => startNewRound()}
            type="button"
          >
            <span className="material-symbols-outlined text-[16px]" data-icon="refresh">refresh</span>
            <span>Regame</span>
          </button>
          <button
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-transparent border border-white/25 text-zinc-300 space-font text-xs sm:text-sm font-medium hover:text-white hover:border-white transition-colors duration-200 active:scale-95"
            id="btn-reset-scores"
            onClick={resetAllScores}
            type="button"
          >
            <span>Reset Scores</span>
          </button>
        </div>

        {/* Back to Portfolio Button */}
        <button
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/30 bg-black/60 text-white space-font text-xs sm:text-sm font-medium hover:bg-white/10 hover:border-white transition-all duration-200 active:scale-95"
          id="btn-back-portfolio"
          onClick={onBack}
          type="button"
        >
          <span className="material-symbols-outlined text-[16px]" data-icon="arrow_back">arrow_back</span>
          <span>Let's Go Back to Portfolio</span>
        </button>
      </div>
    </div>
  );
}
