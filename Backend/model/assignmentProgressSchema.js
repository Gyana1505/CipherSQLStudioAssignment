import mongoose from "mongoose"
const assignmentProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assignment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignment",
      required: true,
    },
    attemptCount: {
      type: Number,
      default: 0,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    lastSubmittedQuery: {
      type: String,
    },
    completedAt: Date,
  },
  { timestamps: true }
);

export const AssignmentProgressSchema=mongoose.model("AssignmentProgressSchema",assignmentProgressSchema)