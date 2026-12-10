export interface TrainingExercise {
  id: string;
  exerciseId: string;
  sets?: number;
  reps?: number;
  weight?: number | null;
  durationSeconds?: number;
  restSeconds?: number;
  notes?: string;
}
