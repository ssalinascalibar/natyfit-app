import { Container, Row, Col } from 'react-bootstrap'
import './Header.css'

const Header = () => {
  return (
    <header className="app-header">
      <Container>
        <Row>
          <Col>
            <p className="app-header-brand">
              <span className="app-header-brand-primary">Naty</span><span>Fit</span>
            </p>
          </Col>
        </Row>
      </Container>
    </header>
  )
}

export default Header
