import { Card, Button as BootstrapButton } from 'react-bootstrap'
import type { ButtonProps } from 'react-bootstrap'
import type { BsPrefixRefForwardingComponent } from 'react-bootstrap/esm/helpers'
import { Link } from 'react-router'
import type { TrainingPlan } from '../training-plans/models/training-plan'
import './TrainingPlanCard.css'

// The installed Button types restrict "as" to HTML tags.
const Button = BootstrapButton as BsPrefixRefForwardingComponent<
  'button',
  Omit<ButtonProps, 'as'>
>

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
        <Button
          as={Link}
          to={`/training-plans/${plan.id}`}
          className="training-plan-card-button"
        >
          Ver planificación
        </Button>
      </Card.Body>
    </Card>
  )
}

export default TrainingPlanCard
