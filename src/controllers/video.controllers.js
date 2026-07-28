import mongoose, { isValidObjectId } from "mongoose";
import { Video } from "../models/video.model.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

/**
 * @desc Get all videos (with pagination, sorting, and filtering)
 * @route GET /api/videos
 */
const getAllVideos = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    query = "",
    sortBy = "createdAt",
    sortType = "desc",
    userId,
  } = req.query;

  const filter = {};

  // Search query by title or description
  if (query) {
    filter.$or = [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
    ];
  }

  // Filter by uploader (optional)
  if (userId && isValidObjectId(userId)) {
    filter.owner = userId;
  }

  // Sorting
  const sortOptions = {};
  sortOptions[sortBy] = sortType === "asc" ? 1 : -1;

  // Pagination
  const skip = (page - 1) * limit;

  const videos = await Video.find(filter)
    .populate("owner", "username avatar fullname")
    .sort(sortOptions)
    .skip(skip)
    .limit(Number(limit));

  const total = await Video.countDocuments(filter);

  return res.status(200).json(
    new ApiResponse(200, {
      videos,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
      },
    })
  );
});

/**
 * @desc Publish (upload) a new video
 * @route POST /api/videos
 */
const publishAVideo = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    throw new ApiError(400, "Title and description are required");
  }

  const videoFilePath = req.files?.video?.[0]?.path;
  const thumbnailPath = req.files?.thumbnail?.[0]?.path;

  if (!videoFilePath || !thumbnailPath) {
    throw new ApiError(400, "Video file and thumbnail are required");
  }

  // Upload to Cloudinary
  const videoUpload = await uploadOnCloudinary(videoFilePath);
  const thumbnailUpload = await uploadOnCloudinary(thumbnailPath);

  if (!videoUpload?.url) {
    throw new ApiError(500, "Video upload to Cloudinary failed");
  }
  if (!thumbnailUpload?.url) {
    throw new ApiError(500, "Thumbnail upload to Cloudinary failed");
  }

  // Create video entry (duration may not be in upload response for all formats)
  const video = await Video.create({
    title,
    description,
    videoFile: videoUpload.url,
    thumbnail: thumbnailUpload.url,
    duration: videoUpload.duration ?? 0,
    owner: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, video, "Video uploaded successfully"));
});

/**
 * @desc Get video by ID
 * @route GET /api/videos/:videoId
 */
const getVideoById = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!isValidObjectId(videoId)) {
    throw new ApiError(400, "Invalid video ID");
  }

  const video = await Video.findById(videoId).populate(
    "owner",
    "username fullname avatar"
  );

  if (!video) {
    throw new ApiError(404, "Video not found");
  }

  // Increment view count
  video.views = (video.views || 0) + 1;
  await video.save({ validateBeforeSave: false });

  // Add to watch history (most recent first)
  // await User.findByIdAndUpdate(req.user._id, {
  //   $pull: { watchHistory: videoId },
  //   $push: { watchHistory: { $each: [videoId], $position: 0 } },
  // });
  await User.findByIdAndUpdate(req.user._id, {
    $pull: { watchHistory: videoId },
  });
  await User.findByIdAndUpdate(req.user._id, {
    $push: { watchHistory: { $each: [videoId], $position: 0 } },
  });

  return res
    .status(200)
    .json(new ApiResponse(200, video, "Video fetched successfully"));
});

/**
 * @desc Update video details (title, description, thumbnail)
 * @route PATCH /api/videos/:videoId
 */
const updateVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  const { title, description } = req.body;

  if (!isValidObjectId(videoId)) {
    throw new ApiError(400, "Invalid video ID");
  }

  const video = await Video.findById(videoId);

  if (!video) {
    throw new ApiError(404, "Video not found");
  }

  if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You cannot update this video");
  }

  if (title) video.title = title;
  if (description) video.description = description;

  if (req.file) {
    const thumbnailUpload = await uploadOnCloudinary(req.file.path);
    video.thumbnail = thumbnailUpload.url;
  }

  await video.save();

  return res
    .status(200)
    .json(new ApiResponse(200, video, "Video updated successfully"));
});

/**
 * @desc Delete a video
 * @route DELETE /api/videos/:videoId
 */
const deleteVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!isValidObjectId(videoId)) {
    throw new ApiError(400, "Invalid video ID");
  }

  const video = await Video.findById(videoId);

  if (!video) {
    throw new ApiError(404, "Video not found");
  }

  if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You cannot delete this video");
  }

  await video.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Video deleted successfully"));
});

/**
 * @desc Toggle video publish/unpublish status
 * @route PATCH /api/videos/:videoId/toggle-publish
 */
const togglePublishStatus = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!isValidObjectId(videoId)) {
    throw new ApiError(400, "Invalid video ID");
  }

  const video = await Video.findById(videoId);

  if (!video) {
    throw new ApiError(404, "Video not found");
  }

  if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You cannot change this video’s publish status");
  }

  video.isPublished = !video.isPublished;
  await video.save();

  return res.status(200).json(
    new ApiResponse(200, video, `Video ${video.isPublished ? "published" : "unpublished"} successfully`)
  );
});

export {
  getAllVideos,
  publishAVideo,
  getVideoById,
  updateVideo,
  deleteVideo,
  togglePublishStatus,
};
