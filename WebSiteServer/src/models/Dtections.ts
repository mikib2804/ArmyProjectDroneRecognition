// import mongoose, { Schema, Document, InferSchemaType } from "mongoose";

// // Define interface for detection document
// export interface IDetection extends Document {
//   videoId: string;
//   originalname: string;
//   mimetype: string;
//   buffer: Buffer;
//   checked: boolean;
//   confLevel: number;
//   xyxy: {
//     x1: number;
//     y1: number;
//     x2: number;
//     y2: number;
//   }[];
// }

// // Schema
// const detectionSchema = new Schema(
//   {
//     videoId: { type: String },
//     originalname: { type: String },
//     mimetype: { type: String },
//     buffer: { type: Buffer },
//     checked: { type: Boolean },
//     confLevel: { type: Number },
//     xyxy: [
//       {
//         x1: { type: Number },
//         y1: { type: Number },
//         x2: { type: Number },
//         y2: { type: Number },
//       },
//     ],
//   },
//   { versionKey: false }
// );

// // Define type for the schema
// export type DetectionModelType = IDetection & mongoose.Document;

// // Export the model
// export const DetectionModel = mongoose.model<DetectionModelType>("Detection", detectionSchema);
