import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVideoById, getVideoComments, addComment, toggleVideoLike, toggleSubscription, getUserPlaylists, addVideoToPlaylist } from '../api/services';
import { useAuth } from '../context/AuthContext';
import styles from './Watch.module.css';

export default function Watch() {
  const { videoId } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(0);
  const [playlists, setPlaylists] = useState([]);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);

  useEffect(() => {
    if (!videoId) return;
    setLoading(true);
    setLoadError(null);
    getVideoById(videoId)
      .then((res) => {
        setVideo(res.data?.data);
        setLoadError(null);
      })
      .catch((err) => {
        setVideo(null);
        setLoadError(err.response?.data?.message || 'Video not found');
      })
      .finally(() => setLoading(false));
  }, [videoId]);

  useEffect(() => {
    if (!videoId) return;
    getVideoComments(videoId)
      .then((res) => setComments(res.data?.data?.comments || []))
      .catch(() => setComments([]));
  }, [videoId]);

  const owner = video?.owner;
  const handleLike = async () => {
    if (!user) return;
    try {
      await toggleVideoLike(videoId);
      setLiked(!liked);
    } catch {}
  };

  const handleSubscribe = async () => {
    if (!user || !owner?._id) return;
    try {
      await toggleSubscription(owner._id);
      setSubscribed(!subscribed);
      setSubscribersCount((c) => (subscribed ? c - 1 : c + 1));
    } catch {}
  };

  const openPlaylistModal = () => {
    if (!user) return;
    setShowPlaylistModal(true);
    getUserPlaylists(user._id).then((res) => setPlaylists(res.data?.data || [])).catch(() => setPlaylists([]));
  };

  const handleAddToPlaylist = async (playlistId) => {
    try {
      await addVideoToPlaylist(playlistId, videoId);
      setShowPlaylistModal(false);
    } catch {}
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!user || !commentText.trim()) return;
    try {
      const res = await addComment(videoId, commentText.trim());
      const newComment = res.data?.data;
      const withUser = { ...newComment, user: { username: user.username, avatar: user.avatar } };
      setComments([withUser, ...comments]);
      setCommentText('');
    } catch {}
  };

  if (loading) {
    return (
      <div className={styles.wrap}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }
  if (loadError || !video) {
    return (
      <div className={styles.wrap}>
        <div className={styles.loading}>
          <p>{loadError || 'Video not found'}</p>
          <Link to="/">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.playerWrap}>
        <video
          src={video.videoFile}
          controls
          autoPlay
          className={styles.video}
          poster={video.thumbnail}
        />
        <h1 className={styles.videoTitle}>{video.title}</h1>
        <div className={styles.actions}>
          <div className={styles.meta}>
            <span>{video.views || 0} views</span>
          </div>
          <div className={styles.btns}>
            <button onClick={handleLike} className={liked ? styles.liked : ''}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
              </svg>
              Like
            </button>
            {user && (
              <button onClick={openPlaylistModal}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                Save
              </button>
            )}
          </div>
        </div>
        <div className={styles.channelRow}>
          <Link to={`/channel/${owner?.username}`} className={styles.channel}>
            <img src={owner?.avatar} alt="" />
            <div>
              <strong>{owner?.fullname || owner?.username}</strong>
              <span>{subscribersCount || 0} subscribers</span>
            </div>
          </Link>
          {user && owner?._id !== user._id && (
            <button
              className={`${styles.subBtn} ${subscribed ? styles.subscribed : ''}`}
              onClick={handleSubscribe}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          )}
        </div>
        <div className={styles.description}>
          <p>{video.description}</p>
        </div>
      </div>

      <div className={styles.comments}>
        <h3>Comments ({comments.length})</h3>
        {user && (
          <form onSubmit={handleAddComment} className={styles.commentForm}>
            <img src={user.avatar} alt="" className={styles.commentAvatar} />
            <input
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit">Comment</button>
          </form>
        )}
        {showPlaylistModal && (
          <div className={styles.modal}>
            <div className={styles.modalContent}>
              <h3>Add to Playlist</h3>
              {playlists.length ? (
                <ul>
                  {playlists.map((p) => (
                    <li key={p._id}>
                      <button onClick={() => handleAddToPlaylist(p._id)}>{p.name}</button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No playlists. <Link to="/playlists/new" onClick={() => setShowPlaylistModal(false)}>Create one</Link></p>
              )}
              <button className={styles.closeBtn} onClick={() => setShowPlaylistModal(false)}>Close</button>
            </div>
            <div className={styles.modalBackdrop} onClick={() => setShowPlaylistModal(false)} />
          </div>
        )}
        <div className={styles.commentList}>
          {comments.map((c) => (
            <div key={c._id} className={styles.comment}>
              <img src={c.user?.avatar} alt="" />
              <div>
                <strong>{c.user?.username}</strong>
                <p>{c.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
