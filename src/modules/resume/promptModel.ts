import { Schema } from "mongoose";

const Prompts = new Schema(
  {
    prompt: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isDeleted: { type: Boolean, default: false },
    DeletedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
  },
);

export default Prompts;
