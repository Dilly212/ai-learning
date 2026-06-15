import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProgress extends Document {
  userId: string;
  moduleId: Types.ObjectId;
  courseId: Types.ObjectId;
  pathId: Types.ObjectId;
  completedAt: Date;
}

const ProgressSchema = new Schema<IProgress>(
  {
    userId: { type: String, required: true },
    moduleId: { type: Schema.Types.ObjectId, ref: "Module", required: true },
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    pathId: { type: Schema.Types.ObjectId, ref: "Path", required: true },
    completedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

ProgressSchema.index({ userId: 1, moduleId: 1 }, { unique: true });

export const Progress =
  mongoose.models.Progress ?? mongoose.model<IProgress>("Progress", ProgressSchema);
