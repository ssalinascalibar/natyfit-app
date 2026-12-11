import { Col, Row } from 'react-bootstrap';
import type { TrainingExercise } from '../../shared/models/training-exercise';
import { formatDuration } from '../../shared/utils/formatDuration';
import type { Exercise } from '../exercises/models/exercise';
import './TrainingExerciseCard.css';

interface TrainingExerciseCardProps {
  exercise: TrainingExercise;
  exerciseDetails?: Exercise;
}

const TrainingExerciseCard = ({
  exercise,
  exerciseDetails,
}: TrainingExerciseCardProps) => (
  <li className="training-plan-detail-exercise">
    <h5 className="training-plan-detail-exercise-name">
      {exerciseDetails?.name ?? 'Ejercicio no disponible'}
    </h5>
    {exerciseDetails?.muscleGroup?.trim() && (
      <p className="training-plan-detail-exercise-muscle-group">
        Grupo muscular: {exerciseDetails.muscleGroup}
      </p>
    )}
    <figure className="training-plan-detail-exercise-video">
      <svg
        className="training-plan-detail-exercise-video-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
      <figcaption className="training-plan-detail-exercise-video-caption">
        Video explicativo
        <span className="training-plan-detail-exercise-video-status">
          Próximamente
        </span>
      </figcaption>
    </figure>
    <Row as="dl" xs={2} xl={4} className="g-2 training-plan-detail-exercise-data">
      {exercise.sets !== undefined && exercise.sets !== null && (
        <Col>
          <dt>Series</dt>
          <dd>{exercise.sets}</dd>
        </Col>
      )}
      {exercise.reps !== undefined && exercise.reps !== null && (
        <Col>
          <dt>Repeticiones</dt>
          <dd>{exercise.reps}</dd>
        </Col>
      )}
      {exercise.weight !== undefined && exercise.weight !== null && (
        <Col>
          <dt>Peso</dt>
          <dd>{exercise.weight} kg</dd>
        </Col>
      )}
      {exercise.durationSeconds !== undefined && exercise.durationSeconds !== null && (
        <Col>
          <dt>Duración</dt>
          <dd>{formatDuration(exercise.durationSeconds)}</dd>
        </Col>
      )}
      {exercise.restSeconds !== undefined && exercise.restSeconds !== null && (
        <Col>
          <dt>Descanso</dt>
          <dd>{formatDuration(exercise.restSeconds)}</dd>
        </Col>
      )}
    </Row>
    {exerciseDetails?.description?.trim() && (
      <section className="training-plan-detail-exercise-section">
        <h6 className="training-plan-detail-exercise-section-title">
          Descripción
        </h6>
        <p className="training-plan-detail-exercise-section-text">
          {exerciseDetails.description}
        </p>
      </section>
    )}
    {exerciseDetails?.instructions?.trim() && (
      <section className="training-plan-detail-exercise-section">
        <h6 className="training-plan-detail-exercise-section-title">
          Instrucciones de ejecución
        </h6>
        <p className="training-plan-detail-exercise-section-text">
          {exerciseDetails.instructions}
        </p>
      </section>
    )}
    {exercise.notes?.trim() && (
      <section className="training-plan-detail-exercise-section">
        <h6 className="training-plan-detail-exercise-section-title">
          Indicaciones de tu entrenadora
        </h6>
        <p className="training-plan-detail-exercise-section-text">
          {exercise.notes}
        </p>
      </section>
    )}
  </li>
);

export default TrainingExerciseCard;
