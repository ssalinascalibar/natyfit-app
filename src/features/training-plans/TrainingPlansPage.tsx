import { useState } from 'react';
import { Alert, Button, Table } from 'react-bootstrap';
import { Link } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingPlan, TrainingPlanStatus } from './models/training-plan';
import { changeTrainingPlanStatus, getStatusChangeError, statusActions, statusLabels } from './trainingPlanStatus';
import './TrainingPlansPage.css';

const TrainingPlansPage = () => {
  const { athletes, trainingPlans, setTrainingPlans } = useTrainingContext();
  const [error, setError] = useState<{ planId: string; message: string } | null>(null);

  const handleStatusChange = (plan: TrainingPlan, nextStatus: TrainingPlanStatus) => {
    const message = getStatusChangeError(trainingPlans, athletes, plan.id, nextStatus);
    if (message) {
      setError({ planId: plan.id, message });
      return;
    }

    if (nextStatus === 'completed') {
      const confirmed = window.confirm(`¿Completar «${plan.name}»? Esta acción es definitiva.`);
      if (!confirmed) return;
    }

    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const updatedAt = `${today.getFullYear()}-${month}-${day}`;

    setError(null);
    setTrainingPlans(previousPlans => (
      changeTrainingPlanStatus(previousPlans, athletes, plan.id, nextStatus, updatedAt)
    ));
  };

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
                    <div className="d-flex flex-wrap gap-2">
                      <Link
                        to={encodeURIComponent(plan.id)}
                        className="btn btn-outline-light btn-sm"
                        aria-label={`Ver detalle de ${plan.name}`}
                      >
                        Ver detalle
                      </Link>
                      {plan.status === 'draft' && (
                        <Link
                          to={`${plan.id}/edit`}
                          className="btn btn-outline-light btn-sm"
                          aria-label={`Editar ${plan.name}`}
                        >
                          Editar
                        </Link>
                      )}
                      {statusActions[plan.status].map(action => (
                        <Button
                          key={action.nextStatus}
                          type="button"
                          variant="outline-light"
                          size="sm"
                          aria-label={`${action.label} ${plan.name}`}
                          onClick={() => handleStatusChange(plan, action.nextStatus)}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                    {error?.planId === plan.id && (
                      <Alert variant="warning" className="mt-2 mb-0 p-2">
                        {error.message}
                      </Alert>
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
