import mongoose, { Schema, InferSchemaType } from "mongoose";

// Schema
const detectionSchema = new Schema(
    {
      videoId:{type:String},
      originalname: { type: String },
      mimetype: { type: String },
      buffer: { type: Buffer },
      checked: { type: Boolean },
      confLevel: { type: Number },
      xyxy: [{
        x1: { type: Number },
        y1: { type: Number },
        x2: { type: Number },
        y2: { type: Number },
      }]
    },
    { versionKey: false }
  );

export type Dtections = InferSchemaType<typeof detectionSchema>;

export const DtectionModel = mongoose.model("Dtections", detectionSchema);
