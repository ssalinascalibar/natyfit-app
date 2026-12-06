import type { TrainingDay } from '../../../shared/models/training-day';

export type TrainingPlanStatus =
  | 'draft'
  | 'active'
  | 'paused'
  | 'completed';

export interface TrainingPlan {
  id: string;
  trainerId: string;
  athleteId: string;
  name: string;
  description: string;
  status: TrainingPlanStatus;
  days: TrainingDay[];
  createdAt: string;
  updatedAt: string;
}
