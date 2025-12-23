// Base types for the application

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
}

export interface ImageGeneration {
  id: string;
  userId: string;
  prompt: string;
  imageUrl?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
}

export interface GenerationParams {
  prompt: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  steps?: number;
  guidanceScale?: number;
  seed?: number;
}
