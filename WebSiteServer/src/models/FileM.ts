import mongoose, { Schema, InferSchemaType, Document } from "mongoose";

// Schema
const fileSchema = new Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId },
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    videoName: { type: String, required: true },
    pathF: { type: String, required: true },
    base: { type: String, required: true },
    documentation: { type: String, required: true },
    fileSize: { type: Number, required: true },
    date: { type: String, required: true },
    ready: { type: Boolean, required: true },
    DtectionsHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Trackes' }],
  },
  { versionKey: false }
);

export interface IFile extends Document {
  userId?: mongoose.Types.ObjectId;
  fileName: string;
  fileType: string;
  videoName: string;
  pathF: string;
  base: string;
  documentation: string;
  fileSize: number;
  date: string;
  ready: boolean;
  DtectionsHistory: mongoose.Types.ObjectId[];
}

export const FileModel = mongoose.model<IFile>("FileM", fileSchema);
