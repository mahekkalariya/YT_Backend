import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Sidebar.module.css';

const items = [
  { path: '/', icon: 'home', label: 'Home' },
  { path: '/liked', icon: 'like', label: 'Liked' },
  { path: '/history', icon: 'history', label: 'History' },
  { path: '/playlists', icon: 'playlist', label: 'Playlists' },
];

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
        <div className={styles.nav}>
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.item} ${location.pathname === item.path ? styles.active : ''}`}
              onClick={onClose}
            >
              <span className={styles.icon}>{getIcon(item.icon)}</span>
              <span>{item.label}</span>
            </Link>
          ))}
          {user && (
            <Link
              to={`/channel/${user.username}`}
              className={`${styles.item} ${location.pathname.startsWith('/channel') ? styles.active : ''}`}
              onClick={onClose}
            >
              <span className={styles.icon}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </span>
              <span>My Channel</span>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}

function getIcon(name) {
  const icons = {
    home: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
      </svg>
    ),
    like: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
      </svg>
    ),
    history: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
      </svg>
    ),
    playlist: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
      </svg>
    ),
  };
  return icons[name] || null;
}
