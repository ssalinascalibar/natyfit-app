import { useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import TrainingDayCard from './TrainingDayCard';
import './TrainingPlanDetail.css';

const TrainingPlanDetail = () => {
  const { planId } = useParams();
  const [selectedDayId, setSelectedDayId] = useState<string | undefined>();
  const { athletes, trainingPlans, exercises } = useTrainingContext();
  const athlete = athletes[0];
  const plan = athlete?.isActive
    ? trainingPlans.find(plan => plan.id === planId && plan.athleteId === athlete.id)
    : undefined;

  if (plan?.status !== 'active') {
    let message = 'No se encontró una planificación asociada a tu cuenta con ese identificador.';

    if (!athlete) {
      message = 'No se encontró al deportista.';
    } else if (!athlete.isActive) {
      message = 'Tu cuenta no está habilitada para consultar entrenamientos.';
    } else if (plan) {
      message = 'Esta planificación no está activa.';
    }

    return (
      <section className="training-plan-detail">
        <Link to="/" className="training-plan-detail-back">
          ← Volver a mi entrenamiento
        </Link>
        <p>{message}</p>
      </section>
    );
  }

  const dayIndex = plan.days.findIndex(day => day.id === selectedDayId);
  const selectedDayIndex = dayIndex === -1 ? 0 : dayIndex;
  const selectedDay = plan.days[selectedDayIndex];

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
      {plan.days.length > 1 && (
        <nav
          className="training-plan-detail-day-selector"
          aria-label="Seleccionar día de entrenamiento"
        >
          {plan.days.map((day, index) => (
            <button
              key={day.id}
              type="button"
              className="training-plan-detail-day-button"
              aria-pressed={index === selectedDayIndex}
              onClick={() => setSelectedDayId(day.id)}
            >
              Día {index + 1}: {day.name}
            </button>
          ))}
        </nav>
      )}
      {selectedDay ? (
        <Row className="g-3 justify-content-center">
          <Col xs={12} lg={8} xl={6}>
            <TrainingDayCard
              day={selectedDay}
              dayNumber={selectedDayIndex + 1}
              exercises={exercises}
            />
          </Col>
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
