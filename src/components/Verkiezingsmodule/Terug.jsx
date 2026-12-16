import { Link } from 'react-router-dom';

const Terug = ({ to }) => (
  <div className="vk-terug">
    <Link to={to}>← Terug</Link>
  </div>
);

export default Terug;
