// Prompt Type

import { Document, Types } from "mongoose";

interface IPrompt extends Document {
  _id: Types.ObjectId;
  prompt: string;
  createdBy: Types.ObjectId;
  isDeleted: boolean;
  DeletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export default IPrompt;
