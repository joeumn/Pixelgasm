export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'creator' | 'admin';
  pixelBalance: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Stream {
  id: string;
  userId: string;
  title: string;
  description?: string;
  isLive: boolean;
  viewerCount: number;
  pixelGoal?: number;
  pixelsReceived: number;
  startedAt?: Date;
  endedAt?: Date;
}

export interface PixelTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'purchase' | 'tip' | 'gift' | 'private-show' | 'subscription';
  status: 'pending' | 'completed' | 'failed';
  recipientId?: string;
  streamId?: string;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  streamId: string;
  userId: string;
  content: string;
  type: 'message' | 'pixel-tip' | 'system';
  pixelAmount?: number;
  createdAt: Date;
}

export interface ApiError extends Error {
  statusCode: number;
  errors?: string[];
}

export interface PixelPackage {
  id: string;
  name: string;
  amount: number;
  price: number;
  bonusAmount?: number;
  description?: string;
}
