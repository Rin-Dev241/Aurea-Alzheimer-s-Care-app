import { useState, useEffect } from 'react';
import { RotateCcw, Trophy, Grid3X3, Brain, ArrowLeft, Eraser } from 'lucide-react';

interface BrainGamesProps {
  onGameComplete: () => void;
}

// --- Memory Game Component ---
function MemoryGame({ onComplete, onExit }: { onComplete: () => void, onExit: () => void }) {
  interface Card {
    id: number;
    value: string;
    isFlipped: boolean;
    isMatched: boolean;
  }

  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  const emojis = ['🌸', '🌻', '🌺', '🌷', '🌹', '🌼'];

  const initializeGame = () => {
    const gameEmojis = emojis.slice(0, 6);
    const cardPairs = [...gameEmojis, ...gameEmojis];
    const shuffled = cardPairs
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
    setFlippedCards([]);
    setMatches(0);
    setGameCompleted(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (matches === 6 && !gameCompleted) {
      setGameCompleted(true);
      onComplete();
    }
  }, [matches, gameCompleted, onComplete]);

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2 || cards[cardId].isMatched || flippedCards.includes(cardId)) {
      return;
    }

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    const newCards = cards.map(card =>
      card.id === cardId ? { ...card, isFlipped: true } : card
    );
    setCards(newCards);

    if (newFlippedCards.length === 2) {
      const [firstId, secondId] = newFlippedCards;

      if (cards[firstId].value === cards[secondId].value) {
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map(card =>
              card.id === firstId || card.id === secondId
                ? { ...card, isMatched: true }
                : card
            )
          );
          setMatches(matches + 1);
          setFlippedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map(card =>
              card.id === firstId || card.id === secondId
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
        <div className="flex items-center justify-between mb-4">
           <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
             <ArrowLeft className="w-6 h-6" />
           </button>
           <h2 className="text-gray-800 font-bold text-xl">Memory Match</h2>
           <div className="w-10"></div> {/* Spacer */}
        </div>

        <div className="flex items-center justify-between gap-4 mb-6 bg-gray-50 p-4 rounded-xl">
           <div>
            <p className="text-gray-500 text-sm">Matches</p>
            <p className="text-teal-700 font-bold text-2xl">{matches} / 6</p>
           </div>
           <button
             onClick={initializeGame}
             className="p-3 bg-teal-100 text-teal-700 rounded-full hover:bg-teal-200 transition-colors"
           >
             <RotateCcw className="w-6 h-6" />
           </button>
        </div>

        {gameCompleted && (
          <div className="bg-green-100 text-green-800 p-6 rounded-2xl mb-6 text-center shadow-inner border border-green-200 animate-in fade-in zoom-in">
            <Trophy className="w-12 h-12 mx-auto mb-2 text-green-600" />
            <h3 className="font-bold text-lg">Excellent Work!</h3>
            <p className="text-sm">You found all the pairs.</p>
          </div>
        )}

        {/* Game Grid */}
        <div className="grid grid-cols-3 gap-3">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={card.isMatched}
              className={`aspect-square rounded-xl flex items-center justify-center text-4xl transition-all border-2 shadow-sm ${
                card.isFlipped || card.isMatched
                  ? card.isMatched
                    ? 'bg-teal-500 border-teal-600 text-white'
                    : 'bg-cyan-400 border-cyan-500 text-white'
                  : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
              }`}
            >
              {(card.isFlipped || card.isMatched) ? card.value : '?'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Sudoku Game Component (4x4) ---
function SudokuGame({ onComplete, onExit }: { onComplete: () => void, onExit: () => void }) {
  // 0 represents empty cell
  const solution = [
    [1, 2, 3, 4],
    [3, 4, 1, 2],
    [2, 1, 4, 3],
    [4, 3, 2, 1]
  ];

  const initialBoard = [
    [1, 0, 0, 4],
    [0, 0, 1, 0],
    [0, 1, 0, 0],
    [4, 0, 2, 1]
  ];

  const [board, setBoard] = useState<number[][]>(initialBoard.map(row => [...row]));
  const [selectedCell, setSelectedCell] = useState<{r: number, c: number} | null>(null);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const handleCellClick = (r: number, c: number) => {
    // Only allow selecting empty initial cells
    if (initialBoard[r][c] === 0) {
      setSelectedCell({ r, c });
    }
  };

  const handleNumberInput = (num: number) => {
    if (!selectedCell) return;
    
    const { r, c } = selectedCell;
    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = num;
    setBoard(newBoard);

    // Check completion
    checkCompletion(newBoard);
  };

  const checkCompletion = (currentBoard: number[][]) => {
    let isFull = true;
    let isCorrect = true;

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (currentBoard[r][c] === 0) {
          isFull = false;
        } else if (currentBoard[r][c] !== solution[r][c]) {
          isCorrect = false;
        }
      }
    }

    if (isFull) {
      if (isCorrect) {
        setGameCompleted(true);
        onComplete();
      } else {
        // Simple feedback for incorrect
        setMistakes(m => m + 1);
      }
    }
  };

  const handleReset = () => {
    setBoard(initialBoard.map(row => [...row]));
    setGameCompleted(false);
    setSelectedCell(null);
    setMistakes(0);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
        <div className="flex items-center justify-between mb-4">
           <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
             <ArrowLeft className="w-6 h-6" />
           </button>
           <h2 className="text-gray-800 font-bold text-xl">Mini Sudoku</h2>
           <button onClick={handleReset} className="p-2 text-teal-600 hover:bg-teal-50 rounded-full">
             <RotateCcw className="w-6 h-6" />
           </button>
        </div>

        {gameCompleted && (
          <div className="bg-green-100 text-green-800 p-6 rounded-2xl mb-6 text-center shadow-inner border border-green-200 animate-in fade-in zoom-in">
            <Trophy className="w-12 h-12 mx-auto mb-2 text-green-600" />
            <h3 className="font-bold text-lg">Puzzle Solved!</h3>
            <p className="text-sm">Great logic skills.</p>
          </div>
        )}

        {/* Grid */}
        <div className="flex justify-center mb-6">
          <div className="grid grid-cols-4 gap-1 bg-gray-800 p-2 rounded-lg shadow-lg">
            {board.map((row, rowIndex) => (
              row.map((cell, colIndex) => {
                const isInitial = initialBoard[rowIndex][colIndex] !== 0;
                const isSelected = selectedCell?.r === rowIndex && selectedCell?.c === colIndex;
                // Add thicker borders for 2x2 blocks
                const borderRight = (colIndex + 1) % 2 === 0 && colIndex !== 3 ? 'border-r-2 border-gray-400' : '';
                const borderBottom = (rowIndex + 1) % 2 === 0 && rowIndex !== 3 ? 'border-b-2 border-gray-400' : '';

                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    className={`
                      w-14 h-14 flex items-center justify-center text-2xl font-bold cursor-pointer transition-colors rounded-sm
                      ${isInitial ? 'bg-gray-200 text-gray-900 cursor-default' : 'bg-white text-teal-700'}
                      ${isSelected ? 'ring-4 ring-teal-400 z-10' : ''}
                      ${borderRight} ${borderBottom}
                    `}
                  >
                    {cell !== 0 ? cell : ''}
                  </div>
                );
              })
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto">
          {[1, 2, 3, 4].map(num => (
            <button
              key={num}
              onClick={() => handleNumberInput(num)}
              className="bg-teal-600 text-white w-14 h-14 rounded-full text-2xl font-bold shadow-md hover:bg-teal-700 active:scale-95 transition-all flex items-center justify-center"
            >
              {num}
            </button>
          ))}
        </div>
        
        <div className="text-center mt-6">
          <button 
             onClick={() => selectedCell && handleNumberInput(0)}
             className="text-gray-500 flex items-center justify-center gap-2 mx-auto hover:text-red-500 transition-colors"
          >
            <Eraser className="w-5 h-5" />
            <span>Clear Cell</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function BrainGames({ onGameComplete }: BrainGamesProps) {
  const [activeGame, setActiveGame] = useState<'menu' | 'memory' | 'sudoku'>('menu');

  if (activeGame === 'memory') {
    return <MemoryGame onComplete={onGameComplete} onExit={() => setActiveGame('menu')} />;
  }

  if (activeGame === 'sudoku') {
    return <SudokuGame onComplete={onGameComplete} onExit={() => setActiveGame('menu')} />;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 text-center">
        <h2 className="text-gray-800 mb-2 font-bold text-2xl">Brain Gym</h2>
        <p className="text-gray-600 text-lg">Select an activity to train your mind</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button
          onClick={() => setActiveGame('memory')}
          className="bg-gradient-to-br from-teal-500 to-teal-700 text-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-left relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 transition-transform">
            <Brain className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
              <Grid3X3 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Memory Match</h3>
            <p className="text-teal-100">Exercise your short-term memory by matching pairs.</p>
          </div>
        </button>

        <button
          onClick={() => setActiveGame('sudoku')}
          className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-left relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 transition-transform">
            <Grid3X3 className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
              <Grid3X3 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Mini Sudoku</h3>
            <p className="text-cyan-100">Stimulate logic and problem-solving with numbers.</p>
          </div>
        </button>
      </div>
    </div>
  );
}