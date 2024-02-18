import mongoose, { Schema, InferSchemaType } from "mongoose";

// Schema
const fileSchema = new Schema(
  {
    userId:{type:mongoose.Schema.Types.ObjectId},
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    videoName: { type: String, required: true },
    pathF: { type: String, required: true },
    base:{ type: String, required: true },
    documentation: { type: String, required: true },
    fileSize:{ type: Number, required: true },
    date: { type: String, required: true },
    ready:{ type: Boolean, required: true },
    DtectionsHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Dtections' }],
  },
  { versionKey: false }
);

export type FileM = InferSchemaType<typeof fileSchema>;

export const FileModel = mongoose.model("FileM", fileSchema);
