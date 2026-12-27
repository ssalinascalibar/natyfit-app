import { useTrainingContext } from '../../context/TrainingContext';
import TrainingPlanCard from './TrainingPlanCard';
import './AthleteDashboard.css';

const AthleteDashboard = () => {
  const { athletes, trainingPlans } = useTrainingContext();
  const athlete = athletes[0];

  if (!athlete) {
    return <p>No se encontró al deportista.</p>;
  }

  const activePlan = trainingPlans.find(
    plan => plan.athleteId === athlete.id && plan.status === 'active'
  );

  return (
    <section className="athlete-dashboard">
      <h1 className="athlete-dashboard-greeting">
        Hola, <span className="athlete-dashboard-name">{athlete.firstName}</span>
      </h1>
      <p className="athlete-dashboard-welcome">
        Bienvenido a tu espacio de entrenamiento
      </p>
      <h2 className="athlete-dashboard-title">Mi entrenamiento</h2>
      {!athlete.isActive ? (
        <p>Tu cuenta no está habilitada para consultar entrenamientos.</p>
      ) : activePlan ? (
        <TrainingPlanCard plan={activePlan} />
      ) : (
        <p>No tienes una planificación activa</p>
      )}
    </section>
  )
}

export default AthleteDashboard
