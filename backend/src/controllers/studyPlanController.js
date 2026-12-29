import { generateStudyPlan } from "../services/studyPlanAgent.js";
import { sendSuccess } from "../utils/ApiResponse.js";

export const createStudyPlan = async (req, res) => {
  const { plan, tasks } = await generateStudyPlan({
    userId: req.user._id,
    message: req.body.message,
  });
  sendSuccess(res, 201, "Study plan generated successfully", { plan, tasks });
};
