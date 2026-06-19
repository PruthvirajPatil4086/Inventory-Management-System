import { NavLink } from 'react-router-dom';

function Navbar() {
  const links = [
    { to: '/', label: 'Dashboard', end: true },
    { to: '/products', label: 'Products' },
    { to: '/suppliers', label: 'Suppliers' },
    { to: '/purchase-orders', label: 'Purchase Orders' },
    { to: '/sales-report', label: 'Sales Report' },
  ];

  return (
    <div className="sidebar col-md-2 col-lg-2 p-3">
      <h4 className="text-white mb-4 px-2">Inventory MS</h4>
      <nav className="nav flex-column">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default Navbar;
