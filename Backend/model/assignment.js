import mongoose from "mongoose"

const assignmentSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    expectedQuery: String,
    difficulty: String,

    // 👇 important
    tables: [String] // example: ["customers", "orders"]
  },
  { timestamps: true }
);
export const Assignment=mongoose.model("Assignment",assignmentSchema)