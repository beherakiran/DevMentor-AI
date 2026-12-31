import StudyTask from "../models/StudyTask.js";
import { generateStudyPlan } from "../services/studyPlanAgent.js";
import ApiError from "../utils/ApiError.js";
import { sendSuccess } from "../utils/ApiResponse.js";

export const createStudyPlan = async (req, res) => {
  const { plan, tasks } = await generateStudyPlan({
    userId: req.user._id,
    message: req.body.message,
  });
  sendSuccess(res, 201, "Study plan generated successfully", { plan, tasks });
};

export const getStudyTasks = async (req, res) => {
  const tasks = await StudyTask.find({ user: req.user._id }).sort("dueDate _id");
  sendSuccess(res, 200, "Study tasks fetched successfully", { tasks });
};

export const updateStudyTask = async (req, res) => {
  const task = await StudyTask.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { $set: req.body },
    { returnDocument: "after" },
  );
  if (!task) throw new ApiError(404, "Study task not found");
  sendSuccess(res, 200, "Study task updated successfully", { task });
};

export const deleteStudyTask = async (req, res) => {
  const task = await StudyTask.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!task) throw new ApiError(404, "Study task not found");
  sendSuccess(res, 200, "Study task deleted successfully");
};
