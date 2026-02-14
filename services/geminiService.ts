import { GoogleGenAI, Type } from "@google/genai";
import { Product, RegionZone, SupplyChainStage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateProductDetails = async (productName: string): Promise<Partial<Product> | null> => {
  if (!apiKey) {
    console.error("API Key not found");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a detailed JSON object for an FMCG product named "${productName}" specifically for the Indian market. 
      Analyze its likely supply chain from raw material sourcing (Point A) to consumption (Point Z) in India.
      
      Return ONLY valid JSON conforming to this structure:
      {
        "description": "string",
        "category": "string",
        "subCategory": "string",
        "priceRange": "string (e.g. ₹X - ₹Y)",
        "primaryConsumptionRegion": "One of: 'North India', 'South India', 'East India', 'West India', 'Central India', 'North East India', 'Pan India'",
        "marketDemandScore": number (0-100),
        "annualGrowthRate": number,
        "rawMaterials": [
          {
            "name": "string",
            "originRegion": "Same enum as above",
            "specificLocation": "string (City/State in India)",
            "seasonality": "string"
          }
        ],
        "supplyChain": [
          {
            "stage": "One of: 'Sourcing', 'Processing', 'Distribution', 'Retail', 'Consumption'",
            "location": "string (Indian city/state)",
            "description": "string"
          }
        ]
      }`,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating product details:", error);
    return null;
  }
};