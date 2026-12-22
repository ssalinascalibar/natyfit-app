import { useState } from 'react';
import type { ReactNode } from 'react';
import athletesData from '../data/athletes.json';
import type { Athlete } from '../features/athletes/models/athlete';
import { TrainingContext } from './TrainingContext';

interface TrainingProviderProps {
  children: ReactNode;
}

const TrainingProvider = ({ children }: TrainingProviderProps) => {
  const [athletes, setAthletes] = useState<Athlete[]>(athletesData);

  return (
    <TrainingContext.Provider value={{ athletes, setAthletes }}>
      {children}
    </TrainingContext.Provider>
  );
};

export default TrainingProvider;
