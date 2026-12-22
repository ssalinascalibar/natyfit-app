import { useState } from 'react';
import { Button, Table } from 'react-bootstrap';
import { Link } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import AthleteFormModal from './AthleteFormModal';
import type { Athlete } from './models/athlete';
import './AthletesPage.css';

const AthletesPage = () => {
  const { athletes } = useTrainingContext();
  const [athleteForm, setAthleteForm] = useState<{ athlete?: Athlete } | null>(null);

  return (
    <section className="athletes-page">
      <header className="athletes-page-header">
        <h1 id="athletes-page-title" className="athletes-page-title">
          Deportistas
        </h1>
        <Button
          variant="primary"
          className="athlete-form-primary"
          type="button"
          onClick={() => setAthleteForm({})}
        >
          Nuevo deportista
        </Button>
      </header>
      {athletes.length === 0 ? (
        <p className="athletes-page-empty">No hay deportistas registrados.</p>
      ) : (
        <Table
          responsive
          className="athletes-page-table"
          aria-labelledby="athletes-page-title"
        >
          <thead>
            <tr>
              <th scope="col">Nombre completo</th>
              <th scope="col">Correo electrónico</th>
              <th scope="col">Teléfono</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {athletes.map(athlete => (
              <tr key={athlete.id}>
                <th scope="row">{athlete.firstName} {athlete.lastName}</th>
                <td>{athlete.email}</td>
                <td>{athlete.phone?.trim() || '—'}</td>
                <td>
                  {athlete.isActive ? (
                    <span className="athletes-page-status-active">Activo</span>
                  ) : (
                    'Inactivo'
                  )}
                </td>
                <td>
                  <div className="athletes-page-actions">
                    <Link
                      to={`/trainer/athletes/${athlete.id}`}
                      className="athletes-page-detail-link"
                      aria-label={`Ver detalle de ${athlete.firstName} ${athlete.lastName}`}
                    >
                      Ver detalle
                    </Link>
                    <Button
                      variant="outline-light"
                      className="athletes-page-edit"
                      type="button"
                      aria-label={`Editar a ${athlete.firstName} ${athlete.lastName}`}
                      onClick={() => setAthleteForm({ athlete })}
                    >
                      Editar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      {athleteForm && (
        <AthleteFormModal
          athlete={athleteForm.athlete}
          onClose={() => setAthleteForm(null)}
        />
      )}
    </section>
  );
};

export default AthletesPage;
