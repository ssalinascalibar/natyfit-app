import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingDay } from '../../shared/models/training-day';
import TrainingDaysEditor from '../training-plans/TrainingDaysEditor';
import type { TrainingTemplate } from './models/training-template';
import './TrainingTemplateBuilder.css';

const TrainingTemplateBuilder = () => {
  const { setTrainingTemplates } = useTrainingContext();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [days, setDays] = useState<TrainingDay[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const trimmedName = name.trim();
  const invalidName = hasSubmitted && !trimmedName;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    if (event.target !== event.currentTarget) return;

    event.preventDefault();
    setHasSubmitted(true);
    if (!trimmedName) return;

    const template: TrainingTemplate = {
      id: crypto.randomUUID(),
      trainerId: '1',
      name: trimmedName,
      description,
      days,
    };

    setTrainingTemplates(previousTemplates => [...previousTemplates, template]);
    void navigate('/trainer/training-templates');
  };

  return (
    <section className="training-template-builder">
      <header className="training-template-builder-header">
        <Link to="/trainer/training-templates" className="training-template-builder-back">
          Volver a plantillas
        </Link>
        <h1>Nueva plantilla</h1>
      </header>

      <Form data-bs-theme="dark" noValidate onSubmit={handleSubmit}>
        <Card as="section" className="training-builder-card" aria-labelledby="training-template-general-title">
          <Card.Body>
            <Card.Title as="h2" id="training-template-general-title">Información general</Card.Title>
            <Form.Group controlId="training-template-builder-name">
              <Form.Label>Nombre de la plantilla</Form.Label>
              <Form.Control
                value={name}
                onChange={event => setName(event.target.value)}
                required
                isInvalid={invalidName}
                aria-invalid={invalidName}
                aria-describedby={invalidName ? 'training-template-builder-name-error' : undefined}
              />
              {invalidName && (
                <Form.Control.Feedback type="invalid" id="training-template-builder-name-error" role="alert">
                  Ingresa el nombre de la plantilla.
                </Form.Control.Feedback>
              )}
            </Form.Group>
            <Form.Group controlId="training-template-builder-description" className="mt-3">
              <Form.Label>Descripción general</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={description}
                onChange={event => setDescription(event.target.value)}
              />
            </Form.Group>
          </Card.Body>
        </Card>

        <TrainingDaysEditor days={days} setDays={setDays} />
        <Button type="submit" variant="outline-light" className="mt-3">
          Guardar plantilla
        </Button>
      </Form>
    </section>
  );
};

export default TrainingTemplateBuilder;
