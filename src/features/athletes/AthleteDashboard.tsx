import TrainingPlanCard from './TrainingPlanCard';
import athletesData from '../../data/athletes.json';
import trainingPlansData from '../../data/training-plans.json';
import type { Athlete } from './models/athlete';
import type { TrainingPlan } from '../training-plans/models/training-plan';
import './AthleteDashboard.css';

const AthleteDashboard = () => {
  const athletes: Athlete[] = athletesData;
  const athlete = athletes[0];
  const trainingPlans = trainingPlansData as TrainingPlan[];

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
      {activePlan ? (
        <TrainingPlanCard plan={activePlan} />
      ) : (
        <p>No tienes una planificación activa</p>
      )}
    </section>
  )
}

export default AthleteDashboard
