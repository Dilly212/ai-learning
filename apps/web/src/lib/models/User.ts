import mongoose, { Document, Schema, Types, model, models } from "mongoose";

export interface IUser extends Document {
  _id: Types.ObjectId;
  entraId: string;
  email: string;
  displayName: string;
  role: "user" | "admin";
  lastSeenAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    entraId:     { type: String, required: true, unique: true },
    email:       { type: String, required: true, unique: true },
    displayName: { type: String, required: true },
    role:        { type: String, enum: ["user", "admin"], default: "user", required: true },
    lastSeenAt:  { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const User = models.User ?? model<IUser>("User", UserSchema);
