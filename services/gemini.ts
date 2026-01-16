
import { GoogleGenAI } from "@google/genai";

export const colorizeImage = async (base64Image: string): Promise<string> => {
  // Always initialize with the latest API KEY from process.env
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Extract pure base64 data (remove prefix if present)
  const base64Data = base64Image.split(',')[1] || base64Image;
  const mimeType = base64Image.match(/data:([^;]+);/)?.[1] || 'image/jpeg';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: 'Please colorize this black and white photograph. Restore the natural, realistic colors of the subjects, their clothing, and the background environment. Ensure the colorization is vibrant yet faithful to the historical context of the photo.',
          },
        ],
      },
    });

    if (!response || !response.candidates || response.candidates.length === 0) {
      throw new Error('No candidates returned from the model.');
    }

    let resultImageUrl: string | null = null;

    // Iterate through all parts to find the image part
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        resultImageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!resultImageUrl) {
      throw new Error('The model did not return an edited image part.');
    }

    return resultImageUrl;
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    throw new Error(error.message || 'Failed to colorize image. Please try again.');
  }
};
