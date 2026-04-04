import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', animation: 'slideUp 0.4s ease-out' }}>
      <h1 style={{ fontSize: '6rem', margin: '0', color: 'var(--primary-color)' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '0.8rem 2rem' }}>
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
