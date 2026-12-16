import { Link } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';
import Terug from '../../../components/Verkiezingsmodule/Terug';

const Verkiezingen = () => {
  const { data, error, isLoading } = useSWR('verkiezingen/pub?skip=0&take=100', getAll);

  return (
    <AsyncData loading={isLoading} error={error}>
      <div className="verkiezing">
        <Terug to="/account" />
        <h1>Verkiezingen</h1>
        {data?.verkiezingen.length === 0 && <div className="vk-leeg">Er zijn momenteel geen verkiezingen.</div>}
        <ul className="vk-lijst">
          {data?.verkiezingen.map((v) => (
            <li key={v.id} className="vk-item vk-item--link">
              <Link className="vk-item-link" to={`/verkiezingen/${v.id}`}>
                {v.name}
              </Link>
              <span className="vk-item-meta">{v.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </AsyncData>
  );
};

export default Verkiezingen;
