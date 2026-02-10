
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { CampaignInput, CampaignOutput } from "../types";

export const generateCampaignContent = async (input: CampaignInput): Promise<CampaignOutput> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Design a comprehensive marketing campaign for the following:
      Product: ${input.productName}
      Description: ${input.productDescription}
      Target Audience: ${input.targetAudience}
      Goal: ${input.campaignGoal}
      Tone: ${input.tone}
      
      Generate a strategy, email copy, social media posts for Instagram, Twitter, and LinkedIn, Google and Facebook Ad copy, and a blog post excerpt. 
      Also provide a detailed prompt for an image generator that captures the essence of this campaign.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          strategy: {
            type: Type.OBJECT,
            properties: {
              campaignName: { type: Type.STRING },
              keyMessage: { type: Type.STRING },
              coreValues: { type: Type.ARRAY, items: { type: Type.STRING } },
              hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["campaignName", "keyMessage", "coreValues", "hashtags"]
          },
          email: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING },
              body: { type: Type.STRING },
            },
            required: ["subject", "body"]
          },
          socialMedia: {
            type: Type.OBJECT,
            properties: {
              instagram: { type: Type.STRING },
              twitter: { type: Type.STRING },
              linkedin: { type: Type.STRING },
            },
            required: ["instagram", "twitter", "linkedin"]
          },
          adCopy: {
            type: Type.OBJECT,
            properties: {
              googleAds: { type: Type.STRING },
              facebookAds: { type: Type.STRING },
            },
            required: ["googleAds", "facebookAds"]
          },
          blogPost: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              excerpt: { type: Type.STRING },
            },
            required: ["title", "excerpt"]
          },
          imagePrompt: { type: Type.STRING },
        },
        required: ["strategy", "email", "socialMedia", "adCopy", "blogPost", "imagePrompt"]
      }
    },
  });

  const jsonStr = response.text.trim();
  return JSON.parse(jsonStr) as CampaignOutput;
};

export const generateCampaignImage = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `High quality marketing visual, professional, aesthetic, vibrant: ${prompt}` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No image data returned from API");
};
