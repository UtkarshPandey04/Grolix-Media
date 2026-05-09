import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMessage extends Document {
  appointmentId?: string;
  queryId?: string;
  senderType: "admin" | "client";
  recipientPhone: string;
  message: string;
  sentAt: Date;
  status: "pending" | "sent" | "failed";
  createdAt: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    appointmentId: {
      type: String,
      index: true,
      sparse: true,
    },
    queryId: {
      type: String,
      index: true,
      sparse: true,
    },
    senderType: {
      type: String,
      enum: ["admin", "client"],
      required: true,
    },
    recipientPhone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    sentAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export const Message: Model<IMessage> =
  mongoose.models.Message ||
  mongoose.model<IMessage>("Message", messageSchema);
