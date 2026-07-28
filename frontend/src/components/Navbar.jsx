import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout } from '../api/services';
import { clearAccessToken } from '../api/axios';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ onMenuClick }) {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {}
    setUser(null, null);
    clearAccessToken();
    navigate('/login');
    setShowDropdown(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick} aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
          </svg>
        </button>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>▶</span>
          <span>VidHub</span>
        </Link>
      </div>

      <form className={styles.search} onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search videos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchBtn} aria-label="Search">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </button>
      </form>

      <div className={styles.right}>
        {user ? (
          <>
            <Link to="/upload" className={styles.uploadBtn}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              <span>Upload</span>
            </Link>
            <div className={styles.userWrap}>
              <button
                className={styles.avatarBtn}
                onClick={() => setShowDropdown(!showDropdown)}
                aria-expanded={showDropdown}
              >
                <img src={user.avatar} alt={user.username} className={styles.avatar} />
              </button>
              {showDropdown && (
                <>
                  <div className={styles.backdrop} onClick={() => setShowDropdown(false)} />
                  <div className={styles.dropdown}>
                    <Link to={`/channel/${user.username}`} onClick={() => setShowDropdown(false)}>
                      My Channel
                    </Link>
                    <Link to="/history" onClick={() => setShowDropdown(false)}>Watch History</Link>
                    <Link to="/liked" onClick={() => setShowDropdown(false)}>Liked Videos</Link>
                    <Link to="/playlists" onClick={() => setShowDropdown(false)}>Playlists</Link>
                    <hr />
                    <button onClick={handleLogout}>Sign out</button>
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <Link to="/login" className={styles.signInBtn}>Sign In</Link>
        )}
      </div>
    </nav>
  );
}
