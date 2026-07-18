import { useLocation, useNavigate } from 'react-router-dom';
import { navPages } from '../data/mockData';

export default function PrototypeNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="prototype-nav" aria-label="Prototype Navigation">
      <span className="prototype-nav__label">⚙ Prototype Navigation — Dev Tool</span>
      <div className="prototype-nav__links">
        {navPages.map((page) => (
          <button
            key={page.path}
            className={`prototype-nav__link ${
              location.pathname === page.path ? 'prototype-nav__link--active' : ''
            }`}
            onClick={() => navigate(page.path)}
            title={page.label}
          >
            {page.shortLabel}
          </button>
        ))}
      </div>
    </nav>
  );
}
