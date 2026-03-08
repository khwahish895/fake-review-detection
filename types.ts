
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface PredictionResult {
  isFake: boolean;
  confidence: number;
  explanation: string;
  keywords: string[];
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productName: string;
  reviewText: string;
  prediction?: PredictionResult;
  status: 'pending' | 'flagged' | 'cleared';
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  reviews: Review[];
}
