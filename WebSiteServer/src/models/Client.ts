import mongoose, { Schema, InferSchemaType, Document } from "mongoose";

// Schema
const clientSchema = new Schema(
  {
    userName: { type: String, required: true },
    password: { type: String, required: true },
    fileHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'FileM' }],
    profileImage: { type: Buffer, required: true },
    userRole: { type: Boolean, required: true },
  },
  { versionKey: false }
);

export interface IClient extends Document {
  userName: string;
  password: string;
  fileHistory: mongoose.Types.ObjectId[];
  profileImage: Buffer;
  userRole:  boolean;
}

export const ClientModel = mongoose.model<IClient>("Client", clientSchema);
