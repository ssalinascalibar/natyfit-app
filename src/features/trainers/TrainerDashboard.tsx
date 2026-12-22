import { Card, Col, Row } from 'react-bootstrap';
import athletesData from '../../data/athletes.json';
import exercisesData from '../../data/exercises.json';
import trainingPlansData from '../../data/training-plans.json';
import type { Athlete } from '../athletes/models/athlete';
import type { Exercise } from '../exercises/models/exercise';
import type { TrainingPlan } from '../training-plans/models/training-plan';
import './TrainerDashboard.css';

const TrainerDashboard = () => {
  const athletes: Athlete[] = athletesData;
  const exercises: Exercise[] = exercisesData;
  const trainingPlans = trainingPlansData as TrainingPlan[];

  const summaryCards = [
    {
      title: 'Deportistas',
      count: athletes.length,
    },
    {
      title: 'Ejercicios en biblioteca',
      count: exercises.length,
    },
    {
      title: 'Planificaciones activas',
      count: trainingPlans.filter(plan => plan.status === 'active').length,
    },
    {
      title: 'Planificaciones en borrador',
      count: trainingPlans.filter(plan => plan.status === 'draft').length,
    },
  ];

  return (
    <section className="trainer-dashboard">
      <h1 className="trainer-dashboard-greeting">
        Hola, <span className="trainer-dashboard-name">Naty</span>
      </h1>
      <p className="trainer-dashboard-welcome">
        Bienvenida a tu panel de administración
      </p>
      <Row xs={1} md={2} xl={4} className="g-3">
        {summaryCards.map(summary => (
          <Col key={summary.title}>
            <Card as="article" className="trainer-dashboard-summary-card">
              <Card.Body className="trainer-dashboard-summary-body">
                <Card.Title as="h2" className="trainer-dashboard-summary-title">
                  {summary.title}
                </Card.Title>
                <p className="trainer-dashboard-summary-count">{summary.count}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default TrainerDashboard;
