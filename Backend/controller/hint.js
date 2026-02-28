import TryCatch from "../utills/trycatch.js";
import dotenv from "dotenv";
dotenv.config();
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Assignment } from "../model/assignment.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const getHint = TryCatch(async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ message: "Query is required" });

  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) return res.status(404).json({ message: "Assignment not found" });

  // 1. Use a current model like 'gemini-1.5-flash' (faster/cheaper for hints)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are a SQL tutor. 
    The student is working on the following task: "${assignment.description}"
    The available tables are: ${assignment.tables.join(", ")}
    
    The student's current attempt is: "${query}"

    Provide a short, encouraging hint that points out a logical error or a missing SQL keyword. 
    Do NOT provide the corrected SQL code give basic example not write any logical ans.
  `;

  try {
    // 2. Correct method call for Gemini SDK
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const hintText = response.text(); 

    res.json({ hint: hintText });
  } catch (err) {
    console.error("GEMINI ERROR:", err);
    res.status(500).json({ message: "Failed to generate hint", error: err.message });
  }
});