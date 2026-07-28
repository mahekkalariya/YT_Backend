import { useEffect, useState } from 'react';
import { getUserPlaylists, deletePlaylist } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Playlists.module.css';

export default function Playlists() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    getUserPlaylists(user._id)
      .then((res) => setPlaylists(res.data?.data || []))
      .catch(() => setPlaylists([]))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm('Delete this playlist?')) return;
    try {
      await deletePlaylist(id);
      setPlaylists((p) => p.filter((x) => x._id !== id));
    } catch {}
  };

  if (!user) return null;

  if (loading) {
    return <div className={styles.wrap}><div className={styles.loading}>Loading...</div></div>;
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <h1>My Playlists</h1>
        <Link to="/playlists/new" className={styles.newBtn}>+ New Playlist</Link>
      </div>
      <div className={styles.grid}>
        {playlists.map((p) => (
          <Link key={p._id} to={`/playlist/${p._id}`} className={styles.card}>
            <div className={styles.thumb}>
              {p.videos?.[0]?.thumbnail ? (
                <img src={p.videos[0].thumbnail} alt="" />
              ) : (
                <span>No videos</span>
              )}
              <span className={styles.count}>{p.videos?.length || 0} videos</span>
            </div>
            <div className={styles.info}>
              <h3>{p.name}</h3>
              <p>{p.description || 'No description'}</p>
              <button
                className={styles.delBtn}
                onClick={(e) => handleDelete(e, p._id)}
                title="Delete playlist"
              >
                Delete
              </button>
            </div>
          </Link>
        ))}
        {!playlists.length && <p className={styles.empty}>No playlists yet</p>}
      </div>
    </div>
  );
}
