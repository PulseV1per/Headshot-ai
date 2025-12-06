import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image using Gemini 2.5 Flash Image based on a text prompt.
 * 
 * @param base64Image The source image in base64 format (no data URI prefix needed for the API, but we might pass it with prefix).
 * @param mimeType The MIME type of the image.
 * @param prompt The style instruction.
 * @returns The base64 string of the generated image.
 */
export const generateHeadshot = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    // Strip data URL prefix if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.replace(/^data:image\/[a-z]+;base64,/, "");

    const fullPrompt = `${prompt} Ensure the face remains recognizable but improve the quality to professional standards. Output a high-quality portrait image.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType,
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
    });

    // Iterate through parts to find the image
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const parts = candidates[0].content.parts;
    let generatedImageBase64: string | null = null;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        generatedImageBase64 = part.inlineData.data;
        break;
      }
    }

    if (!generatedImageBase64) {
      // If no image part, maybe check text for error explanation (rare for this model if prompted correctly)
      const textPart = parts.find(p => p.text)?.text;
      throw new Error(textPart || "Gemini did not return an image.");
    }

    return generatedImageBase64;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
