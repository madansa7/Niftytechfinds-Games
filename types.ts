
export type GameId = 
  | 'snake' | 'memory' | 'trivia' | 'hangman' | 'tictactoe' 
  | 'clicker' | 'minesweeper' | 'simon' | 'rps' | '2048'
  | 'breakout' | 'pong' | 'flappy' | 'sudoku' | 'wordle'
  | 'flood' | 'tower' | 'platformer' | 'typing' | 'connect4'
  | 'invaders' | 'maze' | 'whack' | 'reaction' | 'jump' | 'hex';

export interface GameMetadata {
  id: GameId;
  title: string;
  description: string;
  icon: string;
  category: 'Classic' | 'AI-Powered' | 'Puzzle' | 'Action';
  color: string;
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  answer: number;
}