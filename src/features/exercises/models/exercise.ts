export interface Exercise {
  id: string;
  name: string;
  description?: string;
  instructions?: string;
  muscleGroup?: string;
  videoUrl?: string;
  isActive: boolean;
}
