import { useState } from 'react';
import { Link } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import { post, put, remove } from '../../../api/verkiezingen';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import BeheerLijst from '../../../components/Verkiezingsmodule/BeheerLijst';
import { useActie } from '../../../components/Verkiezingsmodule/helpers';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const AdminVerkiezingen = () => {
  const actie = useActie();
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const { data, error, isLoading } = useSWR('verkiezingen', getAll);

  return (
    <AsyncData loading={isLoading} error={error}>
      <div className="verkiezing">
        <Terug to="/account" />
        <h1>Verkiezingen beheren</h1>
        <BeheerLijst
          items={data?.verkiezingen}
          placeholder="Naam nieuwe verkiezing"
          extra={
            <label className="vk-veld vk-veld--datum">
              Datum
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
          }
          onAdd={(name) => actie(() => post('verkiezingen', { name, date }))}
          onRename={(v, name) => actie(() => put(`verkiezingen/${v.id}`, { name }))}
          onDelete={(v) => actie(() => remove(`verkiezingen/${v.id}`))}
        >
          {(v) => (
            <>
              <label className="vk-schakelaar">
                <input
                  type="checkbox"
                  checked={v.published}
                  onChange={(e) => actie(() => put(`verkiezingen/${v.id}`, { published: e.target.checked }))}
                />
                Openbaar
              </label>
              <Link className="vk-knop" to={`/admin/verkiezingen/${v.id}`}>
                Rondes
              </Link>
              <Link className="vk-knop" to={`/admin/verkiezingen/${v.id}/stemmers`}>
                Stemmers
              </Link>
            </>
          )}
        </BeheerLijst>
      </div>
    </AsyncData>
  );
};

export default AdminVerkiezingen;
