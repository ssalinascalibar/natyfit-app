import { useParams } from 'react-router';
import trainingPlansData from '../../data/training-plans.json';
import type { TrainingPlan } from './models/training-plan';
import './TrainingPlanDetail.css';

const TrainingPlanDetail = () => {
  const { planId } = useParams();
  const trainingPlans = trainingPlansData as TrainingPlan[];
  const plan = trainingPlans.find(plan => plan.id === planId);

  if (!plan) {
    return <p>No se encontró la planificación</p>;
  }

  return (
    <section className="training-plan-detail">
      <h1 className="training-plan-detail-title">{plan.name}</h1>
      <p className="training-plan-detail-description">
        {plan.description}
      </p>
    </section>
  );
};

export default TrainingPlanDetail;
