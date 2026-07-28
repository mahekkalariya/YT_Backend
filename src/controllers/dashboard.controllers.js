import mongoose from "mongoose";
import { Video } from "../models/video.model.js";
import { Subscription } from "../models/subscription.model.js";
import { Like } from "../models/like.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * @desc Get overall statistics for a channel
 * @route GET /api/channel/:channelId/stats
 */
const getChannelStats = asyncHandler(async (req, res) => {
  // Get channelId from params or use logged-in user's ID
  const channelId = req.params.channelId || req.user?._id;

  if (!mongoose.Types.ObjectId.isValid(channelId)) {
    throw new ApiError(400, "Invalid channel ID");
  }

  // Fetch total videos
  const totalVideos = await Video.countDocuments({ owner: channelId });

  // Total views across all videos
  const videoViews = await Video.aggregate([
    { $match: { owner: new mongoose.Types.ObjectId(channelId) } },
    { $group: { _id: null, totalViews: { $sum: "$views" } } },
  ]);

  const totalViews = videoViews.length > 0 ? videoViews[0].totalViews : 0;

  // Total subscribers
  const totalSubscribers = await Subscription.countDocuments({ channel: channelId });

  // Total likes across all videos
  const videoIds = await Video.find({ owner: channelId }).distinct("_id");
  const totalLikes = await Like.countDocuments({ video: { $in: videoIds } });

  return res.status(200).json(
    new ApiResponse(200, {
      totalVideos,
      totalViews,
      totalSubscribers,
      totalLikes,
    }, "Channel stats fetched successfully")
  );
});

/**
 * @desc Get all videos uploaded by a channel
 * @route GET /api/channel/:channelId/videos
 */
const getChannelVideos = asyncHandler(async (req, res) => {
  // Get channelId from params or use logged-in user's ID
  const channelId = req.params.channelId || req.user?._id;

  if (!mongoose.Types.ObjectId.isValid(channelId)) {
    throw new ApiError(400, "Invalid channel ID");
  }

  const videos = await Video.find({ owner: channelId })
    .sort({ createdAt: -1 })
    .populate("owner", "username avatar");

  return res
    .status(200)
    .json(new ApiResponse(200, videos, "Channel videos fetched successfully"));
});

export {
  getChannelStats,
  getChannelVideos,
};
