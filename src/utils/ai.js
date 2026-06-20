// src/utils/ai.js
import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Analyzes an image using Google Gemini Vision API to extract nutritional info.
 * @param {string} base64Image - Base64 encoded image data (without data URI prefix)
 * @param {string} mimeType - e.g., 'image/jpeg'
 * @param {string} apiKey - Gemini API Key
 * @returns {Promise<Object>} Nutritional information
 */
export async function analyzeFoodImage(base64Image, mimeType, apiKey) {
  if (!apiKey) {
    throw new Error("Gemini API key is required. Please set it in Settings.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  // Using gemini-1.5-flash as it is fast and supports multimodal inputs
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Analyze this image of food. 
Estimate the nutritional content.
Return a JSON object with the following structure exactly (no markdown formatting, just raw JSON):
{
  "foodName": "Name of the food identified",
  "calories": 0,
  "protein": 0,
  "carbs": 0,
  "fats": 0,
  "confidence": "high/medium/low"
}
If the image does not clearly contain food, return an error message in an "error" field instead: {"error": "No food detected."}.`;

  const imageParts = [
    {
      inlineData: {
        data: base64Image,
        mimeType: mimeType
      }
    }
  ];

  try {
    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();
    
    // Clean up possible markdown wrappers around JSON
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    throw new Error("Failed to analyze image. Ensure your API key is correct and you have internet connection.");
  }
}
