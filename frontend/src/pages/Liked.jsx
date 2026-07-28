import { useEffect, useState } from 'react';
import { getLikedVideos } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import styles from './Home.module.css';

export default function Liked() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    getLikedVideos()
      .then((res) => {
        const likes = res.data?.data || [];
        setVideos(likes.map((l) => l.video).filter(Boolean));
      })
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
      <h1 className={styles.title}>Liked Videos</h1>
      <div className={styles.grid}>
        {videos.length ? (
          videos.map((v) => <VideoCard key={v._id} video={v} />)
        ) : (
          <p className={styles.empty}>No liked videos yet</p>
        )}
      </div>
    </div>
  );
}
