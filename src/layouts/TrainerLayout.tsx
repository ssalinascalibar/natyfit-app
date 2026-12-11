import { Outlet } from 'react-router';
import './TrainerLayout.css';

const TrainerLayout = () => (
  <div className="trainer-layout">
    <Outlet />
  </div>
);

export default TrainerLayout;
