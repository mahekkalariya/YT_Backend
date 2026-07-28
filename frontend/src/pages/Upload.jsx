import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { publishVideo } from '../api/services';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

export default function Upload() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', video: null, thumbnail: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setForm({ ...form, [name]: files?.[0] || null });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.video || !form.thumbnail) {
      setError('Video and thumbnail are required');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('video', form.video);
      fd.append('thumbnail', form.thumbnail);
      const res = await publishVideo(fd, { timeout: 300000 }); // 5 min for large videos
      const videoId = res.data?.data?._id;
      if (videoId) {
        navigate(`/watch/${videoId}`);
      } else {
        setError('Upload succeeded but could not open video. Go to Home to find it.');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <h1>Upload Video</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Video title"
              required
            />
          </label>
          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              rows={4}
              required
            />
          </label>
          <label>
            Video file *
            <input name="video" type="file" accept="video/*" onChange={handleChange} required />
          </label>
          <label>
            Thumbnail *
            <input name="thumbnail" type="file" accept="image/*" onChange={handleChange} required />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Uploading...' : 'Upload'}
          </button>
        </form>
      </div>
    </div>
  );
}
