

// //new -------------------------------------------------------------


import React, { useState } from 'react';
import './App.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const calculateWinner = (squares) => {
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { player: squares[a], combo: [a, b, c] };
      }
    }
    return null;
  };

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner.player);
      setWinningLine(gameWinner.combo);
      setShowModal(true);
    } else if (newBoard.every(square => square)) {
      setWinner('Draw');
      setShowModal(true);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine([]);
    setShowModal(false);
  };

  const renderSquare = (i) => (
    <button className={`square ${winningLine.includes(i) ? 'highlight' : ''}`} onClick={() => handleClick(i)}>
      {board[i]}
    </button>
  );

  const getLineClass = () => {
    const map = {
      '0,1,2': 'row-1',
      '3,4,5': 'row-2',
      '6,7,8': 'row-3',
      '0,3,6': 'col-1',
      '1,4,7': 'col-2',
      '2,5,8': 'col-3',
      '0,4,8': 'diag-1',
      '2,4,6': 'diag-2'
    };
    return map[winningLine.join(',')];
  };

  return (
    <div className="game">
      <h1 className="title">Tic-Tac-Toe</h1>
      <div className="status">
        {!showModal && (winner ? (
          winner === 'Draw' ? 'It\'s a Draw!' : `Winner: ${winner}`
        ) : (
          `Next player: ${isXNext ? 'X' : 'O'}`
        ))}
      </div>

      <div className="board">
        {Array(9).fill(null).map((_, i) => renderSquare(i))}
        {winner && winner !== 'Draw' && (
          <div className={`winning-line ${getLineClass()}`}></div>
        )}
      </div>

      <button className="reset-btn" onClick={resetGame}>Reset Game</button>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{winner === 'Draw' ? 'It\'s a Draw!' : `Winner is ${winner}!`}</h2>
            <button className="play-again-btn" onClick={resetGame}>Play Again!</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;


