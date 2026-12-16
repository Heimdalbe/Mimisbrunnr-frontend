import { Link, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import { naam } from '../../../components/Verkiezingsmodule/helpers';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const Verkiezing = () => {
  const { verkiezingId } = useParams();
  const { data, error, isLoading } = useSWR(`verkiezingen/${verkiezingId}/rondes/pub?skip=0&take=100`, getAll, {
    refreshInterval: 5000,
  });
  const { data: mijn } = useSWR(`verkiezingen/${verkiezingId}/ownedvotes`, getAll, { refreshInterval: 5000 });

  return (
    <AsyncData loading={isLoading} error={error}>
      <div className="verkiezing">
        <Terug to="/verkiezingen" />
        <h1>Rondes</h1>
        {mijn?.volmachtGegevenAan && (
          <div className="vk-melding">Je gaf je volmacht aan {naam(mijn.volmachtGegevenAan)}.</div>
        )}
        {data?.rondes.length === 0 && <div className="vk-leeg">Er zijn nog geen rondes openbaar.</div>}
        <ul className="vk-lijst">
          {data?.rondes.map((r) => (
            <li key={r.id} className="vk-item vk-item--link">
              <Link className="vk-item-link" to={`/verkiezingen/${verkiezingId}/rondes/${r.id}`}>
                {r.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AsyncData>
  );
};

export default Verkiezing;
