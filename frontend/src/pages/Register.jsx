import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register, login } from '../api/services';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

export default function Register() {
  const [form, setForm] = useState({
    fullname: '', username: '', email: '', password: '',
    avatar: null, coverImage: null
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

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
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('fullname', form.fullname);
      fd.append('username', form.username);
      fd.append('email', form.email);
      fd.append('password', form.password);
      if (form.avatar) fd.append('avatar', form.avatar);
      if (form.coverImage) fd.append('coverImage', form.coverImage);

      await register(fd);
      // Auto-login after register
      const loginRes = await login({ username: form.username, password: form.password });
      const loginData = loginRes.data?.data;
      setUser(loginData?.user || loginData, loginData?.accessToken);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <h1>Create Account</h1>
        <p className={styles.sub}>Join VidHub and start sharing</p>
        <form onSubmit={handleSubmit}>
          <input
            name="fullname"
            placeholder="Full name"
            value={form.fullname}
            onChange={handleChange}
            required
          />
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <label className={styles.fileLabel}>
            Avatar *
            <input name="avatar" type="file" accept="image/*" onChange={handleChange} required />
          </label>
          <label className={styles.fileLabel}>
            Cover image (optional)
            <input name="coverImage" type="file" accept="image/*" onChange={handleChange} />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        <p className={styles.footer}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
