export interface TrainingExercise {
  exerciseId: string;
  sets: number;
  reps: number;
  weight: number | null;
  restSeconds: number;
}
