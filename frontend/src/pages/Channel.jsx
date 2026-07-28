import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getChannelProfile, getChannelVideos, getChannelStats, toggleSubscription } from '../api/services';
import { useAuth } from '../context/AuthContext';
import VideoCard from '../components/VideoCard';
import styles from './Channel.module.css';

export default function Channel() {
  const { username } = useParams();
  const { user } = useAuth();
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    getChannelProfile(username)
      .then((res) => {
        const ch = res.data?.data;
        setChannel(ch);
        setSubscribed(ch?.isSubscribed || false);
        if (ch?._id) {
          return Promise.all([
            getChannelVideos(ch._id),
            getChannelStats(ch._id).catch(() => null),
          ]);
        }
        return [null, null];
      })
      .then(([vRes, sRes]) => {
        if (vRes) setVideos(vRes.data?.data || []);
        if (sRes) setStats(sRes.data?.data);
      })
      
      .catch(() => setChannel(null))
      .finally(() => setLoading(false));
   },[username]);

  const handleSubscribe = async () => {
    if (!user || !channel?._id) return;
    try {
      await toggleSubscription(channel._id);
      setSubscribed(!subscribed);
    } catch {}
  };

  if (loading) {
    return <div className={styles.wrap}><div className={styles.loading}>Loading...</div></div>;
  }
  if (!channel) {
    return <div className={styles.wrap}><p className={styles.error}>Channel not found</p></div>;
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.banner} style={{ backgroundImage: channel.coverImage ? `url(${channel.coverImage})` : undefined }} />
      <div className={styles.header}>
        <img src={channel.avatar} alt="" className={styles.avatar} />
        <div className={styles.info}>
          <h1>{channel.fullname || channel.username}</h1>
          <p className={styles.handle}>@{channel.username}</p>
          <div className={styles.stats}>
            <span>{stats?.totalSubscribers ?? channel.subscribersCount ?? 0} subscribers</span>
            <span>{stats?.totalVideos ?? videos.length} videos</span>
            <span>{stats?.totalViews ?? 0} views</span>
          </div>
          {user && channel._id !== user._id && (
            <button
              className={`${styles.subBtn} ${subscribed ? styles.subscribed : ''}`}
              onClick={handleSubscribe}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          )}
        </div>
      </div>
      <div className={styles.videos}>
        <h2>Videos</h2>
        <div className={styles.grid}>
          {videos.length ? (
            videos.map((v) => <VideoCard key={v._id} video={v} />)
          ) : (
            <p className={styles.empty}>No videos yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
