import { Card, Table } from 'react-bootstrap';
import { Link, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import { statusLabels } from '../training-plans/trainingPlanStatus';
import './AthleteDetail.css';

const AthleteDetail = () => {
  const { athleteId } = useParams();
  const { athletes, trainingPlans } = useTrainingContext();
  const athlete = athletes.find(athlete => athlete.id === athleteId);
  const activePlan = athlete && trainingPlans.find(
    plan => plan.athleteId === athlete.id && plan.status === 'active',
  );
  const athletePlans = trainingPlans
    .filter(plan => plan.athleteId === athlete?.id)
    .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt));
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
          <Card as="section" className="athlete-detail-card" aria-labelledby="athlete-plans-title">
            <Card.Body>
              <Card.Title as="h2" id="athlete-plans-title">Planificaciones del deportista</Card.Title>
              {athletePlans.length === 0 ? (
                <p className="athlete-detail-message">Este deportista aún no tiene planificaciones registradas.</p>
              ) : (
                <Table responsive className="athlete-detail-plans" aria-labelledby="athlete-plans-title">
                  <thead>
                    <tr>
                      <th scope="col">Nombre</th>
                      <th scope="col">Cantidad de días</th>
                      <th scope="col">Estado</th>
                      <th scope="col">Última actualización</th>
                      <th scope="col">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {athletePlans.map(plan => (
                      <tr key={plan.id}>
                        <th scope="row">{plan.name}</th>
                        <td>{plan.days.length}</td>
                        <td>{statusLabels[plan.status]}</td>
                        <td><time dateTime={plan.updatedAt}>{plan.updatedAt}</time></td>
                        <td>
                          <Link
                            to={`/trainer/training-plans/${encodeURIComponent(plan.id)}`}
                            className="btn btn-outline-light btn-sm"
                            aria-label={`Ver detalle de ${plan.name}`}
                          >
                            Ver detalle
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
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
