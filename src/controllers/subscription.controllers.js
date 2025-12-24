import mongoose, { isValidObjectId } from "mongoose";
import { User } from "../models/user.model.js";
import { Subscription } from "../models/subscription.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * @desc Toggle subscription (subscribe/unsubscribe to a channel)
 * @route POST /api/subscription/toggle/:channelId
 */
const toggleSubscription = asyncHandler(async (req, res) => {
  const { channelId } = req.params;

  // Validate channelId
  if (!isValidObjectId(channelId)) {
    throw new ApiError(400, "Invalid channel ID");
  }

  // Prevent self-subscription
  if (channelId.toString() === req.user._id.toString()) {
    throw new ApiError(400, "You cannot subscribe to your own channel");
  }

  // Check if already subscribed
  const existingSub = await Subscription.findOne({
    channel: channelId,
    subscriber: req.user._id,
  });

  if (existingSub) {
    // Unsubscribe (remove)
    await Subscription.findByIdAndDelete(existingSub._id);
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Unsubscribed successfully"));
  } else {
    // Subscribe (create)
    await Subscription.create({
      channel: channelId,
      subscriber: req.user._id,
    });
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Subscribed successfully"));
  }
});

/**
 * @desc Get all subscribers for a specific channel
 * @route GET /api/subscription/channel/:channelId/subscribers
 */
const getUserChannelSubscribers = asyncHandler(async (req, res) => {
  const { channelId } = req.params;

  if (!isValidObjectId(channelId)) {
    throw new ApiError(400, "Invalid channel ID");
  }

  const subscribers = await Subscription.find({ channel: channelId })
    .populate("subscriber", "username fullName avatar email")
    .sort({ createdAt: -1 });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        subscribers,
        "Fetched all subscribers of the channel successfully"
      )
    );
});

/**
 * @desc Get all channels to which a user is subscribed
 * @route GET /api/subscription/user/:subscriberId/channels
 */
const getSubscribedChannels = asyncHandler(async (req, res) => {
  const { subscriberId } = req.params;

  if (!isValidObjectId(subscriberId)) {
    throw new ApiError(400, "Invalid subscriber ID");
  }

  const channels = await Subscription.find({ subscriber: subscriberId })
    .populate("channel", "username fullName avatar email")
    .sort({ createdAt: -1 });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        channels,
        "Fetched all channels the user has subscribed to successfully"
      )
    );
});

export {
  toggleSubscription,
  getUserChannelSubscribers,
  getSubscribedChannels,
};
