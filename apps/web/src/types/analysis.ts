// src/types/analysis.ts

export interface Coordinates {
  x: number;
  y: number;
}

export interface TechnicalAdvice {
  force: string;
  spin: string;
}

export interface ShotCoordinates {
  cue_ball: Coordinates;
  target_ball: Coordinates;
  aim_point: Coordinates; // Điểm ngắm trên băng
  pocket: Coordinates;    // Lỗ mục tiêu
}

export interface AnalysisData {
  shot_type: string;
  confidence: number;
  instructions: string;
  technical_advice: TechnicalAdvice;
  coordinates: ShotCoordinates;
}

export interface ApiResponse {
  success: boolean;
  data: AnalysisData;
}