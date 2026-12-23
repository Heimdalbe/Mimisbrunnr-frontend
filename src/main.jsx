import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from './contexts/AuthContext';
import Home from './pages/Home/Home.jsx';
import Albums from './pages/Albums/Albums.jsx';
import AlbumDetail from './pages/Albums/AlbumDetail/AlbumDetail.jsx';
import OverOns from './pages/Over ons/OverOns.jsx';
import Clublied from './pages/Over ons/Clublied/Clublied.jsx';
import Boekje from './pages/Over ons/Boekje/Boekje.jsx';
import Statuten from './pages/Over ons/Statuten/Statuten.jsx';
import Werkgroepen from './pages/Over ons/Werkgroepen/Werkgroepen.jsx';
import Sponsors from './pages/Over ons/Sponsors/Sponsors.jsx';
import Stamboom from './pages/Over ons/Stamboom/Stamboom.jsx';
import Praesidium from './pages/Praesidium/Praesidium.jsx';
import Ereleden from './pages/Praesidium/Ereleden/Ereleden.jsx';
import Superschachten from './pages/Praesidium/Superschachten/Superschachten.jsx';
import LustrumCommites from './pages/Praesidium/LustrumCommités/Lustrumcommites.jsx';
import Evenementen from './pages/Evenementen/Evenementen.jsx';
import EventDetail from './pages/Evenementen/EventDetail/EventDetail.jsx';
import PrivacyPolicy from './pages/Legal/PrivacyPolicy.jsx';
import Login from './pages/Login/Login.jsx';
import AdminHome from './pages/Admin/Home/AdminHome.jsx';
import AdminMembershipFees from './pages/Admin/Membership/AdminMembershipFees.jsx';
import AdminAlbums from './pages/Admin/Albums/AdminAlbums.jsx';
import AdminNewAlbum from './pages/Admin/Albums/AdminNewAlbum.jsx';
import AdminEditAlbum from './pages/Admin/Albums/AdminEditAlbum.jsx';
import AdminAlbumImages from './pages/Admin/Albums/AdminAlbumImages.jsx';
import AdminEvents from './pages/Admin/Events/AdminEvents.jsx';
import AdminNewEvent from './pages/Admin/Events/AdminNewEvent.jsx';
import AdminEditEvent from './pages/Admin/Events/AdminEditEvent.jsx';
import AdminPraesidiumMembers from './pages/Admin/Praesidium/Members/AdminPraesidiumMembers.jsx';
import AdminEditPraesidiumMember from './pages/Admin/Praesidium/Members/AdminEditPraesidiumMember.jsx';
import AdminNewPraesidiumMember from './pages/Admin/Praesidium/Members/AdminNewPraesidiumMember.jsx';
import AdminMemberDetails from './pages/Admin/Praesidium/MemberDetails/AdminMemberDetails.jsx';
import AdminEditMemberDetails from './pages/Admin/Praesidium/MemberDetails/AdminEditMemberDetails.jsx';
import AdminNewMemberDetails from './pages/Admin/Praesidium/MemberDetails/AdminNewMemberDetails.jsx';
import AdminSuperSchachten from './pages/Admin/Praesidium/Superschachten/AdminSuperSchachten.jsx';
import AdminEditSuperSchacht from './pages/Admin/Praesidium/Superschachten/AdminEditSuperSchacht.jsx';
import AdminNewSuperSchacht from './pages/Admin/Praesidium/Superschachten/AdminNewSuperSchacht.jsx';
import AdminEreleden from './pages/Admin/Praesidium/Ereleden/AdminEreleden.jsx';
import AdminEditErelid from './pages/Admin/Praesidium/Ereleden/AdminEditErelid.jsx';
import AdminNewErelid from './pages/Admin/Praesidium/Ereleden/AdminNewErelid.jsx';
import AdminLustrumMembers from './pages/Admin/Praesidium/LustrumLeden/AdminLustrumMembers.jsx';
import AdminEditLustrumMember from './pages/Admin/Praesidium/LustrumLeden/AdminEditLustrumMember.jsx';
import AdminNewLustrumMember from './pages/Admin/Praesidium/LustrumLeden/AdminNewLustrumMember.jsx';
import AdminPraesidiumRoles from './pages/Admin/Praesidium/Functies/AdminPraesidiumRoles.jsx';
import AdminEditPraesidiumRole from './pages/Admin/Praesidium/Functies/AdminEditPraesidiumRole.jsx';
import AdminNewPraesidiumRole from './pages/Admin/Praesidium/Functies/AdminNewPraesidiumRole.jsx';
import AdminSocials from './pages/Admin/Praesidium/MemberDetails/AdminSocials.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import Unauthorized from './pages/NotFound/Unauthorized.jsx';
import Layout from './Layout.jsx';
import ProtectedRoute from './components/Common/ProtectedRoute.jsx';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminLayout from './AdminLayout.jsx';
import AdminEventSponsors from './pages/Admin/Events/AdminEventSponsors.jsx';
import AdminSponsors from './pages/Admin/Sponsors/AdminSponsors.jsx';
import AdminNewSponsor from './pages/Admin/Sponsors/AdminNewSponsor.jsx';
import AdminEditSponsor from './pages/Admin/Sponsors/AdminEditSponsor.jsx';
import Jaarthema from './pages/Jaarthema/Jaarthema.jsx';
import Erestuff from './pages/Erestuff/Erestuff.jsx';
import AdminSocialTypes from './pages/Admin/SocialTypes/AdminSocialTypes.jsx';
import AdminNewSocialType from './pages/Admin/SocialTypes/AdminNewSocialType.jsx';
import AdminEditSocialType from './pages/Admin/SocialTypes/AdminEditSocialType.jsx';
import Account from './pages/Account/Account/Account.jsx';
import PasswordReset from './pages/Account/PasswordReset/PasswordReset.jsx';
import Registreer from './pages/Account/Registreer/Registreer.jsx';
import AdminAccounts from './pages/Admin/Accounts/AdminAccounts.jsx';
import AdminEditAccount from './pages/Admin/Accounts/AdminEditAccount.jsx';
import AdminEditPassword from './pages/Admin/Accounts/AdminEditPassword.jsx';
import AdminAccountRoles from './pages/Admin/Accounts/AdminAccountRoles.jsx';
import Verkiezingen from './pages/Verkiezingsmodule/Verkiezingen/Verkiezingen';
import Verkiezing from './pages/Verkiezingsmodule/Verkiezingen/Verkiezing';
import Ronde from './pages/Verkiezingsmodule/Rondes/Ronde';
import Stem from './pages/Verkiezingsmodule/Rondes/Stem';
import AdminVerkiezingen from './pages/Admin/Verkiezingen/AdminVerkiezingen';
import AdminVerkiezing from './pages/Admin/Verkiezingen/AdminVerkiezing';
import AdminRonde from './pages/Admin/Verkiezingen/AdminRonde';
import AdminStemmers from './pages/Admin/Verkiezingen/AdminStemmers';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', Component: Home },

      { path: '/over-ons', Component: OverOns },
      { path: '/over-ons/clublied', Component: Clublied },
      { path: '/over-ons/boekje', Component: Boekje },
      { path: '/over-ons/statuten', Component: Statuten },
      { path: '/over-ons/werkgroepen', Component: Werkgroepen },
      { path: '/over-ons/sponsors', Component: Sponsors },
      { path: '/sponsors', Component: Sponsors },
      { path: '/over-ons/stamboom', Component: Stamboom },

      {
        path: '/snake',
        lazy: async () => ({ Component: (await import('./components/Games/Snake/SnakeGame')).default }),
      },

      { path: '/albums', Component: Albums },
      { path: '/albums/:id', Component: AlbumDetail },

      { path: '/praesidium', Component: Praesidium },
      { path: '/praesidium/ereleden', Component: Ereleden },
      { path: '/praesidium/superschachten', Component: Superschachten },
      { path: '/praesidium/lustrumcomite', Component: LustrumCommites },

      { path: '/evenementen', Component: Evenementen },
      { path: '/evenementen/:id', Component: EventDetail },

      { path: '/jaarthema', Component: Jaarthema },

      { path: '/erestuff', Component: Erestuff },

      { path: '/privacy-policy', Component: PrivacyPolicy },

      { path: '/account', Component: Account },
      { path: '/account/password-reset', Component: PasswordReset },
      { path: '/register', Component: Registreer },

      {
        path: '/verkiezingen',
        element: (
          <ProtectedRoute roles={['Feut', 'Schacht', 'Commilitones']}>
            <Verkiezingen />
          </ProtectedRoute>
        ),
      },
      {
        path: '/verkiezingen/:verkiezingId',
        element: (
          <ProtectedRoute roles={['Feut', 'Schacht', 'Commilitones']}>
            <Verkiezing />
          </ProtectedRoute>
        ),
      },
      {
        path: '/verkiezingen/:verkiezingId/rondes/:rondeId',
        element: (
          <ProtectedRoute roles={['Feut', 'Schacht', 'Commilitones']}>
            <Ronde />
          </ProtectedRoute>
        ),
      },
      {
        path: '/verkiezingen/:verkiezingId/rondes/:rondeId/functies/:functieId/stem',
        element: (
          <ProtectedRoute roles={['Feut', 'Schacht', 'Commilitones']}>
            <Stem />
          </ProtectedRoute>
        ),
      },

      // Verkiezingen — Kiescomite
      {
        path: '/hmdl/verkiezingen',
        element: (
          <ProtectedRoute roles="Kiescomite">
            <AdminVerkiezingen />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/verkiezingen/:verkiezingId',
        element: (
          <ProtectedRoute roles="Kiescomite">
            <AdminVerkiezing />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/verkiezingen/:verkiezingId/rondes/:rondeId',
        element: (
          <ProtectedRoute roles="Kiescomite">
            <AdminRonde />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/verkiezingen/:verkiezingId/stemmers',
        element: (
          <ProtectedRoute roles="Kiescomite">
            <AdminStemmers />
          </ProtectedRoute>
        ),
      },

      { path: '/login', Component: Login },
      { path: '/unauthorized', Component: Unauthorized },
      { path: '*', Component: NotFound },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      {
        path: '/hmdl/',
        element: (
          <ProtectedRoute roles={['EventEditor', 'MediaEditor', 'SponsorEditor']}>
            <AdminHome />
          </ProtectedRoute>
        ),
      },

      // Accounts — Hmdl only
      {
        path: '/hmdl/lidgeld',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminMembershipFees />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/accounts',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminAccounts />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/accounts/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditAccount />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/accounts/:id/password',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditPassword />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/accounts/:id/roles',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminAccountRoles />
          </ProtectedRoute>
        ),
      },

      // Albums — MediaEditor
      {
        path: '/hmdl/albums',
        element: (
          <ProtectedRoute role="MediaEditor">
            <AdminAlbums />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/albums/new',
        element: (
          <ProtectedRoute role="MediaEditor">
            <AdminNewAlbum />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/albums/:id',
        element: (
          <ProtectedRoute role="MediaEditor">
            <AdminEditAlbum />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/albums/:id/images',
        element: (
          <ProtectedRoute role="MediaEditor">
            <AdminAlbumImages />
          </ProtectedRoute>
        ),
      },

      // Events — EventEditor
      {
        path: '/hmdl/events',
        element: (
          <ProtectedRoute roles={['EventEditor', 'SponsorEditor']}>
            <AdminEvents />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/events/new',
        element: (
          <ProtectedRoute role="EventEditor">
            <AdminNewEvent />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/events/:id',
        element: (
          <ProtectedRoute role="EventEditor">
            <AdminEditEvent />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/events/:id/sponsors',
        element: (
          <ProtectedRoute roles={['EventEditor', 'SponsorEditor']}>
            <AdminEventSponsors />
          </ProtectedRoute>
        ),
      },

      // Hmdl only
      {
        path: '/hmdl/praesidiumleden',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminPraesidiumMembers />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/praesidiumleden/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditPraesidiumMember />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/praesidiumleden/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewPraesidiumMember />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/superschachten',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminSuperSchachten />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/superschachten/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditSuperSchacht />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/superschachten/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewSuperSchacht />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/ereleden',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEreleden />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/ereleden/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditErelid />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/ereleden/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewErelid />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/lustrumleden',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminLustrumMembers />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/lustrumleden/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditLustrumMember />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/lustrumleden/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewLustrumMember />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/ledengegevens',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminMemberDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/ledengegevens/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditMemberDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/ledengegevens/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewMemberDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/ledengegevens/:id/socials',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminSocials />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/functies',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminPraesidiumRoles />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/functies/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditPraesidiumRole />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/functies/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewPraesidiumRole />
          </ProtectedRoute>
        ),
      },

      {
        path: '/hmdl/socialtypes',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminSocialTypes />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/socialtypes/new',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminNewSocialType />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/socialtypes/:id',
        element: (
          <ProtectedRoute role="Hmdl">
            <AdminEditSocialType />
          </ProtectedRoute>
        ),
      },

      // Sponsors — SponsorEditor
      {
        path: '/hmdl/sponsors',
        element: (
          <ProtectedRoute role="SponsorEditor">
            <AdminSponsors />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/sponsors/new',
        element: (
          <ProtectedRoute role="SponsorEditor">
            <AdminNewSponsor />
          </ProtectedRoute>
        ),
      },
      {
        path: '/hmdl/sponsors/:id',
        element: (
          <ProtectedRoute role="SponsorEditor">
            <AdminEditSponsor />
          </ProtectedRoute>
        ),
      },

      { path: '/hmdl/*', Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
