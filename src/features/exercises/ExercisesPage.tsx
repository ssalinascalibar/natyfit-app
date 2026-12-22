import { useState } from 'react';
import { Button, Col, Form, Row, Table } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import ExerciseFormModal from './ExerciseFormModal';
import type { Exercise } from './models/exercise';
import './ExercisesPage.css';

const ExercisesPage = () => {
  const { exercises } = useTrainingContext();
  const [exerciseForm, setExerciseForm] = useState<{ exercise?: Exercise } | null>(null);
  const [search, setSearch] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');
  const [status, setStatus] = useState('all');
  const normalizedSearch = search.trim().toLowerCase();
  const muscleGroups = [...new Set(
    exercises.map(exercise => exercise.muscleGroup?.trim() ?? '').filter(group => group !== ''),
  )].sort((first, second) => first.localeCompare(second, 'es'));

  const filteredExercises = exercises.filter(exercise => {
    const matchesName = exercise.name.toLowerCase().includes(normalizedSearch);
    const matchesGroup = muscleGroup === '' || exercise.muscleGroup?.trim() === muscleGroup;
    const matchesStatus = status === 'all' || exercise.isActive === (status === 'active');

    return matchesName && matchesGroup && matchesStatus;
  });

  const clearFilters = () => {
    setSearch('');
    setMuscleGroup('');
    setStatus('all');
  };

  const handleExerciseSaved = (savedMuscleGroup: string | undefined) => {
    const editedExercise = exerciseForm?.exercise;

    if (!editedExercise) {
      clearFilters();
    } else if (
      muscleGroup !== '' && savedMuscleGroup !== muscleGroup &&
      !exercises.some(exercise => exercise.id !== editedExercise.id && exercise.muscleGroup?.trim() === muscleGroup)
    ) {
      setMuscleGroup('');
    }

    setExerciseForm(null);
  };

  return (
    <section className="exercises-page">
      <header className="exercises-page-header">
        <h1 id="exercises-page-title" className="exercises-page-title">
          Biblioteca de ejercicios
        </h1>
        <Button
          variant="primary"
          className="exercise-form-primary"
          type="button"
          onClick={() => setExerciseForm({})}
        >
          Nuevo ejercicio
        </Button>
      </header>
      <Form className="exercises-page-filters" data-bs-theme="dark" onSubmit={event => event.preventDefault()}>
        <Row className="g-3 align-items-end">
          <Col xs={12} md={6} xl={4}>
            <Form.Group controlId="exercise-search">
              <Form.Label>Buscar por nombre</Form.Label>
              <Form.Control type="search" value={search} onChange={event => setSearch(event.target.value)} />
            </Form.Group>
          </Col>
          <Col xs={12} md={6} xl={3}>
            <Form.Group controlId="exercise-muscle-group">
              <Form.Label>Grupo muscular</Form.Label>
              <Form.Select value={muscleGroup} onChange={event => setMuscleGroup(event.target.value)}>
                <option value="">Todos los grupos</option>
                {muscleGroups.map(group => <option key={group} value={group}>{group}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs={12} md={6} xl={2}>
            <Form.Group controlId="exercise-status">
              <Form.Label>Estado</Form.Label>
              <Form.Select value={status} onChange={event => setStatus(event.target.value)}>
                <option value="all">Todos</option>
                <option value="active">Activos</option>
                <option value="inactive">Inactivos</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs={12} md={6} xl="auto">
            <Button type="button" variant="outline-light" onClick={clearFilters}>Limpiar filtros</Button>
          </Col>
        </Row>
      </Form>
      <div className="exercises-page-results" role="status">
        <p>{filteredExercises.length} {filteredExercises.length === 1 ? 'resultado' : 'resultados'}</p>
        {exercises.length === 0 && <p>No hay ejercicios en la biblioteca.</p>}
        {exercises.length > 0 && filteredExercises.length === 0 && (
          <p>No hay ejercicios que coincidan con los filtros.</p>
        )}
      </div>
      {filteredExercises.length > 0 && (
        <Table responsive className="exercises-page-table" aria-labelledby="exercises-page-title">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Grupo muscular</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredExercises.map(exercise => (
              <tr key={exercise.id}>
                <th scope="row">{exercise.name}</th>
                <td>{exercise.muscleGroup?.trim() || '—'}</td>
                <td className={exercise.isActive ? 'exercises-page-status-active' : undefined}>
                  {exercise.isActive ? 'Activo' : 'Inactivo'}
                </td>
                <td>
                  <Button
                    variant="outline-light"
                    className="exercises-page-edit"
                    type="button"
                    aria-label={`Editar ${exercise.name}`}
                    onClick={() => setExerciseForm({ exercise })}
                  >
                    Editar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      {exerciseForm && (
        <ExerciseFormModal
          exercise={exerciseForm.exercise}
          onClose={() => setExerciseForm(null)}
          onSaved={handleExerciseSaved}
        />
      )}
    </section>
  );
};

export default ExercisesPage;
