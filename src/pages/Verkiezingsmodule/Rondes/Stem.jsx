import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import { post } from '../../../api/verkiezingen';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import { naam, useActie, useStemmenOver } from '../../../components/Verkiezingsmodule/helpers';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const Stem = () => {
  const { verkiezingId, rondeId, functieId } = useParams();
  const navigate = useNavigate();
  const actie = useActie();
  const [stemId, setStemId] = useState('');
  const [kandidaatId, setKandidaatId] = useState('');
  const [bezig, setBezig] = useState(false);

  const kandidaten = useSWR(
    `verkiezingen/rondes/${rondeId}/functies/${functieId}/kandidaten/pub?skip=0&take=100`,
    getAll
  );
  const functies = useSWR(`verkiezingen/rondes/${rondeId}/functies/pub?skip=0&take=100`, getAll, {
    refreshInterval: 5000,
  });
  const { over, loading, error: stemError } = useStemmenOver(verkiezingId, functieId);

  const rondeUrl = `/verkiezingen/${verkiezingId}/rondes/${rondeId}`;
  const functie = functies.data?.verkiesbareFuncties.find((f) => String(f.id) === functieId);
  const stem = over.length === 1 ? over[0] : over.find((v) => String(v.id) === stemId);

  const stemmen = async (e) => {
    e.preventDefault();
    if (!stem || !kandidaatId || !window.confirm('Stem definitief uitbrengen?')) return;
    setBezig(true);
    await actie(async () => {
      await post(`verkiezingen/${verkiezingId}/rondes/functies/${functieId}/stemmen`, {
        voterId: stem.account.id,
        kandidaatId: Number(kandidaatId),
      });
      navigate(rondeUrl);
    });
    setBezig(false);
  };

  const melding = () => {
    if (!functie?.stembaar) return 'Stemming gesloten.';
    if (over.length === 0) return 'Je hebt geen stemmen meer over voor deze functie.';
    return null;
  };
  const bericht = melding();

  return (
    <AsyncData
      loading={kandidaten.isLoading || functies.isLoading || loading}
      error={kandidaten.error || functies.error || stemError}
    >
      <div className="verkiezing">
        <Terug to={rondeUrl} />
        <h1>{functie?.name}</h1>

        {bericht && <div className="vk-melding">{bericht}</div>}

        <form className="vk-stem" onSubmit={stemmen}>
          {!bericht && over.length > 1 && (
            <label className="vk-veld">
              Wiens stem gebruik je?
              <select value={stemId} onChange={(e) => setStemId(e.target.value)} required>
                <option value="">Kies een stem</option>
                {over.map((v) => (
                  <option key={v.id} value={v.id}>
                    {naam(v.account)}
                  </option>
                ))}
              </select>
            </label>
          )}

          <fieldset className="vk-keuzes">
            <legend>{bericht ? 'Kandidaten' : 'Kies een kandidaat'}</legend>
            {kandidaten.data?.kandidaten.map((k) => (
              <label key={k.id} className={`vk-keuze${bericht ? ' vk-keuze--uit' : ''}`}>
                {!bericht && (
                  <input
                    type="radio"
                    name="kandidaat"
                    value={k.id}
                    checked={kandidaatId === String(k.id)}
                    onChange={(e) => setKandidaatId(e.target.value)}
                  />
                )}
                {k.name}
              </label>
            ))}
          </fieldset>

          {!bericht && (
            <button className="vk-knop vk-knop--primair vk-knop--breed" disabled={!stem || !kandidaatId || bezig}>
              Stem uitbrengen
            </button>
          )}
        </form>
      </div>
    </AsyncData>
  );
};

export default Stem;
