import { useRef, useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import type { Athlete } from './models/athlete';
import './AthleteCreateModal.css';

interface AthleteCreateModalProps {
  show: boolean;
  onClose: () => void;
}

const emptyErrors = { firstName: '', lastName: '', email: '' };

const getLocalDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const AthleteCreateModal = ({ show, onClose }: AthleteCreateModalProps) => {
  const { athletes, setAthletes } = useTrainingContext();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState(emptyErrors);
  const emailInput = useRef<HTMLInputElement>(null);

  const closeForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setErrors(emptyErrors);
    onClose();
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const normalizedEmail = trimmedEmail.toLowerCase();
    const isValidEmail = !emailInput.current?.validity.typeMismatch
      && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const nextErrors = { ...emptyErrors };

    if (!trimmedFirstName) nextErrors.firstName = 'Ingresa el nombre.';
    if (!trimmedLastName) nextErrors.lastName = 'Ingresa el apellido.';

    if (!trimmedEmail) {
      nextErrors.email = 'Ingresa el correo electrónico.';
    } else if (!isValidEmail) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    } else if (athletes.some(athlete => athlete.email.trim().toLowerCase() === normalizedEmail)) {
      nextErrors.email = 'Ya existe un deportista con este correo electrónico.';
    }

    if (nextErrors.firstName || nextErrors.lastName || nextErrors.email) {
      setErrors(nextErrors);
      return;
    }

    const athlete: Athlete = {
      id: crypto.randomUUID(),
      trainerId: '1',
      firstName: trimmedFirstName,
      lastName: trimmedLastName,
      email: trimmedEmail,
      phone: trimmedPhone || undefined,
      role: 'athlete',
      isActive: true,
      createdAt: getLocalDate(),
    };

    setAthletes(previousAthletes => [...previousAthletes, athlete]);
    closeForm();
  };

  return (
    <Modal
      show={show}
      onHide={closeForm}
      aria-labelledby="athlete-create-title"
      className="athlete-create-modal"
      scrollable
    >
      <Modal.Header closeButton closeVariant="white" closeLabel="Cerrar">
        <Modal.Title as="h2" id="athlete-create-title">Nuevo deportista</Modal.Title>
      </Modal.Header>
      <Form id="athlete-create-form" className="athlete-create-form" noValidate onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group controlId="athlete-create-first-name">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              value={firstName}
              onChange={event => setFirstName(event.target.value)}
              autoComplete="given-name"
              required
              autoFocus
              isInvalid={Boolean(errors.firstName)}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? 'athlete-create-first-name-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="athlete-create-first-name-error" role="alert">
              {errors.firstName}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="athlete-create-last-name">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              value={lastName}
              onChange={event => setLastName(event.target.value)}
              autoComplete="family-name"
              required
              isInvalid={Boolean(errors.lastName)}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? 'athlete-create-last-name-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="athlete-create-last-name-error" role="alert">
              {errors.lastName}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="athlete-create-email">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              ref={emailInput}
              type="email"
              value={email}
              onChange={event => setEmail(event.target.value)}
              autoComplete="email"
              required
              isInvalid={Boolean(errors.email)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'athlete-create-email-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="athlete-create-email-error" role="alert">
              {errors.email}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="athlete-create-phone">
            <Form.Label>Teléfono (opcional)</Form.Label>
            <Form.Control
              type="tel"
              value={phone}
              onChange={event => setPhone(event.target.value)}
              autoComplete="tel"
            />
          </Form.Group>
        </Modal.Body>
      </Form>
      <Modal.Footer>
        <Button variant="outline-light" type="button" onClick={closeForm}>Cancelar</Button>
        <Button variant="primary" className="athlete-create-primary" type="submit" form="athlete-create-form">
          Guardar deportista
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AthleteCreateModal;
