import mongoose, { Schema, Document, Types } from "mongoose";

interface Question {
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface IModule extends Document {
  name: string;
  slug: string;
  course: Types.ObjectId;
  type: "content" | "lab" | "competency-check";
  content: string;
  questions: Question[];
  order: number;
}

const QuestionSchema = new Schema<Question>(
  {
    prompt: { type: String, required: true },
    options: [{ type: String }],
    correctIndex: { type: Number, required: true },
  },
  { _id: false }
);

const ModuleSchema = new Schema<IModule>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    type: {
      type: String,
      enum: ["content", "lab", "competency-check"],
      required: true,
    },
    content: { type: String, default: "" },
    questions: { type: [QuestionSchema], default: [] },
    order: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Module =
  mongoose.models.Module ?? mongoose.model<IModule>("Module", ModuleSchema);
