import { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingBlock } from '../../shared/models/training-block';
import type { TrainingExercise } from '../../shared/models/training-exercise';
import ExerciseSelectorModal from '../exercises/ExerciseSelectorModal';
import './TrainingBlockEditor.css';

export type TrainingBlockChanges = Partial<Pick<
  TrainingBlock, 'name' | 'instructions' | 'rounds' | 'durationSeconds' | 'exercises'
>>;

interface TrainingBlockEditorProps {
  block: TrainingBlock;
  position: number;
  onChange: (changes: TrainingBlockChanges) => void;
  onRemove: () => void;
}

const TrainingBlockEditor = ({ block, position, onChange, onRemove }: TrainingBlockEditorProps) => {
  const { exercises } = useTrainingContext();
  const [showSelector, setShowSelector] = useState(false);
  const fieldId = `training-block-${block.id}`;

  const addExercise = (exerciseId: string) => {
    const assignment: TrainingExercise = { id: crypto.randomUUID(), exerciseId };
    onChange({ exercises: [...block.exercises, assignment] });
    setShowSelector(false);
  };

  const removeExercise = (assignmentId: string) => {
    onChange({ exercises: block.exercises.filter(assignment => assignment.id !== assignmentId) });
  };

  const updateBlockNumber = (
    field: 'rounds' | 'durationSeconds',
    input: Pick<HTMLInputElement, 'value' | 'validity'>,
  ) => {
    if (input.validity.badInput) return;

    if (input.value === '') {
      onChange({ [field]: undefined });
      return;
    }

    const value = Number(input.value);
    if (/^\d+$/.test(input.value) && Number.isSafeInteger(value)) {
      onChange({ [field]: value });
    }
  };

  return (
    <section className="training-block-editor" aria-labelledby={`${fieldId}-title`}>
      <header className="training-block-editor-header">
        <h5 id={`${fieldId}-title`}>Bloque {position}</h5>
        <Button
          type="button"
          variant="outline-light"
          aria-label={`Eliminar bloque ${position}`}
          onClick={onRemove}
        >
          Eliminar bloque
        </Button>
      </header>
      <Row className="g-3">
        <Col xs={12}>
          <Form.Group controlId={`${fieldId}-name`}>
            <Form.Label>Nombre del bloque</Form.Label>
            <Form.Control value={block.name} onChange={event => onChange({ name: event.target.value })} />
          </Form.Group>
        </Col>
        <Col xs={12} sm={6}>
          <Form.Group controlId={`${fieldId}-rounds`}>
            <Form.Label>Rondas (opcional)</Form.Label>
            <Form.Control
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={block.rounds ?? ''}
              onChange={event => updateBlockNumber('rounds', event.currentTarget)}
            />
          </Form.Group>
        </Col>
        <Col xs={12} sm={6}>
          <Form.Group controlId={`${fieldId}-duration`}>
            <Form.Label>Duración en segundos (opcional)</Form.Label>
            <Form.Control
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={block.durationSeconds ?? ''}
              onChange={event => updateBlockNumber('durationSeconds', event.currentTarget)}
            />
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId={`${fieldId}-instructions`}>
            <Form.Label>Instrucciones (opcional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={block.instructions ?? ''}
              onChange={event => onChange({ instructions: event.target.value || undefined })}
            />
          </Form.Group>
        </Col>
      </Row>
      <section className="mt-3">
        <header className="training-block-editor-header">
          <h6 className="mb-0">Ejercicios</h6>
          <Button type="button" variant="outline-light" onClick={() => setShowSelector(true)}>
            Agregar ejercicio
          </Button>
        </header>
        <ul className="list-unstyled mb-0">
          {block.exercises.map((assignment, index) => {
            const exercise = exercises.find(item => item.id === assignment.exerciseId);
            const name = exercise?.name ?? 'Ejercicio no encontrado';

            return (
              <li key={assignment.id} className="training-block-editor-exercise">
                <span>
                  <strong>{name}</strong>
                  {exercise && !exercise.isActive && ' (Inactivo)'}
                  {exercise && <small>{exercise.muscleGroup || 'Sin grupo muscular'}</small>}
                </span>
                <Button
                  type="button"
                  variant="outline-light"
                  aria-label={`Eliminar ejercicio ${index + 1}: ${name}`}
                  onClick={() => removeExercise(assignment.id)}
                >
                  Eliminar
                </Button>
              </li>
            );
          })}
        </ul>
      </section>
      {showSelector && (
        <ExerciseSelectorModal onSelect={addExercise} onClose={() => setShowSelector(false)} />
      )}
    </section>
  );
};

export default TrainingBlockEditor;
