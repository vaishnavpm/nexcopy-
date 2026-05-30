import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { FormData, GenerateResult } from "@/types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body: FormData = await req.json();
    const { productName, category, keywords, tone } = body;

    if (!productName || !category || !keywords || !tone) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const prompt = `You are an expert e-commerce copywriter. Generate product copy for the following product.

Product name: ${productName}
Category: ${category}
Keywords: ${keywords}
Tone: ${tone}

Return ONLY valid JSON — no markdown, no backticks, no explanation, no surrounding text.
The JSON must strictly follow this shape:
{
  "description": "2-3 sentence product description using a ${tone} tone",
  "adCopy": {
    "facebook": "Facebook ad copy (2-3 sentences, engaging, suitable for ${tone} tone)",
    "instagram": "Instagram ad copy (short, punchy, with 3-5 relevant hashtags)",
    "google": "Google Search ad copy (headline + description, under 90 chars each, action-oriented)"
  },
  "seoKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"]
}`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const text = completion.choices[0]?.message?.content ?? "";

    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed: GenerateResult = JSON.parse(cleaned);

    return NextResponse.json(parsed, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/generate]", message);

    if (message.includes("429") || message.includes("quota") || message.includes("Too Many Requests")) {
      return NextResponse.json(
        { error: "API quota exceeded. Please try again later." },
        { status: 429 }
      );
    }

    if (message.includes("JSON")) {
      return NextResponse.json(
        { error: "The AI returned an unexpected format. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate copy. Please try again." },
      { status: 500 }
    );
  }
}
