import { Button, Col, Form, Row } from 'react-bootstrap';
import type { TrainingExercise } from '../../shared/models/training-exercise';
import type { Exercise } from '../exercises/models/exercise';
import type { MoveDirection } from './moveItem';
import './TrainingExerciseEditor.css';

type NumericExerciseField = 'sets' | 'reps' | 'weight' | 'durationSeconds' | 'restSeconds';

export type TrainingExerciseChanges = Partial<Pick<TrainingExercise, NumericExerciseField | 'notes'>>;

interface TrainingExerciseEditorProps {
  assignment: TrainingExercise;
  exerciseDetails?: Exercise;
  position: number;
  itemCount: number;
  onMove: (direction: MoveDirection) => void;
  onChange: (changes: TrainingExerciseChanges) => void;
  onRemove: () => void;
}

const numericFields: { name: NumericExerciseField; label: string }[] = [
  { name: 'sets', label: 'Series' },
  { name: 'reps', label: 'Repeticiones' },
  { name: 'weight', label: 'Peso (kg)' },
  { name: 'durationSeconds', label: 'Duración (segundos)' },
  { name: 'restSeconds', label: 'Descanso (segundos)' },
];

const TrainingExerciseEditor = ({
  assignment,
  exerciseDetails,
  position,
  itemCount,
  onMove,
  onChange,
  onRemove,
}: TrainingExerciseEditorProps) => {
  const fieldId = `training-exercise-${assignment.id}`;
  const name = exerciseDetails?.name ?? 'Ejercicio no encontrado';

  const updateNumber = (
    field: NumericExerciseField,
    input: Pick<HTMLInputElement, 'value' | 'validity'>,
  ) => {
    if (input.validity.badInput) return;

    if (input.value === '') {
      onChange({ [field]: undefined });
      return;
    }

    const value = Number(input.value);
    if (!Number.isFinite(value) || value < 0) return;
    if (field !== 'weight' && !Number.isSafeInteger(value)) return;

    onChange({ [field]: value });
  };

  return (
    <li className="training-exercise-editor">
      <header className="training-exercise-editor-header">
        <span>
          <strong>{position}. {name}</strong>
          {exerciseDetails && !exerciseDetails.isActive && ' (Inactivo)'}
          {exerciseDetails && <small>{exerciseDetails.muscleGroup || 'Sin grupo muscular'}</small>}
        </span>
        <div className="d-flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline-light"
            aria-label={`Subir ejercicio ${position}`}
            disabled={position === 1}
            onClick={() => onMove('up')}
          >
            Subir
          </Button>
          <Button
            type="button"
            variant="outline-light"
            aria-label={`Bajar ejercicio ${position}`}
            disabled={position === itemCount}
            onClick={() => onMove('down')}
          >
            Bajar
          </Button>
          <Button
            type="button"
            variant="outline-light"
            aria-label={`Eliminar ejercicio ${position}: ${name}`}
            onClick={onRemove}
          >
            Eliminar
          </Button>
        </div>
      </header>
      <fieldset>
        <legend className="visually-hidden">
          Parámetros opcionales del ejercicio {position}: {name}
        </legend>
        <Row xs={1} sm={2} lg={3} className="g-3">
          {numericFields.map(({ name: field, label }) => (
            <Col key={field}>
              <Form.Group controlId={`${fieldId}-${field}`}>
                <Form.Label>{label}</Form.Label>
                <Form.Control
                  type="number"
                  inputMode={field === 'weight' ? 'decimal' : 'numeric'}
                  min={0}
                  step={field === 'weight' ? 'any' : 1}
                  value={assignment[field] ?? ''}
                  onChange={event => updateNumber(field, event.currentTarget)}
                />
              </Form.Group>
            </Col>
          ))}
        </Row>
        <Form.Group controlId={`${fieldId}-notes`} className="mt-3">
          <Form.Label>Instrucciones particulares</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            value={assignment.notes ?? ''}
            onChange={event => onChange({ notes: event.currentTarget.value || undefined })}
          />
        </Form.Group>
      </fieldset>
    </li>
  );
};

export default TrainingExerciseEditor;
