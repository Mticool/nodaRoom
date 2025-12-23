// API related types

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ComfyDeployRequest {
  workflow_id: string;
  inputs: Record<string, any>;
}

export interface ComfyDeployResponse {
  run_id: string;
  status: string;
  outputs?: {
    images?: string[];
  };
}

export interface GenerationRequest {
  prompt: string;
  negative_prompt?: string;
  width?: number;
  height?: number;
  num_inference_steps?: number;
  guidance_scale?: number;
  seed?: number;
}

export interface GenerationResponse {
  id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  image_url?: string;
  created_at: string;
}
