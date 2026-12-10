import type { TrainingBlock } from './training-block';

export interface TrainingDay {
  id: string;
  name: string;
  blocks: TrainingBlock[];
}
