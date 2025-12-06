import { Schema } from "mongoose";

const Resumes = new Schema(
  {
    name: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    prompt: { type: Schema.Types.ObjectId, ref: "Prompt", required: true },
    resumeContent: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export default Resumes;
