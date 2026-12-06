import { useParams } from 'react-router';
import './TrainingPlanDetail.css';

const TrainingPlanDetail = () => {
  const { planId } = useParams();

  return (
    <section className="training-plan-detail">
      <h1 className="training-plan-detail-title">Mi planificación</h1>
      <p className="training-plan-detail-description">
        Consulta los días y ejercicios de tu entrenamiento
      </p>
      <p>ID de planificación: {planId}</p>
    </section>
  );
};

export default TrainingPlanDetail;
