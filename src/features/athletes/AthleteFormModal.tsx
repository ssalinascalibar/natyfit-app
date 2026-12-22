import { useRef, useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import type { Athlete } from './models/athlete';
import './AthleteFormModal.css';

interface AthleteFormModalProps {
  athlete?: Athlete;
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

const AthleteFormModal = ({ athlete, onClose }: AthleteFormModalProps) => {
  const { athletes, setAthletes } = useTrainingContext();
  const [firstName, setFirstName] = useState(athlete?.firstName ?? '');
  const [lastName, setLastName] = useState(athlete?.lastName ?? '');
  const [email, setEmail] = useState(athlete?.email ?? '');
  const [phone, setPhone] = useState(athlete?.phone ?? '');
  const [isActive, setIsActive] = useState(athlete?.isActive ?? true);
  const [errors, setErrors] = useState(emptyErrors);
  const emailInput = useRef<HTMLInputElement>(null);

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
    } else if (athletes.some(existingAthlete => (
      existingAthlete.id !== athlete?.id && existingAthlete.email.trim().toLowerCase() === normalizedEmail
    ))) {
      nextErrors.email = 'Ya existe un deportista con este correo electrónico.';
    }

    if (nextErrors.firstName || nextErrors.lastName || nextErrors.email) {
      setErrors(nextErrors);
      return;
    }

    const athleteDetails = {
      firstName: trimmedFirstName,
      lastName: trimmedLastName,
      email: trimmedEmail,
      phone: trimmedPhone || undefined,
      isActive,
    };

    if (athlete) {
      setAthletes(previousAthletes => previousAthletes.map(existingAthlete => (
        existingAthlete.id === athlete.id ? { ...existingAthlete, ...athleteDetails } : existingAthlete
      )));
    } else {
      const newAthlete: Athlete = {
        ...athleteDetails,
        id: crypto.randomUUID(),
        trainerId: '1',
        role: 'athlete',
        createdAt: getLocalDate(),
      };

      setAthletes(previousAthletes => [...previousAthletes, newAthlete]);
    }

    onClose();
  };

  return (
    <Modal
      show
      onHide={onClose}
      aria-labelledby="athlete-form-title"
      className="athlete-form-modal"
      scrollable
    >
      <Modal.Header closeButton closeVariant="white" closeLabel="Cerrar">
        <Modal.Title as="h2" id="athlete-form-title">
          {athlete ? 'Editar deportista' : 'Nuevo deportista'}
        </Modal.Title>
      </Modal.Header>
      <Form id="athlete-form" className="athlete-form-fields" noValidate onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group controlId="athlete-form-first-name">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              value={firstName}
              onChange={event => setFirstName(event.target.value)}
              autoComplete="given-name"
              required
              autoFocus
              isInvalid={Boolean(errors.firstName)}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? 'athlete-form-first-name-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="athlete-form-first-name-error" role="alert">
              {errors.firstName}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="athlete-form-last-name">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              value={lastName}
              onChange={event => setLastName(event.target.value)}
              autoComplete="family-name"
              required
              isInvalid={Boolean(errors.lastName)}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? 'athlete-form-last-name-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="athlete-form-last-name-error" role="alert">
              {errors.lastName}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="athlete-form-email">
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
              aria-describedby={errors.email ? 'athlete-form-email-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="athlete-form-email-error" role="alert">
              {errors.email}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="athlete-form-phone">
            <Form.Label>Teléfono (opcional)</Form.Label>
            <Form.Control
              type="tel"
              value={phone}
              onChange={event => setPhone(event.target.value)}
              autoComplete="tel"
            />
          </Form.Group>
          {athlete && (
            <Form.Check
              type="switch"
              id="athlete-form-active"
              label="Deportista activo"
              checked={isActive}
              onChange={event => setIsActive(event.target.checked)}
            />
          )}
        </Modal.Body>
      </Form>
      <Modal.Footer>
        <Button variant="outline-light" type="button" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" className="athlete-form-primary" type="submit" form="athlete-form">
          {athlete ? 'Guardar cambios' : 'Guardar deportista'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AthleteFormModal;
