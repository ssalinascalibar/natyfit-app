import { Container, Row, Col } from 'react-bootstrap'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="app-footer">
      <Container>
        <Row>
          <Col>
            <p className="app-footer-copyright">© {currentYear} NatyFit App</p>
            <p className="app-footer-description">
              Entrenamiento y planificación deportiva
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
