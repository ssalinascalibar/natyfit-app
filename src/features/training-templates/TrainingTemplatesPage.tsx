import { Table } from 'react-bootstrap';
import { Link } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import './TrainingTemplatesPage.css';

const TrainingTemplatesPage = () => {
  const { trainingTemplates } = useTrainingContext();

  return (
    <section className="training-templates-page" aria-labelledby="training-templates-title">
      <header className="training-templates-header">
        <h1 id="training-templates-title" className="training-templates-title">
          Plantillas de entrenamiento
        </h1>
        <Link to="new" className="btn btn-outline-light">
          Nueva plantilla
        </Link>
      </header>
      {trainingTemplates.length === 0 ? (
        <p className="training-templates-empty">No hay plantillas registradas.</p>
      ) : (
        <Table responsive className="training-templates-table" aria-labelledby="training-templates-title">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Cantidad de días</th>
              <th scope="col">Cantidad de ejercicios</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {trainingTemplates.map(template => {
              const exerciseCount = template.days
                .flatMap(day => day.blocks)
                .reduce((total, block) => total + block.exercises.length, 0);

              return (
                <tr key={template.id}>
                  <th scope="row">{template.name}</th>
                  <td>{template.days.length}</td>
                  <td>{exerciseCount}</td>
                  <td>
                    <div className="d-flex flex-wrap gap-2">
                      <Link
                        to={encodeURIComponent(template.id)}
                        className="btn btn-outline-light btn-sm"
                        aria-label={`Ver detalle de ${template.name}`}
                      >
                        Ver detalle
                      </Link>
                      <Link
                        to={`${encodeURIComponent(template.id)}/edit`}
                        className="btn btn-outline-light btn-sm"
                        aria-label={`Editar ${template.name}`}
                      >
                        Editar
                      </Link>
                      <Link
                        to={`/trainer/training-plans/new?templateId=${encodeURIComponent(template.id)}`}
                        className="btn btn-outline-light btn-sm"
                        aria-label={`Crear planificación desde ${template.name}`}
                      >
                        Crear planificación
                      </Link>
                    </div>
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

export default TrainingTemplatesPage;
