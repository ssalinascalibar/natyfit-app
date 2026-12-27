import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingDay } from '../../shared/models/training-day';
import type { TrainingTemplate } from '../training-templates/models/training-template';
import type { TrainingPlan } from './models/training-plan';
import TrainingDaysEditor from './TrainingDaysEditor';
import './TrainingPlanBuilder.css';

interface TrainingPlanFormProps {
  plan?: TrainingPlan;
  template?: TrainingTemplate;
  initialAthleteId?: string;
}

const copyTrainingDays = (days: TrainingDay[]): TrainingDay[] => (
  days.map(day => ({
    ...day,
    id: crypto.randomUUID(),
    blocks: day.blocks.map(block => ({
      ...block,
      id: crypto.randomUUID(),
      exercises: block.exercises.map(exercise => ({
        ...exercise,
        id: crypto.randomUUID(),
      })),
    })),
  }))
);

const TrainingPlanForm = ({ plan, template, initialAthleteId }: TrainingPlanFormProps) => {
  const { athletes, setTrainingPlans } = useTrainingContext();
  const navigate = useNavigate();
  const [name, setName] = useState(plan?.name ?? template?.name ?? '');
  const [athleteId, setAthleteId] = useState<string | null>(plan?.athleteId ?? initialAthleteId ?? null);
  const [description, setDescription] = useState(plan?.description ?? template?.description ?? '');
  const [days, setDays] = useState<TrainingDay[]>(() => {
    if (template) return copyTrainingDays(template.days);

    return plan?.days ?? [];
  });
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const trimmedName = name.trim();
  const selectedAthlete = athleteId
    ? athletes.find(athlete => athlete.id === athleteId)
    : undefined;
  const invalidName = hasSubmitted && !trimmedName;
  let athleteError = '';
  if (!selectedAthlete) {
    if (athleteId !== null) {
      athleteError = 'El deportista indicado no está disponible. Selecciona un deportista de la lista.';
    } else if (hasSubmitted) {
      athleteError = 'Selecciona un deportista.';
    }
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    if (event.target !== event.currentTarget) return;

    event.preventDefault();
    setHasSubmitted(true);
    if (!trimmedName || !selectedAthlete) return;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const date = `${year}-${month}-${day}`;
    const changes = {
      athleteId: selectedAthlete.id,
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
      const draft: TrainingPlan = {
        ...changes,
        id: crypto.randomUUID(),
        trainerId: selectedAthlete.trainerId,
        status: 'draft',
        createdAt: date,
      };

      setTrainingPlans(previousPlans => [...previousPlans, draft]);
    }

    void navigate('/trainer/training-plans');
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
        {template && (
          <p className="training-plan-builder-source">
            Creada a partir de la plantilla <strong>{template.name}</strong>.
          </p>
        )}
      </header>

      <Form data-bs-theme="dark" noValidate onSubmit={handleSubmit}>
        <Card as="section" className="training-builder-card" aria-labelledby="training-plan-general-title">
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
                  <Form.Select
                    name="athleteId"
                    value={selectedAthlete?.id ?? ''}
                    onChange={event => setAthleteId(event.target.value || null)}
                    required
                    isInvalid={Boolean(athleteError)}
                    aria-invalid={Boolean(athleteError)}
                    aria-describedby={athleteError ? 'training-plan-builder-athlete-error' : undefined}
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
                  {athleteError && (
                    <Form.Control.Feedback type="invalid" id="training-plan-builder-athlete-error" role="alert">
                      {athleteError}
                    </Form.Control.Feedback>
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

        <TrainingDaysEditor days={days} setDays={setDays} />
        <Button type="submit" variant="outline-light" className="mt-3">
          {plan ? 'Guardar cambios' : 'Guardar borrador'}
        </Button>
      </Form>
    </section>
  );
};

const TrainingPlanBuilder = () => {
  const { planId } = useParams();
  const [searchParams] = useSearchParams();
  const { trainingPlans, trainingTemplates } = useTrainingContext();

  if (planId === undefined) {
    const templateId = searchParams.get('templateId');
    const initialAthleteId = searchParams.get('athleteId') ?? undefined;

    const template = trainingTemplates.find(template => template.id === templateId);

    if (templateId !== null && !template) {
      return (
        <section className="training-plan-builder">
          <header className="training-plan-builder-header">
            <Link to="/trainer/training-templates" className="training-plan-builder-back">
              Volver a plantillas
            </Link>
            <h1 className="training-plan-builder-title">Plantilla no encontrada</h1>
          </header>
        </section>
      );
    }

    return (
      <TrainingPlanForm
        key={`new-${JSON.stringify([templateId, initialAthleteId])}`}
        template={template}
        initialAthleteId={initialAthleteId}
      />
    );
  }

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
