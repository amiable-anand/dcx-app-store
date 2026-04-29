import { NavLink } from 'react-router-dom';
import Footer from './Footer';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/account', label: 'My Account' },
];

function StoreLayout({ children }) {
  return (
    <div className="app-shell">
      <header className="store-header">
        <div className="top-bar">
          <div className="brand-block">
            <span className="brand-icon">🏷</span>
            <div>
              <h1>
                DCX-<span>App Store</span>
              </h1>
              <p>Bootstrap Ecommerce Template</p>
            </div>
          </div>
          <form className="login-panel">
            <label>
              Email
              <input type="email" placeholder="Enter Mail ID" />
            </label>
            <label>
              Password
              <input type="password" placeholder="Enter Password" />
            </label>
            <button type="button">Login</button>
          </form>
        </div>
        <div className="nav-bar">
          <nav>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <form className="search-form">
            <input type="text" placeholder="Search..." />
            <button type="button">Search</button>
          </form>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default StoreLayout;
