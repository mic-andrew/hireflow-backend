import mongoose from "mongoose";
import Prompts from "./Prompts";
import Resumes from "./Resume";
import Users from "./Users";

const User = mongoose.model("Users", Users);
const Prompt = mongoose.model("Prompts", Prompts);
const Resume = mongoose.model("Resumes", Resumes);

export { User, Prompt, Resume };
