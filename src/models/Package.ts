import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPackage extends Document {
  name: string;
  price: number;
  description: string;
  features: string[];
  createdAt: Date;
}

const PackageSchema: Schema<IPackage> = new Schema({
  name: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  features: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export default (mongoose.models.Package as Model<IPackage>) ||
  mongoose.model<IPackage>("Package", PackageSchema);
