import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPlaylistById, removeVideoFromPlaylist } from '../api/services';
import { useAuth } from '../context/AuthContext';
import VideoCard from '../components/VideoCard';
import styles from './PlaylistDetail.module.css';

export default function PlaylistDetail() {
  const { playlistId } = useParams();
  const { user } = useAuth();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    getPlaylistById(playlistId)
      .then((res) => setPlaylist(res.data?.data))
      .catch(() => setPlaylist(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!playlistId) return;
    setLoading(true);
    load();
  }, [playlistId]);

  const handleRemove = async (e, videoId) => {
    e.preventDefault();
    try {
      await removeVideoFromPlaylist(playlistId, videoId);
      setPlaylist((p) => ({
        ...p,
        videos: (p.videos || []).filter((v) => v._id !== videoId),
      }));
    } catch {}
  };

  if (loading) return <div className={styles.wrap}><div className={styles.loading}>Loading...</div></div>;
  if (!playlist) return <div className={styles.wrap}><p className={styles.error}>Playlist not found</p></div>;

  const ownerId = playlist.owner?._id || playlist.owner;
  const isOwner = user && ownerId && String(ownerId) === String(user._id);

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <h1>{playlist.name}</h1>
        {playlist.description && <p>{playlist.description}</p>}
        <span className={styles.count}>{playlist.videos?.length || 0} videos</span>
      </div>
      <div className={styles.grid}>
        {(playlist.videos || []).map((v) => (
          <div key={v._id} className={styles.videoWrap}>
            <VideoCard video={v} />
            {isOwner && (
              <button
                className={styles.removeBtn}
                onClick={(e) => handleRemove(e, v._id)}
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
      {(!playlist.videos || !playlist.videos.length) && (
        <p className={styles.empty}>No videos in this playlist</p>
      )}
    </div>
  );
}
