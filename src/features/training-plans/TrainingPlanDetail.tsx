import { Card, Col, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import exercisesData from '../../data/exercises.json';
import trainingPlansData from '../../data/training-plans.json';
import type { Exercise } from '../exercises/models/exercise';
import type { TrainingPlan } from './models/training-plan';
import './TrainingPlanDetail.css';

const TrainingPlanDetail = () => {
  const { planId } = useParams();
  const exercises: Exercise[] = exercisesData;
  const trainingPlans = trainingPlansData as TrainingPlan[];
  const plan = trainingPlans.find(plan => plan.id === planId);

  if (!plan) {
    return (
      <section className="training-plan-detail">
        <Link to="/" className="training-plan-detail-back">
          ← Volver a mi entrenamiento
        </Link>
        <p>No se encontró la planificación</p>
      </section>
    );
  }

  return (
    <section className="training-plan-detail">
      <Link to="/" className="training-plan-detail-back">
        ← Volver a mi entrenamiento
      </Link>
      <h1 className="training-plan-detail-title">{plan.name}</h1>
      <p className="training-plan-detail-description">
        {plan.description}
      </p>
      <h2 className="training-plan-detail-days-title">Días de entrenamiento</h2>
      {plan.days.length > 0 ? (
        <Row xs={1} md={2} className="g-3">
          {plan.days.map((day, index) => {
            const exerciseCount = day.blocks.reduce(
              (total, block) => total + block.exercises.length,
              0,
            );

            return (
              <Col key={day.id}>
                <Card as="article" className="training-plan-detail-day">
                  <Card.Body className="training-plan-detail-day-body">
                    <p className="training-plan-detail-day-number">Día {index + 1}</p>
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
                              Duración: {block.durationSeconds} {block.durationSeconds === 1 ? 'segundo' : 'segundos'}
                            </p>
                          )}
                          {block.exercises.length > 0 ? (
                            <ul className="training-plan-detail-exercises">
                              {block.exercises.map(exercise => {
                                const exerciseDetails = exercises.find(
                                  libraryExercise => libraryExercise.id === exercise.exerciseId,
                                );

                                return (
                                  <li key={exercise.id} className="training-plan-detail-exercise">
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
                                          <dd>{exercise.durationSeconds} segundos</dd>
                                        </Col>
                                      )}
                                      {exercise.restSeconds !== undefined && exercise.restSeconds !== null && (
                                        <Col>
                                          <dt>Descanso</dt>
                                          <dd>{exercise.restSeconds} segundos</dd>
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
              </Col>
            );
          })}
        </Row>
      ) : (
        <p className="training-plan-detail-empty">
          Esta planificación aún no tiene días de entrenamiento.
        </p>
      )}
    </section>
  );
};

export default TrainingPlanDetail;
