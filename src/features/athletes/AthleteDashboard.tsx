import TrainingPlanCard from './TrainingPlanCard'
import './AthleteDashboard.css'

const AthleteDashboard = () => {
  return (
    <section className="athlete-dashboard">
      <h1 className="athlete-dashboard-greeting">
        Hola, <span className="athlete-dashboard-name">Sebastián</span>
      </h1>
      <p className="athlete-dashboard-welcome">
        Bienvenido a tu espacio de entrenamiento
      </p>
      <h2 className="athlete-dashboard-title">Mi entrenamiento</h2>
      <TrainingPlanCard />
    </section>
  )
}

export default AthleteDashboard
