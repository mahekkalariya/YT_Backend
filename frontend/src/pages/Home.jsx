import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getVideos } from '../api/services';
import VideoCard from '../components/VideoCard';
import styles from './Home.module.css';

export default function Home() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getVideos({ query: search, page: 1, limit: 20 })
      .then((res) => {
        const d = res.data?.data;
        setVideos(d?.videos || []);
        setPagination(d?.pagination || { page: 1, pages: 1 });
      })
      .catch(() => setError('Failed to load videos'))
      .finally(() => setLoading(false));
  }, [search]);

  if (loading) {
    return (
      <div className={styles.wrap}>
        <div className={styles.grid}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.wrap}>
        <p className={styles.error}>{error}</p>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      {search && <h2 className={styles.title}>Results for "{search}"</h2>}
      <div className={styles.grid}>
        {videos.length ? (
          videos.map((v) => <VideoCard key={v._id} video={v} />)
        ) : (
          <p className={styles.empty}>No videos found</p>
        )}
      </div>
    </div>
  );
}
