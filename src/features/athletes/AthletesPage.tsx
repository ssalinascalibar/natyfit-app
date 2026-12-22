import { Table } from 'react-bootstrap';
import athletesData from '../../data/athletes.json';
import type { Athlete } from './models/athlete';
import './AthletesPage.css';

const athletes: Athlete[] = athletesData;

const AthletesPage = () => (
  <section className="athletes-page">
    <h1 id="athletes-page-title" className="athletes-page-title">
      Deportistas
    </h1>
    {athletes.length === 0 ? (
      <p className="athletes-page-empty">No hay deportistas registrados.</p>
    ) : (
      <Table
        responsive
        className="athletes-page-table"
        aria-labelledby="athletes-page-title"
      >
        <thead>
          <tr>
            <th scope="col">Nombre completo</th>
            <th scope="col">Correo electrónico</th>
            <th scope="col">Teléfono</th>
            <th scope="col">Estado</th>
          </tr>
        </thead>
        <tbody>
          {athletes.map(athlete => (
            <tr key={athlete.id}>
              <th scope="row">{athlete.firstName} {athlete.lastName}</th>
              <td>{athlete.email}</td>
              <td>{athlete.phone?.trim() || '—'}</td>
              <td>
                {athlete.isActive ? (
                  <span className="athletes-page-status-active">Activo</span>
                ) : (
                  'Inactivo'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    )}
  </section>
);

export default AthletesPage;
