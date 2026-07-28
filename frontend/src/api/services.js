import api from './axios';

// Auth
export const register = (formData) => api.post('/users/register', formData);
export const login = (data) => api.post('/users/login', data);
export const logout = () => api.post('/users/logout');
export const getCurrentUser = () => api.get('/users/change-user');
export const updateAccount = (data) => api.patch('/users/change-account', data);
export const changePassword = (data) => api.post('/users/change-password', data);
export const updateAvatar = (formData) => api.patch('/users/avatar', formData);
export const updateCoverImage = (formData) => api.patch('/users/cover-image', formData);
export const getChannelProfile = (username) => api.get(`/users/c/${username}`);
export const getWatchHistory = () => api.get('/users/history');

// Videos
export const getVideos = (params) => api.get('/videos', { params });
export const getVideoById = (videoId) => api.get(`/videos/${videoId}`);
export const publishVideo = (formData, config) => api.post('/videos', formData, config);
export const updateVideo = (videoId, formData) => api.patch(`/videos/${videoId}`, formData);
export const deleteVideo = (videoId) => api.delete(`/videos/${videoId}`);
export const togglePublishVideo = (videoId) => api.patch(`/videos/${videoId}/toggle-publish`);

// Comments
export const getVideoComments = (videoId, params) => api.get(`/comments/video/${videoId}`, { params });
export const addComment = (videoId, content) => api.post(`/comments/video/${videoId}`, { content });
export const updateComment = (commentId, content) => api.put(`/comments/${commentId}`, { content });
export const deleteComment = (commentId) => api.delete(`/comments/${commentId}`);

// Likes
export const toggleVideoLike = (videoId) => api.post(`/likes/video/${videoId}`);
export const toggleCommentLike = (commentId) => api.post(`/likes/comment/${commentId}`);
export const getLikedVideos = () => api.get('/likes/videos');

// Playlists
export const createPlaylist = (data) => api.post('/playlists', data);
export const getUserPlaylists = (userId) => api.get(`/playlists/user/${userId}`);
export const getPlaylistById = (playlistId) => api.get(`/playlists/${playlistId}`);
export const addVideoToPlaylist = (playlistId, videoId) => api.post(`/playlists/${playlistId}/video/${videoId}`);
export const removeVideoFromPlaylist = (playlistId, videoId) => api.delete(`/playlists/${playlistId}/video/${videoId}`);
export const updatePlaylist = (playlistId, data) => api.patch(`/playlists/${playlistId}`, data);
export const deletePlaylist = (playlistId) => api.delete(`/playlists/${playlistId}`);

// Subscriptions
export const toggleSubscription = (channelId) => api.post(`/subscriptions/${channelId}`);
export const getSubscribedChannels = (subscriberId) => api.get(`/subscriptions/user/${subscriberId}/channels`);
export const getChannelSubscribers = (channelId) => api.get(`/subscriptions/channel/${channelId}/subscribers`);

// Dashboard
export const getChannelStats = (channelId) => api.get(`/dashboard/${channelId}/stats`);
export const getChannelVideos = (channelId) => api.get(`/dashboard/${channelId}/videos`);
