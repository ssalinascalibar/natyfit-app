import type { TrainingDay } from '../../../shared/models/training-day';

export interface TrainingTemplate {
  id: string;
  trainerId: string;
  name: string;
  description: string;
  days: TrainingDay[];
}
