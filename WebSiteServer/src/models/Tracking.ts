import mongoose, { Schema, InferSchemaType } from "mongoose";

// Schema
const trackSchema = new Schema(
    {
      videoId:{type:String},
      originalname: { type: String },
      droneId:{ type: String },
      buffer: { type: Buffer },
      confLevel: { type: Number },
      xyewh: [{
        x: { type: Number },
        y: { type: Number },
        w: { type: Number },
        h: { type: Number },
      }],
      // DtectionsHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Dtections' }],
    },
    { versionKey: false }
  );

export type Trackes = InferSchemaType<typeof trackSchema>;

export const TrackModel = mongoose.model("Trackes", trackSchema);
