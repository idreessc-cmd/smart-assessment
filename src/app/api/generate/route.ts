import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT, buildExamPrompt } from "@/lib/prompts";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { content, settings } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY is not set" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const prompt = buildExamPrompt(content, settings);
    const result = await model.generateContent(prompt);
    let responseText = result.response.text();

    // Clean up possible markdown formatting from Gemini
    responseText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    const parsedData = JSON.parse(responseText);

    return NextResponse.json({
      metadata: parsedData.metadata,
      questions: parsedData.questions,
      settings: settings
    });
  } catch (error: any) {
    console.error("Error generating exam:", error);
    return NextResponse.json({ error: error.message || "Failed to generate exam" }, { status: 500 });
  }
}
