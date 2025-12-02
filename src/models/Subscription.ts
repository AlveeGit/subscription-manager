import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ISubscription extends Document {
  user: Types.ObjectId;
  package: Types.ObjectId;
  billingDate: Date;
  status: "active" | "inactive" | "expired";
  expiresAt: Date;
}

const SubscriptionSchema: Schema<ISubscription> = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  package: { type: Schema.Types.ObjectId, ref: "Package", required: true },
  billingDate: { type: Date, required: true },
  status: {
    type: String,
    enum: ["active", "inactive", "expired"],
    default: "active",
  },
  expiresAt: { type: Date, required: true },
});

export default (mongoose.models.Subscription as Model<ISubscription>) ||
  mongoose.model<ISubscription>("Subscription", SubscriptionSchema);
