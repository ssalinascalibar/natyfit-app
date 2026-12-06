import type { TrainingExercise } from './training-exercise';

export interface TrainingDay {
  id: string;
  name: string;
  exercises: TrainingExercise[];
}
