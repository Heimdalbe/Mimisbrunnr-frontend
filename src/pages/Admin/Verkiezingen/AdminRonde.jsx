import { useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import { post, put, remove } from '../../../api/verkiezingen';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import BeheerLijst from '../../../components/Verkiezingsmodule/BeheerLijst';
import { naam, useActie } from '../../../components/Verkiezingsmodule/helpers';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const Kandidaten = ({ verkiezingId, functieId }) => {
  const actie = useActie();
  const url = `verkiezingen/rondes/functies/${functieId}`;
  const { data: functie } = useSWR(url, getAll, { refreshInterval: 5000 });
  const { data: gestemd } = useSWR(`${url}/gestemd`, getAll, { refreshInterval: 5000 });
  const { data: stemmers } = useSWR(`verkiezingen/${verkiezingId}/voters`, getAll);
  const nogNiet = gestemd && stemmers ? stemmers.voters.filter((v) => !gestemd.accountIds.includes(v.account.id)) : [];
  const aantalGestemd = gestemd?.accountIds.length ?? 0;
  const totaal = stemmers?.total ?? 0;

  return (
    <div className="vk-blok">
      <div className="vk-stand">
        <span>
          Gestemd: {aantalGestemd} / {totaal}
        </span>
        <progress value={aantalGestemd} max={totaal || 1} />
      </div>

      <details className="vk-details">
        <summary>Nog niet gestemd ({nogNiet.length})</summary>
        <ul className="vk-plat">
          {nogNiet.map((v) => (
            <li key={v.id}>
              {naam(v.account)}
              {v.volmacht && ` (volmacht bij ${naam(v.volmacht)})`}
            </li>
          ))}
        </ul>
      </details>

      <h3>Kandidaten</h3>
      <BeheerLijst
        items={functie?.kandidaten}
        placeholder="Naam nieuwe kandidaat"
        onAdd={(name) => actie(() => post(`${url}/kandidaten`, { name }))}
        onRename={(k, name) => actie(() => put(`verkiezingen/rondes/functies/kandidaten/${k.id}`, { name }))}
        onDelete={(k) => actie(() => remove(`verkiezingen/rondes/functies/${functieId}/kandidaten/${k.id}`))}
      >
        {(k) => (
          <span className="vk-teller">
            {k.aantalStemmen} {k.aantalStemmen === 1 ? 'stem' : 'stemmen'}
          </span>
        )}
      </BeheerLijst>
    </div>
  );
};

const AdminRonde = () => {
  const { verkiezingId, rondeId } = useParams();
  const actie = useActie();
  const { data, error, isLoading } = useSWR(`verkiezingen/rondes/${rondeId}/functies`, getAll);

  return (
    <AsyncData loading={isLoading} error={error}>
      <div className="verkiezing">
        <Terug to={`/admin/verkiezingen/${verkiezingId}`} />
        <h1>Functies en kandidaten</h1>
        <BeheerLijst
          items={data?.verkiesbareFuncties}
          placeholder="Naam nieuwe functie"
          onAdd={(name) => actie(() => post(`verkiezingen/rondes/${rondeId}/functies`, { name }))}
          onRename={(f, name) => actie(() => put(`verkiezingen/rondes/functies/${f.id}`, { name }))}
          onDelete={(f) => actie(() => remove(`verkiezingen/rondes/${rondeId}/functies/${f.id}`))}
          blok={(f) => <Kandidaten verkiezingId={verkiezingId} functieId={f.id} />}
        >
          {(f) => (
            <label className="vk-schakelaar">
              <input
                type="checkbox"
                checked={f.stembaar}
                onChange={(e) =>
                  actie(() => put(`verkiezingen/rondes/functies/${f.id}`, { stembaar: e.target.checked }))
                }
              />
              Stembaar
            </label>
          )}
        </BeheerLijst>
      </div>
    </AsyncData>
  );
};

export default AdminRonde;
