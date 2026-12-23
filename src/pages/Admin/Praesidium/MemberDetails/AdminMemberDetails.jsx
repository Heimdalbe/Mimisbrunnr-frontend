import useSWR from 'swr';
import MemberDetailsTable from '../../../../components/Admin/Praesidium/MemberDetails/MemberDetailsTable';
import Breadcrumbs from '../../../../components/Breadcrumbs/Breadcrumbs';
import { getAll } from '../../../../api';
import AsyncData from '../../../../components/Common/AsyncData/AsyncData';
import { Link } from 'react-router';

const AdminMemberDetails = () => {
  const { data = { members: [] }, error, isLoading } = useSWR('praesidium/memberdetails', getAll);

  return (
    <div className="admin-page">
      <Breadcrumbs children={[{ link: 'hmdl' }, { link: 'ledengegevens', isLast: true }]} />
      <Link className="admin-add-button" to={'/hmdl/ledengegevens/new'}>
        Toevoegen
      </Link>
      <AsyncData loading={isLoading} error={error}>
        <div className="admin-table-scroll" role="region" aria-label="Overzicht" tabIndex={0}>
          <MemberDetailsTable members={data.members} />
        </div>
      </AsyncData>
    </div>
  );
};

export default AdminMemberDetails;
