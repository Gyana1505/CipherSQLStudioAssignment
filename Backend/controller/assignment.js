

import pool from "../db/postgres.js";
import { Assignment } from "../model/assignment.js";
import { AssignmentProgressSchema } from "../model/assignmentProgressSchema.js";
import TryCatch from "../utills/trycatch.js";


export const singleAssignment = TryCatch(async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) {
    return res.status(404).json({ message: "Assignment not found" });
  }

  const schema = [];
  const sampleData = {};
  for (const table of assignment.tables) {
    const columnResult = await pool.query(
      `
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = $1 AND table_schema = 'public'
      `,
      [table]
    );
    schema.push({
      tableName: table,
      columns: columnResult.rows,
    });
    const sampleResult = await pool.query(
      `SELECT * FROM "${table}" LIMIT 5`
    );

    sampleData[table] = sampleResult.rows;
  }
  res.json({
    title: assignment.title,
    description: assignment.description,
    difficulty: assignment.difficulty,
    tables: assignment.tables,
    schema,
    sampleData
  });
});

export const getAllAssignment = TryCatch(async (req, res) => {
  const assignments = await Assignment.find().select("-expectedQuery");   // exclude this field

  if (assignments.length === 0) {
    return res.status(404).json({ message: "There are no Assignments" });
  }

  res.status(200).json(assignments);
})

export const runAssignment = TryCatch(async (req, res) => {
  const {query} = req.body;
  const assignment = await Assignment.findById(req.params.assignmentId);
console.log(assignment)
  if (!assignment) {
    return res.status(404).json({ message: "Assignment not found" });
  }
  const forbidden = ["DROP", "DELETE", "TRUNCATE", "ALTER", "UPDATE"];
  const isDangerous = forbidden.some(word =>
    query.toUpperCase().includes(word)
  );
console.log(query)
  if (isDangerous) {
    return res.status(400).json({
      message: "Only SELECT queries are allowed"
    });
  }
  const studentResult = await pool.query(query);
  const expectedResult = await pool.query(assignment.expectedQuery);
  const isCorrect =
    JSON.stringify(studentResult.rows.sort()) ===
    JSON.stringify(expectedResult.rows.sort());

  let progress = await AssignmentProgressSchema.findOne({
    user: req.user._id,
    assignment: assignment._id
  });

  if (!progress) {
    progress = new AssignmentProgressSchema({
      user: req.user._id,
      assignment: assignment._id
    });
  }

  if (!progress.isCompleted) {
    progress.attemptCount += 1;

    if (isCorrect) {
      progress.isCompleted = true;
      progress.completedAt = new Date();
    }

    await progress.save();
  }

  res.json({
    isCorrect,
    result: studentResult.rows,
    attempts: progress.attemptCount
  });
})
