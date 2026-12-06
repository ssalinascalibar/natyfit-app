import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router'
import Header from './shared/components/header/Header'
import Footer from './shared/components/footer/Footer'
import AthleteDashboard from './features/athletes/AthleteDashboard'
import './App.css'

const App = () => {
  return (
    <>
      <Header />
      <Container as="main">
        <Routes>
          <Route path="/" element={<AthleteDashboard />} />
        </Routes>
      </Container>
      <Footer />
    </>
  )
}

export default App
