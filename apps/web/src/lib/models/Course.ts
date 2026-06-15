import mongoose, { Schema, Document, Types } from "mongoose";

export interface ICourse extends Document {
  name: string;
  slug: string;
  description: string;
  path: Types.ObjectId;
  modules: Types.ObjectId[];
}

const CourseSchema = new Schema<ICourse>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    path: { type: Schema.Types.ObjectId, ref: "Path", required: true },
    modules: [{ type: Schema.Types.ObjectId, ref: "Module" }],
  },
  { timestamps: true }
);

export const Course = mongoose.models.Course ?? mongoose.model<ICourse>("Course", CourseSchema);
