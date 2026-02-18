import { GoogleGenAI, Type } from "@google/genai";
import { EvaluationResponse, InfrastructureConfig } from "../types";

export class GeminiService {
  /**
   * Evaluates AI model output using gemini-3-pro-preview for complex reasoning tasks.
   */
  static async evaluateOutput(prompt: string, response: string, criteria: string[]): Promise<EvaluationResponse> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const res = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Evaluate the following AI interaction based on specified criteria.
      Prompt: ${prompt}
      Model Output: ${response}
      Criteria: ${criteria.join(', ')}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalScore: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            evaluations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  metric: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  explanation: { type: Type.STRING },
                  recommendation: { type: Type.STRING }
                },
                required: ["metric", "score", "explanation", "recommendation"]
              }
            }
          },
          required: ["totalScore", "summary", "evaluations"]
        }
      }
    });

    return JSON.parse(res.text?.trim() || '{}');
  }

  /**
   * Generates generic DevOps artifacts (YAML, Dockerfiles, K8s manifests, etc.)
   */
  static async generateDevOpsArtifact(type: string, description: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const res = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Act as an expert DevOps Engineer. Generate a high-quality ${type} based on this description: "${description}".
      Follow security best practices, include comments for clarity, and use modern standards.
      Return ONLY the code/configuration block.`,
    });
    return res.text || '';
  }

  /**
   * Generates Terraform infrastructure code using gemini-3-pro-preview.
   */
  static async generateInfrastructure(config: InfrastructureConfig): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const res = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Act as a senior Cloud Architect. Generate high-quality, production-ready Terraform code for the following requirements:
      Provider: ${config.provider.toUpperCase()}
      Service: ${config.serviceType}
      Scale: ${config.scale}
      Specific Requirements: ${config.requirements}
      
      Include comments, standard naming conventions, and best practices for security. Return only the code block.`,
    });
    return res.text || '';
  }

  /**
   * Analyzes cloud logs using gemini-3-flash-preview.
   */
  static async analyzeCloudLogs(logs: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const res = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze these logs and provide a concise summary of issues, root causes, and suggested fixes:
      ${logs}`,
    });
    return res.text || '';
  }
}