import { createContext, useContext } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { Athlete } from '../features/athletes/models/athlete';
import type { Exercise } from '../features/exercises/models/exercise';

interface TrainingContextValue {
  athletes: Athlete[];
  setAthletes: Dispatch<SetStateAction<Athlete[]>>;
  exercises: Exercise[];
  setExercises: Dispatch<SetStateAction<Exercise[]>>;
}

export const TrainingContext = createContext<TrainingContextValue | undefined>(undefined);

export const useTrainingContext = () => {
  const context = useContext(TrainingContext);

  if (context === undefined) {
    throw new Error('useTrainingContext must be used within a TrainingProvider.');
  }

  return context;
};
