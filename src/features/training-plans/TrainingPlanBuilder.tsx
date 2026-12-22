import { useState } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router';
import { useTrainingContext } from '../../context/TrainingContext';
import './TrainingPlanBuilder.css';

const TrainingPlanBuilder = () => {
  const { athletes } = useTrainingContext();
  const [name, setName] = useState('');
  const [athleteId, setAthleteId] = useState('');
  const [description, setDescription] = useState('');

  return (
    <section className="training-plan-builder">
      <header className="training-plan-builder-header">
        <Link to="/trainer/training-plans" className="training-plan-builder-back">
          Volver a planificaciones
        </Link>
        <h1 className="training-plan-builder-title">Nueva planificación</h1>
        <p className="training-plan-builder-status">Estado: <strong>Borrador</strong></p>
      </header>

      <Form data-bs-theme="dark" onSubmit={event => event.preventDefault()}>
        <Card as="section" className="training-plan-builder-card" aria-labelledby="training-plan-general-title">
          <Card.Body>
            <Card.Title as="h2" id="training-plan-general-title">Información general</Card.Title>
            <Row className="g-3">
              <Col xs={12} md={6}>
                <Form.Group controlId="training-plan-builder-name">
                  <Form.Label>Nombre de la planificación</Form.Label>
                  <Form.Control name="name" value={name} onChange={event => setName(event.target.value)} />
                </Form.Group>
              </Col>
              <Col xs={12} md={6}>
                <Form.Group controlId="training-plan-builder-athlete">
                  <Form.Label>Deportista</Form.Label>
                  <Form.Select name="athleteId" value={athleteId} onChange={event => setAthleteId(event.target.value)}>
                    <option value="">
                      {athletes.length === 0 ? 'No hay deportistas registrados' : 'Selecciona un deportista'}
                    </option>
                    {athletes.map(athlete => (
                      <option key={athlete.id} value={athlete.id}>
                        {`${athlete.firstName} ${athlete.lastName}${athlete.isActive ? '' : ' (Inactivo)'}`}
                      </option>
                    ))}
                  </Form.Select>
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
      </Form>
    </section>
  );
};

export default TrainingPlanBuilder;
