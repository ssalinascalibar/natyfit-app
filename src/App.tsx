import { Container } from 'react-bootstrap'
import Header from './shared/components/header/Header'
import Footer from './shared/components/footer/Footer'
import AthleteDashboard from './features/athletes/AthleteDashboard'
import './App.css'

const App = () => {
  return (
    <>
      <Header />
      <Container as="main">
        <AthleteDashboard />
      </Container>
      <Footer />
    </>
  )
}

export default App
