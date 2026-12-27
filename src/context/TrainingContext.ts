import { createContext, useContext } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { Athlete } from '../features/athletes/models/athlete';
import type { Exercise } from '../features/exercises/models/exercise';
import type { Membership } from '../features/memberships/models/membership';
import type { TrainingPlan } from '../features/training-plans/models/training-plan';
import type { TrainingTemplate } from '../features/training-templates/models/training-template';

interface TrainingContextValue {
  athletes: Athlete[];
  setAthletes: Dispatch<SetStateAction<Athlete[]>>;
  exercises: Exercise[];
  setExercises: Dispatch<SetStateAction<Exercise[]>>;
  trainingPlans: TrainingPlan[];
  setTrainingPlans: Dispatch<SetStateAction<TrainingPlan[]>>;
  trainingTemplates: TrainingTemplate[];
  setTrainingTemplates: Dispatch<SetStateAction<TrainingTemplate[]>>;
  memberships: Membership[];
  setMemberships: Dispatch<SetStateAction<Membership[]>>;
}

export const TrainingContext = createContext<TrainingContextValue | undefined>(undefined);

export const useTrainingContext = () => {
  const context = useContext(TrainingContext);

  if (context === undefined) {
    throw new Error('useTrainingContext must be used within a TrainingProvider.');
  }

  return context;
};
