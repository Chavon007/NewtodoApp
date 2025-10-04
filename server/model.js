import mongoose from "mongoose";

const todoschema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Todo", todoschema);
