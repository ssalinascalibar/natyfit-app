import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router'
import './Header.css'

const Header = () => {
  return (
    <header className="app-header">
      <Container>
        <Row className="align-items-center gy-2">
          <Col xs={12} sm>
            <Link to="/" className="app-header-brand">
              <span className="app-header-brand-primary">Naty</span><span>Fit</span>
            </Link>
          </Col>
          <Col as="nav" xs={12} sm="auto" aria-label="Navegación principal">
            <Link to="/trainer" className="app-header-trainer-link">
              Panel entrenadora
            </Link>
          </Col>
        </Row>
      </Container>
    </header>
  )
}

export default Header
