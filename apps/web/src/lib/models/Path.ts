import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPath extends Document {
  name: string;
  slug: string;
  description: string;
  courses: Types.ObjectId[];
}

const PathSchema = new Schema<IPath>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    courses: [{ type: Schema.Types.ObjectId, ref: "Course" }],
  },
  { timestamps: true }
);

export const Path = mongoose.models.Path ?? mongoose.model<IPath>("Path", PathSchema);
