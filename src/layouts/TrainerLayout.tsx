import { useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { NavLink, Outlet } from 'react-router';
import './TrainerLayout.css';

const TrainerLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="trainer-layout">
      <Row className="g-4">
        <Col xs={12} lg={3}>
          <button
            type="button"
            className="trainer-menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="trainer-navigation"
            onClick={() => setIsMenuOpen(previousIsOpen => !previousIsOpen)}
          >
            {isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          </button>
          <nav
            id="trainer-navigation"
            className={`trainer-navigation${isMenuOpen ? ' is-open' : ''}`}
            aria-label="Navegación de la entrenadora"
          >
            <ul className="trainer-navigation-list">
              <li>
                <NavLink
                  to="/trainer"
                  end
                  className="trainer-navigation-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/trainer/athletes"
                  className="trainer-navigation-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Deportistas
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/trainer/exercises"
                  className="trainer-navigation-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Ejercicios
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/trainer/training-templates"
                  className="trainer-navigation-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Plantillas
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/trainer/training-plans"
                  className="trainer-navigation-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Planificaciones
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/trainer/memberships"
                  className="trainer-navigation-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Membresías
                </NavLink>
              </li>
            </ul>
          </nav>
        </Col>
        <Col xs={12} lg={9}>
          <Outlet />
        </Col>
      </Row>
    </div>
  );
};

export default TrainerLayout;
