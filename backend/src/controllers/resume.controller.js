import fs from "fs";
import pdfParse from "pdf-parse";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});



export const uploadResume = async(req, res) => {
  console.log(req.file);


 const buffer = fs.readFileSync(req.file.path);
 const data = await pdfParse(buffer);
// console.log(data.text);
 const { jobDescription } = req.body;
// console.log(jobDescription);

 const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the following resume against the given job description.

Resume:
${data.text}

Job Description:
${jobDescription}

Return ONLY valid JSON in this format:

{
  "atsScore": 0,
  "matchedSkills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "summary": ""
}
`;

//console.log(prompt);

const response = await ai.models.generateContent({
  model: "gemini-3.5-flash",
  contents: prompt,
});

console.log(response.text);

// abe me parsing karna ja raha hu javascript object me
const text = response.text;


const cleanJson = text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

const result = JSON.parse(cleanJson);

console.log(result);

  res.status(200).json(result);
};