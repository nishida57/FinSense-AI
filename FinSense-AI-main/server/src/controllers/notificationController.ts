import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Notification } from "../models/Notification";
import { asyncHandler, HttpError } from "../utils/http";

export const listNotifications = asyncHandler(async (req: AuthRequest, res: Response) => res.json(await Notification.find({ userId: req.userId }).sort({ createdAt: -1 })));
export const markRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, { isRead: true }, { new: true });
  if (!item) throw new HttpError(404, "Notification not found");
  res.json(item);
});

