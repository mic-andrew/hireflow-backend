// Prompt Type

import { Document } from 'mongoose';

interface IPrompt extends Document {
  _id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export default IPrompt;