import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import type { TrainingDay } from '../../shared/models/training-day';
import TrainingDaysEditor from '../training-plans/TrainingDaysEditor';
import type { TrainingTemplate } from './models/training-template';
import './TrainingTemplateBuilder.css';

interface TrainingTemplateFormProps {
  template?: TrainingTemplate;
}

const TrainingTemplateForm = ({ template }: TrainingTemplateFormProps) => {
  const { setTrainingTemplates } = useTrainingContext();
  const navigate = useNavigate();
  const [name, setName] = useState(template?.name ?? '');
  const [description, setDescription] = useState(template?.description ?? '');
  const [days, setDays] = useState<TrainingDay[]>(template?.days ?? []);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const trimmedName = name.trim();
  const invalidName = hasSubmitted && !trimmedName;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    if (event.target !== event.currentTarget) return;

    event.preventDefault();
    setHasSubmitted(true);
    if (!trimmedName) return;

    const changes = { name: trimmedName, description, days };

    if (template) {
      setTrainingTemplates(previousTemplates => previousTemplates.map(existingTemplate => (
        existingTemplate.id === template.id ? { ...existingTemplate, ...changes } : existingTemplate
      )));
    } else {
      const newTemplate: TrainingTemplate = {
        ...changes,
        id: crypto.randomUUID(),
        trainerId: '1',
      };

      setTrainingTemplates(previousTemplates => [...previousTemplates, newTemplate]);
    }
    void navigate('/trainer/training-templates');
  };

  return (
    <section className="training-template-builder">
      <header className="training-template-builder-header">
        <Link to="/trainer/training-templates" className="training-template-builder-back">
          Volver a plantillas
        </Link>
        <h1>{template ? 'Editar plantilla' : 'Nueva plantilla'}</h1>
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
          {template ? 'Guardar cambios' : 'Guardar plantilla'}
        </Button>
      </Form>
    </section>
  );
};

const TrainingTemplateBuilder = () => {
  const { templateId } = useParams();
  const { trainingTemplates } = useTrainingContext();

  if (templateId === undefined) return <TrainingTemplateForm key="new" />;

  const template = trainingTemplates.find(template => template.id === templateId);

  if (!template) {
    return (
      <section className="training-template-builder">
        <header className="training-template-builder-header">
          <Link to="/trainer/training-templates" className="training-template-builder-back">
            Volver a plantillas
          </Link>
          <h1>Plantilla no encontrada</h1>
        </header>
      </section>
    );
  }

  return <TrainingTemplateForm key={`edit-${template.id}`} template={template} />;
};

export default TrainingTemplateBuilder;
