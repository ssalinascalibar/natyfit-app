import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingBlock } from '../../shared/models/training-block';
import type { TrainingDay } from '../../shared/models/training-day';
import type { TrainingPlan } from './models/training-plan';
import { moveItem } from './moveItem';
import type { MoveDirection } from './moveItem';
import TrainingBlockEditor from './TrainingBlockEditor';
import type { TrainingBlockChanges } from './TrainingBlockEditor';
import './TrainingPlanBuilder.css';

interface TrainingPlanFormProps {
  plan?: TrainingPlan;
}

const TrainingPlanForm = ({ plan }: TrainingPlanFormProps) => {
  const { athletes, setTrainingPlans } = useTrainingContext();
  const navigate = useNavigate();
  const [name, setName] = useState(plan?.name ?? '');
  const [athleteId, setAthleteId] = useState('');
  const [description, setDescription] = useState(plan?.description ?? '');
  const [days, setDays] = useState<TrainingDay[]>(plan?.days ?? []);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const trimmedName = name.trim();
  const associatedAthleteId = plan?.athleteId ?? athleteId;
  const selectedAthlete = associatedAthleteId
    ? athletes.find(athlete => athlete.id === associatedAthleteId)
    : undefined;
  const invalidName = hasSubmitted && !trimmedName;
  const invalidAthlete = hasSubmitted && !selectedAthlete;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    if (event.target !== event.currentTarget) return;

    event.preventDefault();
    setHasSubmitted(true);
    if (!trimmedName) return;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const date = `${year}-${month}-${day}`;
    const changes = {
      name: trimmedName,
      description,
      days,
      updatedAt: date,
    };

    if (plan) {
      setTrainingPlans(previousPlans => previousPlans.map(existingPlan => (
        existingPlan.id === plan.id && existingPlan.status === 'draft'
          ? { ...existingPlan, ...changes }
          : existingPlan
      )));
    } else {
      if (!selectedAthlete) return;

      const draft: TrainingPlan = {
        ...changes,
        id: crypto.randomUUID(),
        trainerId: selectedAthlete.trainerId,
        athleteId: selectedAthlete.id,
        status: 'draft',
        createdAt: date,
      };

      setTrainingPlans(previousPlans => [...previousPlans, draft]);
    }

    void navigate('/trainer/training-plans');
  };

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
    <section className="training-plan-builder">
      <header className="training-plan-builder-header">
        <Link to="/trainer/training-plans" className="training-plan-builder-back">
          Volver a planificaciones
        </Link>
        <h1 className="training-plan-builder-title">
          {plan ? 'Editar planificación' : 'Nueva planificación'}
        </h1>
        <p className="training-plan-builder-status">Estado: <strong>Borrador</strong></p>
      </header>

      <Form data-bs-theme="dark" noValidate onSubmit={handleSubmit}>
        <Card as="section" className="training-plan-builder-card" aria-labelledby="training-plan-general-title">
          <Card.Body>
            <Card.Title as="h2" id="training-plan-general-title">Información general</Card.Title>
            <Row className="g-3">
              <Col xs={12} md={6}>
                <Form.Group controlId="training-plan-builder-name">
                  <Form.Label>Nombre de la planificación</Form.Label>
                  <Form.Control
                    name="name"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    required
                    isInvalid={invalidName}
                    aria-invalid={invalidName}
                    aria-describedby={invalidName ? 'training-plan-builder-name-error' : undefined}
                  />
                  {invalidName && (
                    <Form.Control.Feedback type="invalid" id="training-plan-builder-name-error" role="alert">
                      Ingresa el nombre de la planificación.
                    </Form.Control.Feedback>
                  )}
                </Form.Group>
              </Col>
              <Col xs={12} md={6}>
                <Form.Group controlId="training-plan-builder-athlete">
                  <Form.Label>Deportista</Form.Label>
                  {plan ? (
                    <Form.Control
                      value={selectedAthlete
                        ? `${selectedAthlete.firstName} ${selectedAthlete.lastName}`
                        : 'Deportista no encontrado'}
                      readOnly
                    />
                  ) : (
                    <>
                      <Form.Select
                        name="athleteId"
                        value={athleteId}
                        onChange={event => setAthleteId(event.target.value)}
                        required
                        isInvalid={invalidAthlete}
                        aria-invalid={invalidAthlete}
                        aria-describedby={invalidAthlete ? 'training-plan-builder-athlete-error' : undefined}
                      >
                        <option value="">
                          {athletes.length === 0 ? 'No hay deportistas registrados' : 'Selecciona un deportista'}
                        </option>
                        {athletes.map(athlete => (
                          <option key={athlete.id} value={athlete.id}>
                            {`${athlete.firstName} ${athlete.lastName}${athlete.isActive ? '' : ' (Inactivo)'}`}
                          </option>
                        ))}
                      </Form.Select>
                      {invalidAthlete && (
                        <Form.Control.Feedback type="invalid" id="training-plan-builder-athlete-error" role="alert">
                          {athleteId ? 'El deportista seleccionado ya no está disponible.' : 'Selecciona un deportista.'}
                        </Form.Control.Feedback>
                      )}
                    </>
                  )}
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="training-plan-builder-description">
                  <Form.Label>Descripción general</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="description"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <section className="training-plan-builder-days" aria-labelledby="training-plan-days-title">
          <header className="training-plan-builder-days-header">
            <h2 id="training-plan-days-title">Días de entrenamiento</h2>
            <Button type="button" variant="outline-light" onClick={addDay}>
              Agregar día
            </Button>
          </header>
          {days.length === 0 && <p className="training-plan-builder-days-empty">Aún no hay días de entrenamiento.</p>}
          {days.map((day, index) => (
            <Card
              key={day.id}
              as="section"
              className="training-plan-builder-card"
              aria-labelledby={`training-plan-day-${day.id}-title`}
            >
              <Card.Body>
                <header className="training-plan-builder-days-header">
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
                <section className="training-plan-builder-blocks" aria-labelledby={`training-plan-day-${day.id}-blocks`}>
                  <header className="training-plan-builder-blocks-header">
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
        <Button type="submit" variant="outline-light" className="mt-3">
          {plan ? 'Guardar cambios' : 'Guardar borrador'}
        </Button>
      </Form>
    </section>
  );
};

const TrainingPlanBuilder = () => {
  const { planId } = useParams();
  const { trainingPlans } = useTrainingContext();

  if (planId === undefined) return <TrainingPlanForm key="new" />;

  const plan = trainingPlans.find(plan => plan.id === planId);

  if (plan?.status !== 'draft') {
    return (
      <section className="training-plan-builder">
        <header className="training-plan-builder-header">
          <Link to="/trainer/training-plans" className="training-plan-builder-back">
            Volver a planificaciones
          </Link>
          <h1 className="training-plan-builder-title">Editar planificación</h1>
        </header>
        <p>{plan ? 'Solo se pueden editar planificaciones en borrador.' : 'Planificación no encontrada.'}</p>
      </section>
    );
  }

  return <TrainingPlanForm key={`edit-${plan.id}`} plan={plan} />;
};

export default TrainingPlanBuilder;
