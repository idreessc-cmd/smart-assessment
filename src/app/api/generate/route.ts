import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT, buildExamPrompt } from "@/lib/prompts";

function safeParseJSON(text: string) {
  try {
    // إزالة markdown وتنظيف النص
    let cleaned = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();

    // استخراج أول JSON صالح
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start !== -1 && end !== -1) {
      cleaned = cleaned.slice(start, end + 1);
    }

    return JSON.parse(cleaned);
  } catch (error) {
    console.error("JSON Parse Error:", error);
    console.log("RAW GEMINI RESPONSE:", text);

    throw new Error("Gemini returned invalid JSON");
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { content, settings } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not set" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const prompt = `
${buildExamPrompt(content, settings)}

IMPORTANT:
- Return ONLY valid JSON
- Do not use markdown
- Do not wrap response in \`\`\`json
- Ensure all property names use double quotes
- Do not include trailing commas
`;

    const result = await model.generateContent(prompt);

    let responseText = result.response.text();

    const parsedData = safeParseJSON(responseText);

    return NextResponse.json({
      metadata: parsedData.metadata || {},
      questions: parsedData.questions || [],
      settings,
    });
  } catch (error: any) {
    console.error("Error generating exam:", error);

    return NextResponse.json(
      {
        error:
          error.message || "حدث خطأ أثناء توليد الاختبار",
      },
      { status: 500 }
    );
  }
}