import mongoose from "mongoose";
import Users from "../modules/auth/authModel";
import Resumes from "../modules/resume/resumeModel";
import Prompts from "../modules/resume/promptModel";

const User = mongoose.model("Users", Users);
const Resume = mongoose.model("Resumes", Resumes);
const Prompt = mongoose.model("Prompts", Prompts);

export { User, Prompt, Resume };
