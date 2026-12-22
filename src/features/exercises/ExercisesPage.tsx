import { Table } from 'react-bootstrap';
import exercisesData from '../../data/exercises.json';
import type { Exercise } from './models/exercise';
import './ExercisesPage.css';

const exercises: Exercise[] = exercisesData;

const ExercisesPage = () => (
  <section className="exercises-page">
    <h1 id="exercises-page-title" className="exercises-page-title">
      Biblioteca de ejercicios
    </h1>
    {exercises.length === 0 ? (
      <p className="exercises-page-empty">No hay ejercicios en la biblioteca.</p>
    ) : (
      <Table responsive className="exercises-page-table" aria-labelledby="exercises-page-title">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Grupo muscular</th>
            <th scope="col">Estado</th>
          </tr>
        </thead>
        <tbody>
          {exercises.map(exercise => (
            <tr key={exercise.id}>
              <th scope="row">{exercise.name}</th>
              <td>{exercise.muscleGroup?.trim() || '—'}</td>
              <td className={exercise.isActive ? 'exercises-page-status-active' : undefined}>
                {exercise.isActive ? 'Activo' : 'Inactivo'}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    )}
  </section>
);

export default ExercisesPage;
