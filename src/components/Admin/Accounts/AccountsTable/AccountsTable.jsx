import { Link } from 'react-router';

const AccountsTable = ({ accounts = [] }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Gebruikersnaam</th>
          <th>Naam</th>
          <th>E-Mail</th>
          <th>Rollen</th>
          <th>Wachtwoord</th>
        </tr>
      </thead>
      <tbody>
        {accounts.map((a) => (
          <tr key={a.id}>
            <td>
              <Link to={`/hmdl/accounts/${a.id}`}>{a.name}</Link>
            </td>
            <td>{a.firstName + ' ' + a.lastName || '—'}</td>
            <td>{a.email || '—'}</td>
            <td>
              <Link to={`/hmdl/accounts/${a.id}/roles`}>Rollen beheren</Link>
            </td>
            <td>
              <Link to={`/hmdl/accounts/${a.id}/password`}>Wachtwoord</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AccountsTable;
