import { Link, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const Ronde = () => {
  const { verkiezingId, rondeId } = useParams();
  const { data, error, isLoading } = useSWR(`verkiezingen/rondes/${rondeId}/functies/pub?skip=0&take=100`, getAll, {
    refreshInterval: 5000,
  });

  return (
    <AsyncData loading={isLoading} error={error}>
      <div className="verkiezing">
        <Terug to={`/verkiezingen/${verkiezingId}`} />
        <h1>Functies</h1>
        {data?.verkiesbareFuncties.length === 0 && <div className="vk-leeg">Er zijn nog geen functies.</div>}
        <ul className="vk-lijst">
          {data?.verkiesbareFuncties.map((f) => (
            <li key={f.id} className="vk-item vk-item--link">
              <Link
                className="vk-item-link"
                to={`/verkiezingen/${verkiezingId}/rondes/${rondeId}/functies/${f.id}/stem`}
              >
                {f.name}
              </Link>
              {f.stembaar ? (
                <span className="vk-badge vk-badge--open">Open</span>
              ) : (
                <span className="vk-badge">Gesloten</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </AsyncData>
  );
};

export default Ronde;
