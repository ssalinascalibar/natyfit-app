import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import { exerciseMuscleGroups } from './exerciseMuscleGroups';
import type { Exercise } from './models/exercise';
import './ExerciseFormModal.css';

interface ExerciseFormModalProps {
  exercise?: Exercise;
  onClose: () => void;
  onSaved: (savedMuscleGroup: string | undefined) => void;
}

const ExerciseFormModal = ({ exercise, onClose, onSaved }: ExerciseFormModalProps) => {
  const { exercises, setExercises } = useTrainingContext();
  const [name, setName] = useState(exercise?.name ?? '');
  const [muscleGroup, setMuscleGroup] = useState(exercise?.muscleGroup ?? '');
  const [description, setDescription] = useState(exercise?.description ?? '');
  const [instructions, setInstructions] = useState(exercise?.instructions ?? '');
  const [isActive, setIsActive] = useState(exercise?.isActive ?? true);
  const [nameError, setNameError] = useState('');
  const invalidGroup = muscleGroup !== '' && !exerciseMuscleGroups.includes(muscleGroup);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const normalizedName = trimmedName.toLowerCase();

    if (!trimmedName) {
      setNameError('Ingresa el nombre del ejercicio.');
      return;
    }

    if (exercises.some(existing => (
      existing.id !== exercise?.id && existing.name.trim().toLowerCase() === normalizedName
    ))) {
      setNameError('Ya existe un ejercicio con este nombre.');
      return;
    }

    if (invalidGroup) return;

    const exerciseDetails = {
      name: trimmedName,
      muscleGroup: muscleGroup || undefined,
      description: description.trim() || undefined,
      instructions: instructions.trim() || undefined,
      isActive,
    };

    if (exercise) {
      setExercises(previousExercises => previousExercises.map(existing => (
        existing.id === exercise.id ? { ...existing, ...exerciseDetails } : existing
      )));
    } else {
      const newExercise: Exercise = { id: crypto.randomUUID(), ...exerciseDetails };
      setExercises(previousExercises => [...previousExercises, newExercise]);
    }

    onSaved(exerciseDetails.muscleGroup);
  };

  return (
    <Modal show onHide={onClose} aria-labelledby="exercise-form-title" className="exercise-form-modal" scrollable>
      <Modal.Header closeButton closeVariant="white" closeLabel="Cerrar">
        <Modal.Title as="h2" id="exercise-form-title">
          {exercise ? 'Editar ejercicio' : 'Nuevo ejercicio'}
        </Modal.Title>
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
            <Form.Select
              data-bs-theme="dark"
              value={invalidGroup ? '__invalid__' : muscleGroup}
              onChange={event => setMuscleGroup(event.target.value)}
              isInvalid={invalidGroup}
              aria-invalid={invalidGroup}
              aria-describedby={invalidGroup ? 'exercise-form-muscle-group-error' : undefined}
            >
              {invalidGroup && <option value="__invalid__" disabled>Selecciona una opción</option>}
              <option value="">Sin grupo muscular</option>
              {exerciseMuscleGroups.map(group => <option key={group} value={group}>{group}</option>)}
            </Form.Select>
            {invalidGroup && (
              <Form.Control.Feedback type="invalid" id="exercise-form-muscle-group-error" role="alert">
                El grupo «{muscleGroup}» no es válido. Elige una categoría o selecciona «Sin grupo muscular».
              </Form.Control.Feedback>
            )}
          </Form.Group>
          <Form.Group controlId="exercise-form-description">
            <Form.Label>Descripción (opcional)</Form.Label>
            <Form.Control as="textarea" rows={2} value={description} onChange={event => setDescription(event.target.value)} />
          </Form.Group>
          <Form.Group controlId="exercise-form-instructions">
            <Form.Label>Instrucciones (opcional)</Form.Label>
            <Form.Control as="textarea" rows={3} value={instructions} onChange={event => setInstructions(event.target.value)} />
          </Form.Group>
          {exercise && (
            <Form.Check
              type="switch"
              id="exercise-form-active"
              label="Ejercicio activo"
              checked={isActive}
              onChange={event => setIsActive(event.target.checked)}
            />
          )}
        </Modal.Body>
      </Form>
      <Modal.Footer>
        <Button variant="outline-light" type="button" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" className="exercise-form-primary" type="submit" form="exercise-form">
          {exercise ? 'Guardar cambios' : 'Guardar ejercicio'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ExerciseFormModal;
