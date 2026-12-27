import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router'
import Header from './shared/components/header/Header'
import Footer from './shared/components/footer/Footer'
import TrainerLayout from './layouts/TrainerLayout'
import AthleteDashboard from './features/athletes/AthleteDashboard'
import AthleteDetail from './features/athletes/AthleteDetail'
import AthletesPage from './features/athletes/AthletesPage'
import ExercisesPage from './features/exercises/ExercisesPage'
import MembershipsPage from './features/memberships/MembershipsPage'
import TrainerDashboard from './features/trainers/TrainerDashboard'
import TrainingPlanBuilder from './features/training-plans/TrainingPlanBuilder'
import TrainingPlanDetail from './features/training-plans/TrainingPlanDetail'
import TrainerTrainingPlanDetail from './features/training-plans/TrainerTrainingPlanDetail'
import TrainingPlansPage from './features/training-plans/TrainingPlansPage'
import TrainingTemplateDetail from './features/training-templates/TrainingTemplateDetail'
import TrainingTemplateBuilder from './features/training-templates/TrainingTemplateBuilder'
import TrainingTemplatesPage from './features/training-templates/TrainingTemplatesPage'
import './App.css'

const App = () => {
  return (
    <>
      <Header />
      <Container as="main">
        <Routes>
          <Route path="/" element={<AthleteDashboard />} />
          <Route
            path="/training-plans/:planId"
            element={<TrainingPlanDetail />}
          />
          <Route path="/trainer" element={<TrainerLayout />}>
            <Route index element={<TrainerDashboard />} />
            <Route path="athletes" element={<AthletesPage />} />
            <Route path="athletes/:athleteId" element={<AthleteDetail />} />
            <Route path="exercises" element={<ExercisesPage />} />
            <Route path="memberships" element={<MembershipsPage />} />
            <Route path="training-templates" element={<TrainingTemplatesPage />} />
            <Route path="training-templates/new" element={<TrainingTemplateBuilder />} />
            <Route path="training-templates/:templateId" element={<TrainingTemplateDetail />} />
            <Route path="training-templates/:templateId/edit" element={<TrainingTemplateBuilder />} />
            <Route path="training-plans" element={<TrainingPlansPage />} />
            <Route path="training-plans/new" element={<TrainingPlanBuilder />} />
            <Route path="training-plans/:planId" element={<TrainerTrainingPlanDetail />} />
            <Route path="training-plans/:planId/edit" element={<TrainingPlanBuilder />} />
          </Route>
        </Routes>
      </Container>
      <Footer />
    </>
  )
}

export default App
