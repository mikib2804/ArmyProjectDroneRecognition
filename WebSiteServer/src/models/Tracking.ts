import mongoose, { Schema, Document, InferSchemaType } from "mongoose";

// Define interface for track document
export interface ITrack extends Document {
  videoId: string;
  originalname: string;
  droneId: string;
  baseName:string;
  buffer: Buffer;
  confLevel: number;
  xyewh: {
    x: number;
    y: number;
    w: number;
    h: number;
  }[];
  // DtectionsHistory: mongoose.Types.ObjectId[]; // If you plan to reference Detection documents
}

// Schema
const trackSchema = new Schema(
  {
    videoId: { type: String },
    originalname: { type: String },
    droneId: { type: String },
    buffer: { type: Buffer },
    baseName:{ type: String },
    confLevel: { type: Number },
    xyewh: [
      {
        x: { type: Number },
        y: { type: Number },
        w: { type: Number },
        h: { type: Number },
      },
    ],
    // DtectionsHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Dtections' }],
  },
  { versionKey: false }
);

// Define type for the schema
export type TrackModelType = ITrack & mongoose.Document;

// Export the model
export const TrackModel = mongoose.model<TrackModelType>("Trackes", trackSchema);
