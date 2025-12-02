import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IPayment extends Document {
  user: Types.ObjectId;
  subscription: Types.ObjectId;
  amount: number;
  method: "bkash" | "sslcommerz";
  status: "pending" | "success" | "failed";
  transactionId: string;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema: Schema<IPayment> = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    subscription: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      required: true,
    },
    amount: { type: Number, required: true },
    method: { type: String, enum: ["bkash", "sslcommerz"], required: true },
    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },
    transactionId: { type: String, required: true },
  },
  { timestamps: true }
);

export default (mongoose.models.Payment as Model<IPayment>) ||
  mongoose.model<IPayment>("Payment", PaymentSchema);
