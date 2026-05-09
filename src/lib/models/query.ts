import mongoose, { Schema, Document, Model } from "mongoose";

export interface IQuery extends Document {
  queryId: string;
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  status: "pending" | "read" | "replied" | "archived";
  createdAt: Date;
  updatedAt: Date;
}

const querySchema = new Schema<IQuery>(
  {
    queryId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      default: null,
    },
    service: {
      type: String,
      default: null,
    },
    budget: {
      type: String,
      default: null,
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "read", "replied", "archived"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export const Query: Model<IQuery> =
  mongoose.models.Query || mongoose.model<IQuery>("Query", querySchema);
