import type { Dispatch, SetStateAction } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import type { TrainingBlock } from '../../shared/models/training-block';
import type { TrainingDay } from '../../shared/models/training-day';
import { moveItem } from './moveItem';
import type { MoveDirection } from './moveItem';
import TrainingBlockEditor from './TrainingBlockEditor';
import type { TrainingBlockChanges } from './TrainingBlockEditor';
import './TrainingDaysEditor.css';

interface TrainingDaysEditorProps {
  days: TrainingDay[];
  setDays: Dispatch<SetStateAction<TrainingDay[]>>;
}

const TrainingDaysEditor = ({ days, setDays }: TrainingDaysEditorProps) => {
  const addDay = () => {
    const day: TrainingDay = { id: crypto.randomUUID(), name: '', blocks: [] };

    setDays(previousDays => [...previousDays, day]);
  };

  const renameDay = (dayId: string, dayName: string) => {
    setDays(previousDays => previousDays.map(day => (
      day.id === dayId ? { ...day, name: dayName } : day
    )));
  };

  const removeDay = (dayId: string) => {
    setDays(previousDays => previousDays.filter(day => day.id !== dayId));
  };

  const reorderDay = (dayId: string, direction: MoveDirection) => {
    setDays(previousDays => moveItem(previousDays, dayId, direction));
  };

  const addBlock = (dayId: string) => {
    const block: TrainingBlock = { id: crypto.randomUUID(), name: '', exercises: [] };

    setDays(previousDays => previousDays.map(day => (
      day.id === dayId ? { ...day, blocks: [...day.blocks, block] } : day
    )));
  };

  const updateBlock = (dayId: string, blockId: string, changes: TrainingBlockChanges) => {
    setDays(previousDays => previousDays.map(day => (
      day.id === dayId ? {
        ...day,
        blocks: day.blocks.map(block => block.id === blockId ? { ...block, ...changes } : block),
      } : day
    )));
  };

  const removeBlock = (dayId: string, blockId: string) => {
    setDays(previousDays => previousDays.map(day => (
      day.id === dayId ? { ...day, blocks: day.blocks.filter(block => block.id !== blockId) } : day
    )));
  };

  const reorderBlock = (dayId: string, blockId: string, direction: MoveDirection) => {
    setDays(previousDays => previousDays.map(day => (
      day.id === dayId ? { ...day, blocks: moveItem(day.blocks, blockId, direction) } : day
    )));
  };

  return (
    <section className="training-days-editor" aria-labelledby="training-plan-days-title">
      <header className="training-days-editor-header">
        <h2 id="training-plan-days-title">Días de entrenamiento</h2>
        <Button type="button" variant="outline-light" onClick={addDay}>
          Agregar día
        </Button>
      </header>
      {days.length === 0 && <p className="training-days-editor-empty">Aún no hay días de entrenamiento.</p>}
      {days.map((day, index) => (
        <Card
          key={day.id}
          as="section"
          className="training-builder-card"
          aria-labelledby={`training-plan-day-${day.id}-title`}
        >
          <Card.Body>
            <header className="training-days-editor-header">
              <Card.Title as="h3" id={`training-plan-day-${day.id}-title`}>
                Día {index + 1}
              </Card.Title>
              <div className="d-flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline-light"
                  aria-label={`Subir día ${index + 1}`}
                  disabled={index === 0}
                  onClick={() => reorderDay(day.id, 'up')}
                >
                  Subir
                </Button>
                <Button
                  type="button"
                  variant="outline-light"
                  aria-label={`Bajar día ${index + 1}`}
                  disabled={index === days.length - 1}
                  onClick={() => reorderDay(day.id, 'down')}
                >
                  Bajar
                </Button>
                <Button
                  type="button"
                  variant="outline-light"
                  aria-label={`Eliminar día ${index + 1}`}
                  onClick={() => removeDay(day.id)}
                >
                  Eliminar día
                </Button>
              </div>
            </header>
            <Form.Group controlId={`training-plan-day-${day.id}-name`}>
              <Form.Label>Nombre del día</Form.Label>
              <Form.Control value={day.name} onChange={event => renameDay(day.id, event.target.value)} />
            </Form.Group>
            <section className="training-days-editor-blocks" aria-labelledby={`training-plan-day-${day.id}-blocks`}>
              <header className="training-days-editor-blocks-header">
                <h4 id={`training-plan-day-${day.id}-blocks`}>Bloques de entrenamiento</h4>
                <Button
                  type="button"
                  variant="outline-light"
                  aria-label={`Agregar bloque al día ${index + 1}`}
                  onClick={() => addBlock(day.id)}
                >
                  Agregar bloque
                </Button>
              </header>
              {day.blocks.map((block, blockIndex) => (
                <TrainingBlockEditor
                  key={block.id}
                  block={block}
                  position={blockIndex + 1}
                  itemCount={day.blocks.length}
                  onMove={direction => reorderBlock(day.id, block.id, direction)}
                  onChange={changes => updateBlock(day.id, block.id, changes)}
                  onRemove={() => removeBlock(day.id, block.id)}
                />
              ))}
            </section>
          </Card.Body>
        </Card>
      ))}
    </section>
  );
};

export default TrainingDaysEditor;
