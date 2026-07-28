import { Link } from 'react-router-dom';
import styles from './VideoCard.module.css';

export default function VideoCard({ video }) {
  const owner = video.owner;
  const name = owner?.fullname || owner?.username || 'Unknown';

  return (
    <Link to={`/watch/${video._id}`} className={styles.card}>
      <div className={styles.thumbWrap}>
        <img src={video.thumbnail} alt={video.title} className={styles.thumbnail} />
        {video.duration > 0 && (
          <span className={styles.duration}>
            {formatDuration(video.duration)}
          </span>
        )}
        {video.views !== undefined && (
          <span className={styles.views}>{formatViews(video.views)} views</span>
        )}
      </div>
      <div className={styles.info}>
        <img src={owner?.avatar} alt="" className={styles.avatar} />
        <div className={styles.text}>
          <h3 className={styles.title}>{video.title}</h3>
          <p className={styles.channel}>{name}</p>
          {video.views !== undefined && (
            <p className={styles.meta}>{formatViews(video.views)} views</p>
          )}
        </div>
      </div>
    </Link>
  );
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatViews(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return n?.toString() || '0';
}
