import { Table } from 'react-bootstrap';
import { useTrainingContext } from '../../context/TrainingContext';
import { getEffectiveMembershipStatus } from './membershipStatus';
import './MembershipsPage.css';

const statusLabels = {
  active: 'Activa',
  suspended: 'Suspendida',
  expired: 'Vencida',
  upcoming: 'Aún no comienza',
};

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
};

const MembershipsPage = () => {
  const { athletes, memberships } = useTrainingContext();
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const today = `${now.getFullYear()}-${month}-${day}`;
  const sortedMemberships = [...memberships].sort((first, second) => second.startDate.localeCompare(first.startDate));

  return (
    <section className="memberships-page" aria-labelledby="memberships-title">
      <h1 id="memberships-title" className="memberships-title">Membresías</h1>
      {sortedMemberships.length === 0 ? (
        <p className="memberships-empty">No hay membresías registradas.</p>
      ) : (
        <Table responsive className="memberships-table" aria-labelledby="memberships-title">
          <thead>
            <tr>
              <th scope="col">Deportista</th>
              <th scope="col">Fecha de inicio</th>
              <th scope="col">Fecha de vencimiento</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>
          <tbody>
            {sortedMemberships.map(membership => {
              const athlete = athletes.find(athlete => athlete.id === membership.athleteId);
              const athleteName = athlete ? `${athlete.firstName} ${athlete.lastName}` : 'Deportista no encontrado';
              const status = getEffectiveMembershipStatus(membership, today);

              return (
                <tr key={membership.id}>
                  <th scope="row">{athleteName}</th>
                  <td><time dateTime={membership.startDate}>{formatDate(membership.startDate)}</time></td>
                  <td><time dateTime={membership.endDate}>{formatDate(membership.endDate)}</time></td>
                  <td className={status === 'active' ? 'memberships-active' : undefined}>{statusLabels[status]}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </section>
  );
};

export default MembershipsPage;
