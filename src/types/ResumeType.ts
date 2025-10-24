// Resume Type

import { Document } from 'mongoose';

interface IResume extends Document {
  _id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export default IResume;