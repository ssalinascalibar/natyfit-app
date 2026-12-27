import { useState } from 'react';
import type { ReactNode } from 'react';
import athletesData from '../data/athletes.json';
import exercisesData from '../data/exercises.json';
import membershipsData from '../data/memberships.json';
import templatesData from '../data/templates.json';
import trainingPlansData from '../data/training-plans.json';
import type { Athlete } from '../features/athletes/models/athlete';
import type { Exercise } from '../features/exercises/models/exercise';
import type { Membership } from '../features/memberships/models/membership';
import type { TrainingPlan } from '../features/training-plans/models/training-plan';
import type { TrainingTemplate } from '../features/training-templates/models/training-template';
import { TrainingContext } from './TrainingContext';

interface TrainingProviderProps {
  children: ReactNode;
}

const TrainingProvider = ({ children }: TrainingProviderProps) => {
  const [athletes, setAthletes] = useState<Athlete[]>(athletesData);
  const [exercises, setExercises] = useState<Exercise[]>(exercisesData);
  const [trainingPlans, setTrainingPlans] = useState<TrainingPlan[]>(trainingPlansData as TrainingPlan[]);
  const [trainingTemplates, setTrainingTemplates] = useState<TrainingTemplate[]>(templatesData);
  const [memberships, setMemberships] = useState<Membership[]>(membershipsData as Membership[]);

  return (
    <TrainingContext.Provider value={{
      athletes,
      setAthletes,
      exercises,
      setExercises,
      trainingPlans,
      setTrainingPlans,
      trainingTemplates,
      setTrainingTemplates,
      memberships,
      setMemberships,
    }}>
      {children}
    </TrainingContext.Provider>
  );
};

export default TrainingProvider;
