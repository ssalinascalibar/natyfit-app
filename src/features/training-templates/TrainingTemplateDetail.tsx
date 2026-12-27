import { Link, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import TrainingDayCard from '../training-plans/TrainingDayCard';
import './TrainingTemplateDetail.css';

const TrainingTemplateDetail = () => {
  const { templateId } = useParams();
  const { trainingTemplates, exercises } = useTrainingContext();
  const template = trainingTemplates.find(template => template.id === templateId);

  return (
    <section className="training-template-detail" aria-labelledby="training-template-title">
      <header>
        <Link to="/trainer/training-templates" className="training-template-back">
          Volver a plantillas
        </Link>
        <h1 id="training-template-title" className="training-template-title">
          {template?.name ?? 'Plantilla no encontrada'}
        </h1>
        {template?.description.trim() && (
          <p className="training-template-description">{template.description}</p>
        )}
        {template && (
          <div className="d-flex flex-wrap gap-2 mt-3">
            <Link to="edit" className="btn btn-outline-light">
              Editar plantilla
            </Link>
            <Link
              to={`/trainer/training-plans/new?templateId=${encodeURIComponent(template.id)}`}
              className="btn btn-outline-light"
            >
              Crear planificación
            </Link>
          </div>
        )}
      </header>
      {template && (
        <section aria-labelledby="training-template-days-title">
          <h2 id="training-template-days-title" className="training-template-days-title">
            Días de entrenamiento
          </h2>
          {template.days.length === 0 ? (
            <p className="training-template-description">Esta plantilla aún no tiene días de entrenamiento.</p>
          ) : (
            <div className="training-template-days">
              {template.days.map((day, index) => (
                <TrainingDayCard key={day.id} day={day} dayNumber={index + 1} exercises={exercises} />
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
};

export default TrainingTemplateDetail;
