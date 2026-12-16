import useSWR, { useSWRConfig } from 'swr';
import { getAll } from '../../api';

export const naam = (a) => [a?.firstName, a?.lastName].filter(Boolean).join(' ') || a?.name;

export const useActie = () => {
  const { mutate } = useSWRConfig();
  return async (actie) => {
    try {
      await actie();
    } catch (error) {
      alert(error.response?.data?.errors?.join(', ') || error.message);
    }
    await mutate(() => true);
  };
};

export const useStemmenOver = (verkiezingId, functieId) => {
  const mijn = useSWR(`verkiezingen/${verkiezingId}/ownedvotes`, getAll, { refreshInterval: 5000 });
  const gestemd = useSWR(`verkiezingen/rondes/functies/${functieId}/gestemd`, getAll, { refreshInterval: 5000 });

  const stemmen = mijn.data?.voters ?? [];
  const gestemdIds = gestemd.data?.accountIds ?? [];
  const over = stemmen.filter((v) => !gestemdIds.includes(v.account.id));

  return { over, loading: mijn.isLoading || gestemd.isLoading, error: mijn.error || gestemd.error };
};
