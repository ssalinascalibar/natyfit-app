import { Card, Button } from 'react-bootstrap'
import type { TrainingPlan } from '../training-plans/models/training-plan'
import './TrainingPlanCard.css'

interface TrainingPlanCardProps {
  plan: TrainingPlan
}

const TrainingPlanCard = ({ plan }: TrainingPlanCardProps) => {
  return (
    <Card as="article" className="training-plan-card">
      <Card.Body className="training-plan-card-body">
        <Card.Title as="h3" className="training-plan-card-title">
          Planificación actual
        </Card.Title>
        <p className="training-plan-card-detail">
          Estado: <span className="training-plan-card-status">Activa</span>
        </p>
        <p className="training-plan-card-name">{plan.name}</p>
        <p className="training-plan-card-detail">
          {plan.days.length} {plan.days.length === 1 ? 'día' : 'días'} por semana
        </p>
        <p className="training-plan-card-detail">Entrenadora: Naty</p>
        <Button className="training-plan-card-button" disabled>
          Ver planificación
        </Button>
      </Card.Body>
    </Card>
  )
}

export default TrainingPlanCard
