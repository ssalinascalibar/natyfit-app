import { Col, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import exercisesData from '../../data/exercises.json';
import trainingPlansData from '../../data/training-plans.json';
import type { Exercise } from '../exercises/models/exercise';
import type { TrainingPlan } from './models/training-plan';
import TrainingDayCard from './TrainingDayCard';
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
        <Row xs={1} lg={2} className="g-3">
          {plan.days.map((day, index) => (
            <Col key={day.id}>
              <TrainingDayCard
                day={day}
                dayNumber={index + 1}
                exercises={exercises}
              />
            </Col>
          ))}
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
