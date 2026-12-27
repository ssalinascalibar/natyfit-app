import { Card } from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import './AthleteDetail.css';

const AthleteDetail = () => {
  const { athleteId } = useParams();
  const { athletes, trainingPlans } = useTrainingContext();
  const athlete = athletes.find(athlete => athlete.id === athleteId);
  const activePlan = athlete && trainingPlans.find(
    plan => plan.athleteId === athlete.id && plan.status === 'active',
  );
  const phone = athlete?.phone?.trim();

  return (
    <section className="athlete-detail">
      <Link to="/trainer/athletes" className="athlete-detail-back">
        Volver a deportistas
      </Link>
      {athlete ? (
        <>
          <header className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <h1 className="athlete-detail-title">{athlete.firstName} {athlete.lastName}</h1>
            <Link
              to={`/trainer/training-plans/new?athleteId=${encodeURIComponent(athlete.id)}`}
              className="btn btn-outline-light"
            >
              Nueva planificación
            </Link>
          </header>
          <Card as="section" className="athlete-detail-card">
            <Card.Body>
              <Card.Title as="h2">Datos del deportista</Card.Title>
              <dl className="athlete-detail-data">
                <dt>Correo electrónico</dt>
                <dd>{athlete.email}</dd>
                {phone && (
                  <>
                    <dt>Teléfono</dt>
                    <dd>{phone}</dd>
                  </>
                )}
                <dt>Estado</dt>
                <dd className={athlete.isActive ? 'athlete-detail-active' : undefined}>
                  {athlete.isActive ? 'Activo' : 'Inactivo'}
                </dd>
                <dt>Fecha de registro</dt>
                <dd><time dateTime={athlete.createdAt}>{athlete.createdAt}</time></dd>
              </dl>
            </Card.Body>
          </Card>
          <Card as="section" className="athlete-detail-card">
            <Card.Body>
              <Card.Title as="h2">Planificación activa</Card.Title>
              {activePlan ? (
                <>
                  <h3 className="athlete-detail-plan-name">{activePlan.name}</h3>
                  <p className="athlete-detail-message">
                    {activePlan.days.length} {activePlan.days.length === 1 ? 'día' : 'días'} de entrenamiento
                  </p>
                </>
              ) : (
                <p className="athlete-detail-message">Sin planificación activa</p>
              )}
            </Card.Body>
          </Card>
        </>
      ) : (
        <>
          <h1 className="athlete-detail-title">Deportista no encontrado</h1>
          <p className="athlete-detail-message">No hay un deportista registrado con este identificador.</p>
        </>
      )}
    </section>
  );
};

export default AthleteDetail;
