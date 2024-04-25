import mongoose, { Schema, InferSchemaType } from "mongoose";

// Schema
const baseIAFSchema = new Schema(
  {
    userId:{type:mongoose.Schema.Types.ObjectId},
    value:{String},
    label:{String},
    place_on_map: [{
        z: { type: Number },
        x: { type: Number },
        y: { type: Number },
      }],

  },
  { versionKey: false }
);
export type IAFBaces = InferSchemaType<typeof baseIAFSchema>;

export const IAF_Data_Model = mongoose.model("IAFBaces", baseIAFSchema);

