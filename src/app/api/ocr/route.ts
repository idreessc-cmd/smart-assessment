import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mimeType, data, language } = body;

    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is missing on the server. Please add GEMINI_API_KEY to .env.local' },
        { status: 500 }
      );
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `قم باستخراج جميع النصوص من هذا الملف (كتاب مدرسي أو ورقة عمل). احتفظ بالتنسيق الأصلي (الأسطر، الفقرات، العناوين) قدر الإمكان. اللغة المتوقعة هي: ${language || 'العربية'}. يرجى إرجاع النص المستخرج فقط بدون أي تعليقات إضافية.`;

    const payload = {
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { inlineData: { mimeType: mimeType, data: data } }
          ]
        }
      ]
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error:', response.status, errorText);
      return NextResponse.json({ error: `Gemini API Error: ${response.status}` }, { status: response.status });
    }

    const result = await response.json();
    
    let extractedText = "";
    if (result.candidates && result.candidates.length > 0 && result.candidates[0].content) {
      extractedText = result.candidates[0].content.parts[0].text.trim();
    }

    return NextResponse.json({ text: extractedText });

  } catch (error: any) {
    console.error('OCR Route Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
