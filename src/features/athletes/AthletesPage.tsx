import { useState } from 'react';
import { Button, Table } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import AthleteCreateModal from './AthleteCreateModal';
import './AthletesPage.css';

const AthletesPage = () => {
  const { athletes } = useTrainingContext();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <section className="athletes-page">
      <header className="athletes-page-header">
        <h1 id="athletes-page-title" className="athletes-page-title">
          Deportistas
        </h1>
        <Button
          variant="primary"
          className="athlete-create-primary"
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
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
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      <AthleteCreateModal
        show={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </section>
  );
};

export default AthletesPage;
