import type { TrainingExercise } from './training-exercise';

export interface TrainingBlock {
  id: string;
  name: string;
  instructions?: string;
  rounds?: number;
  durationSeconds?: number;
  exercises: TrainingExercise[];
}
