import { Link, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import { post, put, remove } from '../../../api/verkiezingen';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import BeheerLijst from '../../../components/Verkiezingsmodule/BeheerLijst';
import { useActie } from '../../../components/Verkiezingsmodule/helpers';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const AdminVerkiezing = () => {
  const { verkiezingId } = useParams();
  const actie = useActie();
  const { data, error, isLoading } = useSWR(`verkiezingen/${verkiezingId}/rondes`, getAll);

  return (
    <AsyncData loading={isLoading} error={error}>
      <div className="verkiezing">
        <Terug to="/admin/verkiezingen" />
        <h1>Rondes beheren</h1>
        <BeheerLijst
          items={data?.rondes}
          placeholder="Naam nieuwe ronde"
          onAdd={(name) => actie(() => post(`verkiezingen/${verkiezingId}/rondes`, { name }))}
          onRename={(r, name) => actie(() => put(`verkiezingen/rondes/${r.id}`, { name }))}
          onDelete={(r) => actie(() => remove(`verkiezingen/${verkiezingId}/rondes/${r.id}`))}
        >
          {(r) => (
            <>
              <label className="vk-schakelaar">
                <input
                  type="checkbox"
                  checked={r.published}
                  onChange={(e) => actie(() => put(`verkiezingen/rondes/${r.id}`, { published: e.target.checked }))}
                />
                Openbaar
              </label>
              <Link className="vk-knop" to={`/admin/verkiezingen/${verkiezingId}/rondes/${r.id}`}>
                Functies
              </Link>
            </>
          )}
        </BeheerLijst>
      </div>
    </AsyncData>
  );
};

export default AdminVerkiezing;
