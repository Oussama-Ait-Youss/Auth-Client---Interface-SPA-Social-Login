import { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const MainLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar">
        <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'white' }}>
          NexaAuth
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              <span style={{ color: 'var(--text-muted)' }}>Hello, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem', display: 'inline-block', width: 'auto' }}>
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
