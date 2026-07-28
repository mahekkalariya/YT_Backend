import { useEffect, useState } from 'react';
import { getWatchHistory } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import styles from './Home.module.css';

export default function History() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    getWatchHistory()
      .then((res) => setVideos(res.data?.data || []))
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (!user) return null;

  if (loading) {
    return (
      <div className={styles.wrap}>
        <div className={styles.grid}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Watch History</h1>
      <div className={styles.grid}>
        {videos.length ? (
          videos.map((v) => <VideoCard key={v._id} video={v} />)
        ) : (
          <p className={styles.empty}>No watch history yet</p>
        )}
      </div>
    </div>
  );
}
