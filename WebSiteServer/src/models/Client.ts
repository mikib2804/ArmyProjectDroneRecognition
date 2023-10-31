import mongoose, { Schema, InferSchemaType } from "mongoose";

// Schema
const clientSchema = new Schema(
  {
    userName: { type: String, required: true },
    password: { type: String, required: true },
    fileHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'FileM' }],
  },
  { versionKey: false }
);

export type Client = InferSchemaType<typeof clientSchema>;

export const ClientModel = mongoose.model("Client", clientSchema);
