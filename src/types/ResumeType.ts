// Resume Type

import { Document, Types } from "mongoose";

interface IResume extends Document {
  _id: Types.ObjectId;
  name: string;
  createdBy: Types.ObjectId;
  prompt: Types.ObjectId;
  resumeContent: string;
  createdAt: Date;
  updatedAt: Date;
}

export default IResume;
