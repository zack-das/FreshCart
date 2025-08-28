import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import myLogo from "../../assets/favicon.png";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-brand">
         <Link to="/">
          <img src={myLogo} alt="Company Logo" className="logo-image" />
          </Link>
      </div>
      
      <ul className="nav-menu">
        {[
          { path: '/', label: 'Home' },
          { path: '/shop', label: 'Shop' },
          { path: '/categories', label: 'Categories' },
        ].map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path}
              className={location.pathname === item.path ? 'nav-link active' : 'nav-link'}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;