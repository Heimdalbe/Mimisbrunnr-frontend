import MemberForm from '../../../../components/Admin/Praesidium/MemberTable/MemberForm';
import Breadcrumbs from '../../../../components/Breadcrumbs/Breadcrumbs';

const AdminNewPraesidiumMember = () => {
  return (
    <div className="admin-page">
      <Breadcrumbs children={[{ link: 'hmdl' }, { link: 'praesidiumleden' }, { link: 'new', isLast: true }]} />
      <MemberForm endpoint={'praesidium/members'} />
    </div>
  );
};

export default AdminNewPraesidiumMember;
