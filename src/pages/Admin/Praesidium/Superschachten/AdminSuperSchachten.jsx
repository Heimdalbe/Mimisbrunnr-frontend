import useSWR from 'swr';
import PraesidiumMemberTable from '../../../../components/Admin/Praesidium/MemberTable/MemberTable';
import { getAll } from '../../../../api';
import AsyncData from '../../../../components/Common/AsyncData/AsyncData';
import Breadcrumbs from '../../../../components/Breadcrumbs/Breadcrumbs';
import { Link } from 'react-router';

const AdminSuperSchachten = () => {
  const { data = { schachts: [] }, error, isLoading } = useSWR('praesidium/superschachts', getAll);

  return (
    <div className="admin-page">
      <Breadcrumbs children={[{ link: 'hmdl' }, { link: 'superschachten', isLast: true }]} />
      <Link className="admin-add-button" to={'/hmdl/superschachten/new'}>
        Toevoegen
      </Link>
      <AsyncData isLoading={isLoading} error={error}>
        <div className="admin-table-scroll" role="region" aria-label="Overzicht" tabIndex={0}>
          <PraesidiumMemberTable members={data.schachts} />
        </div>
      </AsyncData>
    </div>
  );
};

export default AdminSuperSchachten;
