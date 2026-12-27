import { useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import './ExerciseSelectorModal.css';

interface ExerciseSelectorModalProps {
  onSelect: (exerciseId: string) => void;
  onCreate: () => void;
  onClose: () => void;
}

const ExerciseSelectorModal = ({ onSelect, onCreate, onClose }: ExerciseSelectorModalProps) => {
  const { exercises } = useTrainingContext();
  const [search, setSearch] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');

  const activeExercises = exercises.filter(exercise => exercise.isActive);
  const muscleGroups = [...new Set(
    activeExercises.map(exercise => exercise.muscleGroup?.trim() ?? '').filter(group => group !== ''),
  )].sort((first, second) => first.localeCompare(second, 'es'));

  const normalizedSearch = search.trim().toLowerCase();
  const filteredExercises = activeExercises.filter(exercise => (
    exercise.name.toLowerCase().includes(normalizedSearch) &&
    (muscleGroup === '' || exercise.muscleGroup?.trim() === muscleGroup)
  ));

  return (
    <Modal
      show
      scrollable
      onHide={onClose}
      className="exercise-selector-modal"
      data-bs-theme="dark"
      aria-labelledby="exercise-selector-title"
    >
      <Modal.Header closeButton closeLabel="Cerrar">
        <Modal.Title as="h2" id="exercise-selector-title">Seleccionar ejercicio</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="g-3 mb-3">
          <Col xs={12} sm={6}>
            <Form.Group controlId="exercise-selector-search">
              <Form.Label>Buscar por nombre</Form.Label>
              <Form.Control type="search" value={search} onChange={event => setSearch(event.target.value)} />
            </Form.Group>
          </Col>
          <Col xs={12} sm={6}>
            <Form.Group controlId="exercise-selector-group">
              <Form.Label>Grupo muscular</Form.Label>
              <Form.Select value={muscleGroup} onChange={event => setMuscleGroup(event.target.value)}>
                <option value="">Todos los grupos</option>
                {muscleGroups.map(group => <option key={group} value={group}>{group}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
        {filteredExercises.length === 0 ? (
          <p role="status">
            {activeExercises.length === 0
              ? 'No hay ejercicios activos en la biblioteca.'
              : 'No hay ejercicios que coincidan con los filtros.'}
          </p>
        ) : (
          <ul className="list-unstyled d-grid gap-2 mb-0">
            {filteredExercises.map(exercise => (
              <li key={exercise.id}>
                <Button
                  type="button"
                  variant="outline-light"
                  className="w-100 text-start"
                  onClick={() => onSelect(exercise.id)}
                >
                  <strong>{exercise.name}</strong>
                  <small className="d-block">{exercise.muscleGroup || 'Sin grupo muscular'}</small>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button type="button" className="exercise-form-primary" onClick={onCreate}>
          Crear nuevo ejercicio
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ExerciseSelectorModal;
