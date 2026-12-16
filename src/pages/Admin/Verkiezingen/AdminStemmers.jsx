import { useState } from 'react';
import { useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import { post, remove } from '../../../api/verkiezingen';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Terug from '../../../components/Verkiezingsmodule/Terug';
import { naam, useActie } from '../../../components/Verkiezingsmodule/helpers';
import '../../../components/Verkiezingsmodule/Verkiezingsmodule.css';

const AdminStemmers = () => {
  const { verkiezingId } = useParams();
  const actie = useActie();
  const [bezig, setBezig] = useState(false);
  const accounts = useSWR('accounts', getAll);
  const stemmers = useSWR(`verkiezingen/${verkiezingId}/voters`, getAll);
  const voters = stemmers.data?.voters ?? [];

  const wijzig = async (wijziging) => {
    setBezig(true);
    await actie(wijziging);
    setBezig(false);
  };

  const verwijder = (rij) => remove(`verkiezingen/${verkiezingId}/voters/${rij.id}`);
  const voegToe = (voterId) => post(`verkiezingen/${verkiezingId}/voters`, { voterId });

  const geefVolmacht = (accountId, rij, volmachtId) =>
    wijzig(async () => {
      if (rij) await verwijder(rij);
      if (volmachtId) {
        await post(`verkiezingen/${verkiezingId}/volmacht`, { voterId: accountId, volmachtId: Number(volmachtId) });
      }
    });

  const kanOntvangen = (account) => !voters.find((v) => v.account.id === account.id)?.volmacht;

  return (
    <AsyncData loading={accounts.isLoading || stemmers.isLoading} error={accounts.error || stemmers.error}>
      <div className="verkiezing">
        <Terug to="/admin/verkiezingen" />
        <h1>Stemmers en volmachten</h1>
        <div className="vk-tabel-wrap">
          <table className="vk-tabel">
            <thead>
              <tr>
                <th>Naam</th>
                <th>Actief</th>
                <th>Volmacht aan</th>
              </tr>
            </thead>
            <tbody>
              {accounts.data?.accounts.map((a) => {
                const rij = voters.find((v) => v.account.id === a.id);
                const actief = !!rij && !rij.volmacht;
                const heeftVolmachten = voters.some((v) => v.volmacht?.id === a.id);
                return (
                  <tr key={a.id}>
                    <td>{naam(a)}</td>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={`${naam(a)} actief`}
                        checked={actief}
                        disabled={bezig || !!rij?.volmacht}
                        onChange={() => wijzig(() => (actief ? verwijder(rij) : voegToe(a.id)))}
                      />
                    </td>
                    <td>
                      <select
                        aria-label={`Volmacht van ${naam(a)}`}
                        value={rij?.volmacht?.id ?? ''}
                        disabled={bezig || heeftVolmachten}
                        onChange={(e) => geefVolmacht(a.id, rij, e.target.value)}
                      >
                        <option value="">Geen</option>
                        {accounts.data.accounts
                          .filter((b) => b.id !== a.id && kanOntvangen(b))
                          .map((b) => (
                            <option key={b.id} value={b.id}>
                              {naam(b)}
                            </option>
                          ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AsyncData>
  );
};

export default AdminStemmers;
