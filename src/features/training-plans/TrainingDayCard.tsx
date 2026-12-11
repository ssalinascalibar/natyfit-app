import { Card } from 'react-bootstrap';
import type { TrainingDay } from '../../shared/models/training-day';
import { formatDuration } from '../../shared/utils/formatDuration';
import type { Exercise } from '../exercises/models/exercise';
import TrainingExerciseCard from './TrainingExerciseCard';
import './TrainingDayCard.css';

interface TrainingDayCardProps {
  day: TrainingDay;
  dayNumber: number;
  exercises: Exercise[];
}

const TrainingDayCard = ({
  day,
  dayNumber,
  exercises,
}: TrainingDayCardProps) => {
  const exerciseCount = day.blocks.reduce(
    (total, block) => total + block.exercises.length,
    0,
  );

  return (
    <Card as="article" className="training-plan-detail-day">
      <Card.Body className="training-plan-detail-day-body">
        <p className="training-plan-detail-day-number">Día {dayNumber}</p>
        <Card.Title as="h3" className="training-plan-detail-day-name">
          {day.name}
        </Card.Title>
        <p className="training-plan-detail-day-count">
          {day.blocks.length} {day.blocks.length === 1 ? 'bloque' : 'bloques'}
          {' · '}
          {exerciseCount} {exerciseCount === 1 ? 'ejercicio' : 'ejercicios'}
        </p>
        {day.blocks.length > 0 ? (
          day.blocks.map(block => (
            <section key={block.id} className="training-plan-detail-block">
              <h4 className="training-plan-detail-block-name">{block.name}</h4>
              {block.instructions?.trim() && (
                <p className="training-plan-detail-block-description">
                  {block.instructions}
                </p>
              )}
              {block.rounds !== undefined && block.rounds !== null && (
                <p className="training-plan-detail-block-description">
                  {block.rounds} {block.rounds === 1 ? 'ronda' : 'rondas'}
                </p>
              )}
              {block.durationSeconds !== undefined && block.durationSeconds !== null && (
                <p className="training-plan-detail-block-description">
                  Duración: {formatDuration(block.durationSeconds)}
                </p>
              )}
              {block.exercises.length > 0 ? (
                <ul className="training-plan-detail-exercises">
                  {block.exercises.map(exercise => {
                    const exerciseDetails = exercises.find(
                      libraryExercise => libraryExercise.id === exercise.exerciseId,
                    );

                    return (
                      <TrainingExerciseCard
                        key={exercise.id}
                        exercise={exercise}
                        exerciseDetails={exerciseDetails}
                      />
                    );
                  })}
                </ul>
              ) : (
                <p className="training-plan-detail-empty">
                  Este bloque aún no tiene ejercicios.
                </p>
              )}
            </section>
          ))
        ) : (
          <p className="training-plan-detail-empty">
            Este día aún no tiene bloques.
          </p>
        )}
      </Card.Body>
    </Card>
  );
};

export default TrainingDayCard;
