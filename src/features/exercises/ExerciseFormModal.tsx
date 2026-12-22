import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import type { Exercise } from './models/exercise';
import './ExerciseFormModal.css';

interface ExerciseFormModalProps {
  muscleGroups: string[];
  onClose: () => void;
  onCreated: () => void;
}

const ExerciseFormModal = ({ muscleGroups, onClose, onCreated }: ExerciseFormModalProps) => {
  const { exercises, setExercises } = useTrainingContext();
  const [name, setName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [nameError, setNameError] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const normalizedName = trimmedName.toLowerCase();

    if (!trimmedName) {
      setNameError('Ingresa el nombre del ejercicio.');
      return;
    }

    if (exercises.some(exercise => exercise.name.trim().toLowerCase() === normalizedName)) {
      setNameError('Ya existe un ejercicio con este nombre.');
      return;
    }

    const newExercise: Exercise = {
      id: crypto.randomUUID(),
      name: trimmedName,
      muscleGroup: muscleGroup.trim() || undefined,
      description: description.trim() || undefined,
      instructions: instructions.trim() || undefined,
      isActive: true,
    };

    setExercises(previousExercises => [...previousExercises, newExercise]);
    onCreated();
  };

  return (
    <Modal show onHide={onClose} aria-labelledby="exercise-form-title" className="exercise-form-modal" scrollable>
      <Modal.Header closeButton closeVariant="white" closeLabel="Cerrar">
        <Modal.Title as="h2" id="exercise-form-title">Nuevo ejercicio</Modal.Title>
      </Modal.Header>
      <Form id="exercise-form" className="exercise-form-fields" noValidate onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group controlId="exercise-form-name">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              value={name}
              onChange={event => {
                setName(event.target.value);
                setNameError('');
              }}
              required
              autoFocus
              isInvalid={Boolean(nameError)}
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? 'exercise-form-name-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="exercise-form-name-error" role="alert">
              {nameError}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="exercise-form-muscle-group">
            <Form.Label>Grupo muscular (opcional)</Form.Label>
            <Form.Control
              list="exercise-form-muscle-groups"
              value={muscleGroup}
              onChange={event => setMuscleGroup(event.target.value)}
            />
            <datalist id="exercise-form-muscle-groups">
              {muscleGroups.map(group => <option key={group} value={group} />)}
            </datalist>
          </Form.Group>
          <Form.Group controlId="exercise-form-description">
            <Form.Label>Descripción (opcional)</Form.Label>
            <Form.Control as="textarea" rows={2} value={description} onChange={event => setDescription(event.target.value)} />
          </Form.Group>
          <Form.Group controlId="exercise-form-instructions">
            <Form.Label>Instrucciones (opcional)</Form.Label>
            <Form.Control as="textarea" rows={3} value={instructions} onChange={event => setInstructions(event.target.value)} />
          </Form.Group>
        </Modal.Body>
      </Form>
      <Modal.Footer>
        <Button variant="outline-light" type="button" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" className="exercise-form-primary" type="submit" form="exercise-form">
          Guardar ejercicio
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ExerciseFormModal;
