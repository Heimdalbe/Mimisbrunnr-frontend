import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css';

const groups = [
  {
    title: 'Website',
    links: [
      ['/hmdl/accounts', 'Accounts'],
      ['/hmdl/albums', 'Albums'],
      ['/hmdl/events', 'Events'],
      ['/hmdl/sponsors', 'Sponsors'],
      ['/hmdl/lidgeld', 'Lidgeld'],
    ],
  },
  {
    title: 'Praesidium',
    links: [
      ['/hmdl/ledengegevens', 'Ledengegevens'],
      ['/hmdl/praesidiumleden', 'Praesidiumleden'],
      ['/hmdl/functies', 'Functies'],
      ['/hmdl/superschachten', 'Superschachten'],
      ['/hmdl/ereleden', 'Ereleden'],
      ['/hmdl/lustrumleden', 'Lustrumleden'],
      ['/hmdl/socialtypes', 'Social types'],
    ],
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside className={`admin-navbar${menuOpen ? ' admin-navbar--open' : ''}`}>
      <div className="admin-navbar__header">
        <Link to="/hmdl" className="admin-navbar__brand" onClick={() => setMenuOpen(false)}>
          Heimdal <span>Beheer</span>
        </Link>
        <button
          className="admin-navbar__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="admin-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Sluiten' : 'Menu'}
        </button>
      </div>
      <nav id="admin-navigation" className="admin-navbar__links" aria-label="Administratie">
        <NavLink to="/hmdl" end onClick={() => setMenuOpen(false)}>
          Overzicht
        </NavLink>
        {groups.map(({ title, links }) => (
          <section key={title}>
            <h2>{title}</h2>
            {links.map(([to, text]) => (
              <NavLink key={to} to={to} onClick={() => setMenuOpen(false)}>
                {text}
              </NavLink>
            ))}
          </section>
        ))}
        <Link to="/" className="admin-navbar__back">
          ← Naar de website
        </Link>
      </nav>
    </aside>
  );
};

export default Navbar;
