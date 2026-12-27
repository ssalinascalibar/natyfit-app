import { Table } from 'react-bootstrap';
import { Link } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingPlanStatus } from './models/training-plan';
import './TrainingPlansPage.css';

const statusLabels: Record<TrainingPlanStatus, string> = {
  draft: 'Borrador',
  active: 'Activa',
  paused: 'Pausada',
  completed: 'Completada',
};

const TrainingPlansPage = () => {
  const { athletes, trainingPlans } = useTrainingContext();

  return (
    <section className="training-plans-page">
      <header className="training-plans-page-header">
        <h1 id="training-plans-page-title" className="training-plans-page-title">
          Planificaciones
        </h1>
        <Link to="new" className="training-plans-page-new">
          Nueva planificación
        </Link>
      </header>
      {trainingPlans.length === 0 ? (
        <p className="training-plans-page-empty">No hay planificaciones registradas.</p>
      ) : (
        <Table responsive className="training-plans-page-table" aria-labelledby="training-plans-page-title">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Deportista</th>
              <th scope="col">Cantidad de días</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {trainingPlans.map(plan => {
              const athlete = athletes.find(athlete => athlete.id === plan.athleteId);
              const athleteName = athlete ? `${athlete.firstName} ${athlete.lastName}` : 'Deportista no encontrado';

              return (
                <tr key={plan.id}>
                  <th scope="row">{plan.name}</th>
                  <td>{athleteName}</td>
                  <td>{plan.days.length}</td>
                  <td className={plan.status === 'active' ? 'training-plans-page-active' : undefined}>
                    {statusLabels[plan.status]}
                  </td>
                  <td>
                    {plan.status === 'draft' && (
                      <Link
                        to={`${plan.id}/edit`}
                        className="btn btn-outline-light btn-sm"
                        aria-label={`Editar ${plan.name}`}
                      >
                        Editar
                      </Link>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </section>
  );
};

export default TrainingPlansPage;
