import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Watch from './pages/Watch';
import Upload from './pages/Upload';
import Channel from './pages/Channel';
import Liked from './pages/Liked';
import History from './pages/History';
import Playlists from './pages/Playlists';
import PlaylistDetail from './pages/PlaylistDetail';
import CreatePlaylist from './pages/CreatePlaylist';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null; // or a spinner
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="watch/:videoId" element={<Watch />} />
            <Route path="channel/:username" element={<Channel />} />
            <Route path="upload" element={<PrivateRoute><Upload /></PrivateRoute>} />
            <Route path="liked" element={<PrivateRoute><Liked /></PrivateRoute>} />
            <Route path="history" element={<PrivateRoute><History /></PrivateRoute>} />
            <Route path="playlists" element={<PrivateRoute><Playlists /></PrivateRoute>} />
            <Route path="playlists/new" element={<PrivateRoute><CreatePlaylist /></PrivateRoute>} />
            <Route path="playlist/:playlistId" element={<PlaylistDetail />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
