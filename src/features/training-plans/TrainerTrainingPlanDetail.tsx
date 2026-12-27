import { Link, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import TrainingDayCard from './TrainingDayCard';
import { statusLabels } from './trainingPlanStatus';
import './TrainerTrainingPlanDetail.css';

const TrainerTrainingPlanDetail = () => {
  const { planId } = useParams();
  const { trainingPlans, athletes, exercises } = useTrainingContext();
  const plan = trainingPlans.find(plan => plan.id === planId);
  const athlete = plan && athletes.find(athlete => athlete.id === plan.athleteId);
  const athleteName = athlete ? `${athlete.firstName} ${athlete.lastName}` : 'Deportista no encontrado';

  return (
    <section className="trainer-training-plan-detail" aria-labelledby="trainer-plan-title">
      <header>
        <Link to="/trainer/training-plans" className="trainer-training-plan-back">
          Volver a planificaciones
        </Link>
        <h1 id="trainer-plan-title" className="trainer-training-plan-title">
          {plan?.name ?? 'Planificación no encontrada'}
        </h1>
        {plan && (
          <>
            {plan.description.trim() && (
              <p className="trainer-training-plan-description">{plan.description}</p>
            )}
            <dl className="trainer-training-plan-data">
              <dt>Deportista</dt>
              <dd>{athleteName}</dd>
              <dt>Estado</dt>
              <dd>{statusLabels[plan.status]}</dd>
              <dt>Fecha de creación</dt>
              <dd><time dateTime={plan.createdAt}>{plan.createdAt}</time></dd>
              <dt>Última actualización</dt>
              <dd><time dateTime={plan.updatedAt}>{plan.updatedAt}</time></dd>
            </dl>
          </>
        )}
      </header>
      {plan && (
        <section aria-labelledby="trainer-plan-days-title">
          <h2 id="trainer-plan-days-title" className="trainer-training-plan-days-title">
            Días de entrenamiento
          </h2>
          {plan.days.length === 0 ? (
            <p className="trainer-training-plan-description">Esta planificación aún no tiene días de entrenamiento.</p>
          ) : (
            <div className="trainer-training-plan-days">
              {plan.days.map((day, index) => (
                <TrainingDayCard key={day.id} day={day} dayNumber={index + 1} exercises={exercises} />
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
};

export default TrainerTrainingPlanDetail;
