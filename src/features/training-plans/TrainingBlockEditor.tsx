import { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingBlock } from '../../shared/models/training-block';
import type { TrainingExercise } from '../../shared/models/training-exercise';
import ExerciseFormModal from '../exercises/ExerciseFormModal';
import ExerciseSelectorModal from '../exercises/ExerciseSelectorModal';
import TrainingExerciseEditor from './TrainingExerciseEditor';
import type { TrainingExerciseChanges } from './TrainingExerciseEditor';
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
  const [exerciseModal, setExerciseModal] = useState<'selector' | 'create' | null>(null);
  const fieldId = `training-block-${block.id}`;

  const addExercise = (exerciseId: string) => {
    const assignment: TrainingExercise = { id: crypto.randomUUID(), exerciseId };
    onChange({ exercises: [...block.exercises, assignment] });
    setExerciseModal(null);
  };

  const removeExercise = (assignmentId: string) => {
    onChange({ exercises: block.exercises.filter(assignment => assignment.id !== assignmentId) });
  };

  const updateExercise = (assignmentId: string, changes: TrainingExerciseChanges) => {
    onChange({
      exercises: block.exercises.map(assignment => (
        assignment.id === assignmentId ? { ...assignment, ...changes } : assignment
      )),
    });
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
          <Button type="button" variant="outline-light" onClick={() => setExerciseModal('selector')}>
            Agregar ejercicio
          </Button>
        </header>
        <ul className="list-unstyled mb-0">
          {block.exercises.map((assignment, index) => (
            <TrainingExerciseEditor
              key={assignment.id}
              assignment={assignment}
              exerciseDetails={exercises.find(exercise => exercise.id === assignment.exerciseId)}
              position={index + 1}
              onChange={changes => updateExercise(assignment.id, changes)}
              onRemove={() => removeExercise(assignment.id)}
            />
          ))}
        </ul>
      </section>
      {exerciseModal === 'selector' && (
        <ExerciseSelectorModal
          onSelect={addExercise}
          onCreate={() => setExerciseModal('create')}
          onClose={() => setExerciseModal(null)}
        />
      )}
      {exerciseModal === 'create' && (
        <ExerciseFormModal
          onSaved={exercise => addExercise(exercise.id)}
          onClose={() => setExerciseModal('selector')}
        />
      )}
    </section>
  );
};

export default TrainingBlockEditor;
