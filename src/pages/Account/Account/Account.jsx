import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import useSWR from 'swr';
import { getAll } from '../../../api';
import AccountForm from '../../../components/Account/AccountForm/AccountForm';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import PrimaryButton from '../../../components/Common/PrimaryButton/PrimaryButton';
import './Account.css';
import { useState } from 'react';

const Account = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { data: userData = {}, error, isLoading } = useSWR('/accounts/self', getAll);
  const navigate = useNavigate();
  const [logoutError, setError] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      setError('Uitloggen mislukt. Probeer het opnieuw.');
    }
    navigate('/login');
  };

  const roles = user?.roles ?? [];
  const hasAccessToAdmin = ['Hmdl', 'EventEditor', 'MediaEditor', 'SponsorEditor'].some((r) => roles.includes(r));
  const hasAccessToVerkiezingen = ['Commilitones', 'Schacht', 'Feut'].some((r) => roles.includes(r));
  const hasAccessToVerkiezingenAdmin = ['Hmdl', 'Kiescomite'].some((r) => roles.includes(r));

  if (isAuthenticated) {
    return (
      <div className="container-sm-tm account-page">
        <h1>Account</h1>
        <div>
          <p>
            Je bent ingelogd als <strong>{user?.email}</strong>
          </p>
          <AsyncData loading={isLoading} error={error}>
            <AccountForm user={userData} />
          </AsyncData>

          <p>
            Klik <Link to={'/account/password-reset'}>hier</Link> om je wachtwoord te veranderen
          </p>

          {logoutError && <p className="error-message">{logoutError}</p>}

          <div className="account-page-bottom-buttons">
            <PrimaryButton text="Uitloggen" isLight={true} isDisabled={false} onClick={handleLogout} />
            {hasAccessToVerkiezingen && (
              <PrimaryButton text="Verkiezingen" isLight={false} isDisabled={false} to={'/verkiezingen'} />
            )}
            {hasAccessToAdmin && <PrimaryButton text="Admin Pagina" isLight={false} isDisabled={false} to={'/admin'} />}
            {hasAccessToVerkiezingenAdmin && (
              <PrimaryButton text="Verkiezingen Admin" isLight={false} isDisabled={false} to={'/admin/verkiezingen'} />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-sm-tm account-page">
      <h1>Account</h1>
      <div>
        <p>
          Je bent momenteel <strong>niet</strong> ingelogd, klik hieronder om in te loggen
        </p>
        <Link to={'/login'}>Inloggen</Link>
      </div>
    </div>
  );
};

export default Account;
